"""Local collection inbox, separate from the AI backend. No AI or email calls.
Use serve_frontend.py to run it. Entries are stored outside the website root.
"""
from http.server import SimpleHTTPRequestHandler
from pathlib import Path
from email.parser import BytesParser
from email.policy import default
from urllib.parse import urlparse
import hashlib, json, re, tempfile, shutil
from datetime import datetime, timezone

CATEGORIES={'photography','painting','drawing','music','writing'}
MAX_BODY=43*1024*1024
class SubmissionError(ValueError): pass

def valid_url(value):
    if not value:return True
    p=urlparse(value)
    return p.scheme in ('http','https') and bool(p.netloc) and not p.username and not p.password

def validate_entry(entry, uploaded=None):
    if not isinstance(entry,dict):raise SubmissionError('Invalid entry.')
    for key,limit in {'clientId':100,'category':30,'title':160,'creator':100,'email':254,'credit':160,'website':2000,'link':2000,'writing':12000,'story':2000,'evidence':2000,'exhibition':20,'original':20}.items():
        value=entry.get(key,'')
        if not isinstance(value,str) or len(value)>limit:raise SubmissionError('Invalid or overlong '+key+'.')
        entry[key]=value.strip()
    if not re.fullmatch(r'[A-Za-z0-9_-]{8,100}',entry['clientId']):raise SubmissionError('Invalid submission ID.')
    if entry['category'] not in CATEGORIES:raise SubmissionError('Choose an art category.')
    if not all(entry[k] for k in ['title','creator','email','story']):raise SubmissionError('Complete the title, creator, contact and meaning fields.')
    if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',entry['email']):raise SubmissionError('Add a valid contact email.')
    if not all(valid_url(entry[k]) for k in ['link','website','evidence']):raise SubmissionError('Use full http or https links.')
    if not all(entry.get(k) is True for k in ['rights','human','permissions','review']):raise SubmissionError('Confirm the four submission statements.')
    if entry.get('noAiTraining') is not True:raise SubmissionError('The collection promise is missing.')
    if entry['exhibition'] not in ('','yes','maybe','no') or entry['original'] not in ('','original','print','digital','unsure'):raise SubmissionError('Invalid exhibition choice.')
    if not isinstance(entry.get('moods',[]),list) or len(entry.get('moods',[]))>4 or any(not isinstance(x,str) or len(x)>40 for x in entry.get('moods',[])):raise SubmissionError('Choose up to four feelings.')
    if not uploaded and not entry['link'] and not (entry['category']=='writing' and entry['writing']):raise SubmissionError('Include a file, work link or writing.')
    if not uploaded:return entry,None
    name,data=uploaded;ext=Path(name).suffix.lower()
    allowed={'.mp3','.wav','.ogg'} if entry['category']=='music' else {'.txt','.pdf'} if entry['category']=='writing' else {'.jpg','.jpeg','.png','.webp'}
    if ext not in allowed:raise SubmissionError('Unsupported file type.')
    if not data or len(data)>(40 if entry['category']=='music' else 12)*1024*1024:raise SubmissionError('The file is empty or too large.')
    signatures={'.jpg':data.startswith(b'\xff\xd8'),'.jpeg':data.startswith(b'\xff\xd8'),'.png':data.startswith(b'\x89PNG\r\n\x1a\n'),'.webp':data[:4]==b'RIFF' and data[8:12]==b'WEBP','.pdf':data.startswith(b'%PDF-'),'.wav':data[:4]==b'RIFF' and data[8:12]==b'WAVE','.ogg':data.startswith(b'OggS'),'.mp3':data.startswith(b'ID3') or (len(data)>1 and data[0]==255 and data[1]&224==224)}
    if ext=='.txt':
        try:data.decode('utf-8');ok=b'\0' not in data
        except UnicodeDecodeError:ok=False
    else:ok=signatures.get(ext,False)
    if not ok:raise SubmissionError('The file content does not match its type.')
    return entry,('work'+ext,data,Path(name.replace('\\','/')).name)

def receive(inbox,entry,uploaded=None):
    entry,work=validate_entry(entry,uploaded)
    inbox=Path(inbox);inbox.mkdir(parents=True,exist_ok=True)
    receipt='BY-'+hashlib.sha256(entry['clientId'].encode()).hexdigest()[:16].upper()
    destination=inbox/receipt
    if (destination/'submission.json').is_file():return {'receipt':receipt,'duplicate':True,'localOnly':True}
    staging=Path(tempfile.mkdtemp(prefix='.incoming-',dir=inbox))
    try:
        record={k:entry.get(k) for k in ['clientId','category','title','creator','email','credit','website','link','writing','story','moods','evidence','original','exhibition','rights','human','permissions','review','publishContact','noAiTraining']}
        record.update(receipt=receipt,receivedAt=datetime.now(timezone.utc).isoformat(),status='awaiting_human_review',usedForAiTraining=False,permissionScope='Review and contact only; display/exhibition needs a separate agreement.')
        if work:
            filename,data,original=work;(staging/filename).write_bytes(data)
            record['file']={'storedName':filename,'originalName':original,'size':len(data),'sha256':hashlib.sha256(data).hexdigest()}
        (staging/'submission.json').write_text(json.dumps(record,ensure_ascii=False,indent=2),encoding='utf-8')
        try:staging.rename(destination)
        except FileExistsError:
            if not (destination/'submission.json').exists():raise
        return {'receipt':receipt,'localOnly':True}
    finally:
        if staging.exists():shutil.rmtree(staging)

class CollectionHandler(SimpleHTTPRequestHandler):
    def __init__(self,*args,directory=None,inbox=None,**kwargs):
        self.inbox=Path(inbox) if inbox else Path(directory).resolve().parent/'collection_inbox'
        super().__init__(*args,directory=directory,**kwargs)
    def reply(self,status,data):
        raw=json.dumps(data).encode();self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff');self.send_header('Content-Length',str(len(raw)));self.end_headers();self.wfile.write(raw)
    def do_GET(self):
        if urlparse(self.path).path=='/api/collection-config':return self.reply(200,{'open':True,'endpoint':'/api/art-submissions','localOnly':True})
        return super().do_GET()
    def do_POST(self):
        if urlparse(self.path).path!='/api/art-submissions':return self.reply(404,{'error':'Not found.'})
        origin=self.headers.get('Origin')
        if origin and urlparse(origin).netloc!=self.headers.get('Host'):return self.reply(403,{'error':'This local receiver only accepts entries from its own page.'})
        try:
            length=int(self.headers.get('Content-Length','0'))
            if length<=0 or length>MAX_BODY:return self.reply(413,{'error':'The submission is too large.'})
            content_type=self.headers.get('Content-Type','')
            if not content_type.startswith('multipart/form-data;'):raise SubmissionError('Use a multipart form.')
            raw=self.rfile.read(length)
            message=BytesParser(policy=default).parsebytes(b'Content-Type: '+content_type.encode()+b'\r\nMIME-Version: 1.0\r\n\r\n'+raw)
            fields={};uploaded=None
            if not message.is_multipart():raise SubmissionError('Invalid submission form.')
            for part in message.iter_parts():
                name=part.get_param('name',header='content-disposition');data=part.get_payload(decode=True) or b''
                if name in fields:raise SubmissionError('Duplicate form field.')
                fields[name]=True
                if name=='entry':
                    if len(data)>65536:raise SubmissionError('Entry details are too large.')
                    entry=json.loads(data.decode('utf-8'))
                elif name=='work':uploaded=(part.get_filename() or 'work',data)
                else:raise SubmissionError('Unknown form field.')
            if 'entry' not in fields:raise SubmissionError('Entry details are missing.')
            return self.reply(201,receive(self.inbox,entry,uploaded))
        except (SubmissionError,ValueError,UnicodeDecodeError) as error:return self.reply(400,{'error':str(error)})
        except Exception:return self.reply(500,{'error':'Could not save this entry. Please try again; it has not been confirmed.'})
