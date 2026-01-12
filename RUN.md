# How to Run the Site

This site needs to be served via HTTP (not opened directly as a file) because of how Babel processes inline scripts.

## Option 1: Python HTTP Server (Easiest)

If you have Python installed:

```bash
# Python 3
cd forked-site
python3 -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000
```

Then open: **http://localhost:8000**

## Option 2: Node.js HTTP Server

If you have Node.js installed:

```bash
# Install http-server globally (one time)
npm install -g http-server

# Run the server
cd forked-site
http-server -p 8000
```

Then open: **http://localhost:8000**

## Option 3: VS Code Live Server

If you're using VS Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Option 4: PHP Built-in Server

If you have PHP installed:

```bash
cd forked-site
php -S localhost:8000
```

Then open: **http://localhost:8000**

## Quick Start (Recommended)

From the project root:

```bash
cd forked-site
python3 -m http.server 8000
```

Open your browser to: **http://localhost:8000**
