"""Bundle editable storyboard and collection sources; Python 3 only."""
from pathlib import Path
import re
root=Path(__file__).resolve().parent
app=(root/'app.js').read_text(encoding='utf-8')
for label in ['AUDIO','STORY','COLLECTION']:
    app=re.sub(r'/\* BEGIN BEYOU '+label+r' BUNDLE \*/.*?/\* END BEYOU '+label+r' BUNDLE \*/\s*','',app,flags=re.S)
audio=(root/'audio/vibe-music.js').read_text(encoding='utf-8')
story='\n\n'.join((root/'storyboard'/n).read_text(encoding='utf-8') for n in ['story-config.js','story-player.js'])
collection='\n\n'.join((root/'collection'/n).read_text(encoding='utf-8') for n in ['collection-config.js','collection.js'])
(root/'app.js').write_text('/* BEGIN BEYOU AUDIO BUNDLE */\n'+audio+'\n/* END BEYOU AUDIO BUNDLE */\n/* BEGIN BEYOU STORY BUNDLE */\n'+story+'\n/* END BEYOU STORY BUNDLE */\n/* BEGIN BEYOU COLLECTION BUNDLE */\n'+collection+'\n/* END BEYOU COLLECTION BUNDLE */\n'+app,encoding='utf-8')
css=(root/'style.css').read_text(encoding='utf-8').split('/* BEGIN BEYOU STORY STYLE */',1)[0].rstrip()
css+='\n/* BEGIN BEYOU STORY STYLE */\n'+(root/'storyboard/story-style.css').read_text(encoding='utf-8')+'\n/* END BEYOU STORY STYLE */\n'
css+='\n/* BEGIN BEYOU COLLECTION STYLE */\n'+(root/'collection/collection.css').read_text(encoding='utf-8')+'\n/* END BEYOU COLLECTION STYLE */\n'
(root/'style.css').write_text(css,encoding='utf-8')
print('Bundled story and collection source files.')
