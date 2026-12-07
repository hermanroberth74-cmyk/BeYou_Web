"""Read the private local collection inbox. Does not publish or send anything."""
from pathlib import Path
import argparse,json
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--directory',type=Path,default=Path(__file__).resolve().parent.parent/'collection_inbox')
args=parser.parse_args()
entries=sorted(args.directory.glob('BY-*/submission.json'))
if not entries:print('No local art submissions yet.')
for path in entries:
    x=json.loads(path.read_text(encoding='utf-8'))
    print(x['receipt'],'|',x['category'],'|',x['title'],'|',x['creator'],'|',x['email'])
    print('  Entry:',path)
