"""Byte-range responses for bundled audio in the local preview."""
from pathlib import Path
import re

class AudioRangeMixin:
    def send_head(self):
        self._audio_range=None
        path=Path(self.translate_path(self.path))
        if path.suffix.lower() not in ('.mp3','.ogg') or not path.is_file():
            return super().send_head()
        size=path.stat().st_size
        raw=self.headers.get('Range')
        start,end=0,max(0,size-1)
        if raw:
            match=re.fullmatch(r'bytes=(\d*)-(\d*)',raw.strip())
            if not match or not any(match.groups()):
                self.send_error(416,'Unsupported byte range');return None
            left,right=match.groups()
            if left:
                start=int(left);end=min(size-1,int(right)) if right else size-1
            else:
                length=int(right);start=max(0,size-length);end=size-1
            if start>=size or start>end or (not left and int(right)==0):
                self.send_response(416);self.send_header('Content-Range',f'bytes */{size}');self.send_header('Content-Length','0');self.end_headers();return None
        try:f=path.open('rb')
        except OSError:self.send_error(404,'File not found');return None
        self.send_response(206 if raw else 200)
        self.send_header('Content-Type',self.guess_type(str(path)))
        self.send_header('Accept-Ranges','bytes')
        self.send_header('Content-Length',str(end-start+1))
        if raw:self.send_header('Content-Range',f'bytes {start}-{end}/{size}')
        self.send_header('Last-Modified',self.date_time_string(path.stat().st_mtime))
        self.end_headers();f.seek(start);self._audio_range=end-start+1
        return f

    def copyfile(self,source,outputfile):
        remaining=getattr(self,'_audio_range',None)
        if remaining is None:return super().copyfile(source,outputfile)
        while remaining>0:
            chunk=source.read(min(65536,remaining))
            if not chunk:break
            outputfile.write(chunk);remaining-=len(chunk)
