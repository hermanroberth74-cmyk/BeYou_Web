"""Bundle editable storyboard and collection sources; Python 3 only."""
from pathlib import Path
root=Path(__file__).resolve().parent
app=(root/'app.js').read_text(encoding='utf-8')
for start,end in [('/* BEGIN BEYOU STORY BUNDLE */','/* END BEYOU STORY BUNDLE */'),('/* BEGIN BEYOU COLLECTION BUNDLE */','/* END BEYOU COLLECTION BUNDLE */')]:
    if start in app:app=app.split(end,1)[1].lstrip('\n')
story='\n\n'.join((root/'storyboard'/n).read_text(encoding='utf-8') for n in ['story-config.js','story-player.js'])
collection='\n\n'.join((root/'collection'/n).read_text(encoding='utf-8') for n in ['collection-config.js','collection.js'])
(root/'app.js').write_text('/* BEGIN BEYOU STORY BUNDLE */\n'+story+'\n/* END BEYOU STORY BUNDLE */\n/* BEGIN BEYOU COLLECTION BUNDLE */\n'+collection+'\n/* END BEYOU COLLECTION BUNDLE */\n'+app,encoding='utf-8')
css=(root/'style.css').read_text(encoding='utf-8').split('/* BEGIN BEYOU STORY STYLE */',1)[0].rstrip()
css+='\n/* BEGIN BEYOU STORY STYLE */\n'+(root/'storyboard/story-style.css').read_text(encoding='utf-8')+'\n/* END BEYOU STORY STYLE */\n'
css+='\n/* BEGIN BEYOU COLLECTION STYLE */\n'+(root/'collection/collection.css').read_text(encoding='utf-8')+'\n/* END BEYOU COLLECTION STYLE */\n'
(root/'style.css').write_text(css,encoding='utf-8')
print('Bundled story and collection source files.')
