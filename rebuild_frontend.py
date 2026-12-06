"""Rebundle editable storyboard sources into the existing frontend; Python 3 only."""
from pathlib import Path
import re

root = Path(__file__).resolve().parent
begin = '/* BEGIN BEYOU STORY BUNDLE */'
end = '/* END BEYOU STORY BUNDLE */'
app = (root / 'app.js').read_text(encoding='utf-8')
if begin in app:
    app = app.split(end, 1)[1].lstrip('\n')
bundle = '\n\n'.join((root / 'storyboard' / name).read_text(encoding='utf-8') for name in ['story-config.js', 'story-player.js'])
(root / 'app.js').write_text(begin + '\n' + bundle + '\n' + end + '\n' + app, encoding='utf-8')
style_begin = '/* BEGIN BEYOU STORY STYLE */'
style_end = '/* END BEYOU STORY STYLE */'
css = (root / 'style.css').read_text(encoding='utf-8')
if style_begin in css:
    css = css.split(style_begin, 1)[0].rstrip()
story_css = (root / 'storyboard' / 'story-style.css').read_text(encoding='utf-8')
(root / 'style.css').write_text(css + '\n\n' + style_begin + '\n' + story_css + '\n' + style_end + '\n', encoding='utf-8')
print('Updated app.js and style.css. Refresh the browser to see the storyboard edits.')
