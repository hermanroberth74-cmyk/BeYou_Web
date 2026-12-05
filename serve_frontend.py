"""Optional frontend-only preview. Leaves the existing AI backend unchanged."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
import webbrowser

if __name__ == '__main__':
    folder = str(Path(__file__).resolve().parent)
    server = ThreadingHTTPServer(('127.0.0.1', 8770), partial(SimpleHTTPRequestHandler, directory=folder))
    print('Be-You frontend preview: http://127.0.0.1:8770')
    print('Press Ctrl+C to stop. Your existing AI backend is separate.')
    webbrowser.open('http://127.0.0.1:8770')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
