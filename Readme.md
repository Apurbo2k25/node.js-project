# Explanation :

-Server Setup: Uses the Node.js http module to create a server on port 3000.
-Routing: Uses if/else logic to check req.url and match it to the correct page.
-File Handling: Uses the fs (File System) module to read .html files and send them to the browser.
-Error Handling: Sends a 404 status code and an Error.html page if the URL doesn't exist.

# How to Run:
 -Open Terminal in your project folder.

 -node server.js

# View Pages: Open your browser and go to:

# http://localhost:3000/home

# http://localhost:3000/about

# http://localhost:3000/contact

# Test Error: Go to http://localhost:3000/abc to see the 404 page.