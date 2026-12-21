"""Lance l'atelier dans le navigateur, sans installation de paquets."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser
import threading
import os

ROOT = Path(__file__).resolve().parent
PORT = 8765

class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".wasm": "application/wasm",
        ".whl": "application/zip",
        ".zip": "application/zip",
        ".js": "text/javascript",
    }

def main():
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=str(ROOT)))
    except OSError:
        print(f"Le port {PORT} est déjà utilisé. Ferme l’ancien atelier ou modifie PORT dans lancer.py.")
        return
    url = f"http://127.0.0.1:{PORT}/"
    print(f"Atelier disponible : {url}")
    print("Garde cette fenêtre ouverte pendant tes révisions. Ctrl+C pour arrêter.")
    threading.Timer(0.5, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()

if __name__ == "__main__":
    main()
