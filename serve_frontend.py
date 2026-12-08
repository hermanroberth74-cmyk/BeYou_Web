"""Local frontend preview and private collection inbox. AI backend stays separate."""
from http.server import ThreadingHTTPServer
from pathlib import Path
from functools import partial
from collection_receiver import CollectionHandler
from audio_http import AudioRangeMixin

class PreviewHandler(AudioRangeMixin,CollectionHandler):
    pass

import webbrowser
if __name__=='__main__':
    folder=Path(__file__).resolve().parent
    server=ThreadingHTTPServer(('127.0.0.1',8770),partial(PreviewHandler,directory=str(folder),inbox=folder.parent/'collection_inbox'))
    print('Be-You preview: http://127.0.0.1:8770')
    print('Art entries are saved locally in:',folder.parent/'collection_inbox')
    print('This is a local inbox, not a public submission service. Press Ctrl+C to stop.')
    webbrowser.open('http://127.0.0.1:8770')
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
