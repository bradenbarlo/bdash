OpenDash Web setup
====================

This folder is the whole web version of OpenDash. It does not contain Geometry Dash's assets. The first time the page opens it
asks for your Geometry Dash Resources folder (Steam: right-click Geometry Dash > Manage > Browse local files). Drag the
Resources folder onto the page, or click "Choose the folder". The assets must be from 2.2091. The files are cached in the browser
so this is needed only once. Open the page with ?resources=reset to drop them in again.

Running
----------
Start it with start.bat or start.ps1 on Windows. For Linux or macOS use start.sh. You require Python 3
(https://www.python.org/downloads/) to be installed. You can use it in your browser at
http://localhost:8000/ (for another port use "start.sh <port>").

The included server server.py proxies the game's requests like levels, song downloads, accounts etc.
to Geometry Dash's servers, this is needed as the servers do not accept requests from web pages directly.

Hosting it elsewhere
--------------------
Any web server works for offline play, over https or on localhost.
**opening index.html as a file does not work.** Online features need a server that forwards /odproxy/<host>/<path> like server.py does.
The game uses threads, which need the headers
    Cross-Origin-Opener-Policy: same-origin
    Cross-Origin-Embedder-Policy: require-corp
If your server cannot send them, the included coi-sw.js adds them: the page loads once, installs it and reloads.

The full online version is at https://opendashweb.com/
