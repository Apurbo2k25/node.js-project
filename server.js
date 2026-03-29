//import http//
const http = require("http");
const fs = require("fs"); 


//creating a server//
const app = http.createServer((req,res) => {
    console.log(req);

    //Content-type , Json
    res.setHeader('Content-type', 'text/html');
   if (req.url === '/' || req.url === '/home'){ // Used OR logic so if its '/' or '/home' anyone then execute //
          fs.readFile('home.html', (err,data)=>{// Read the home.html file and run the function once it's found //
            if(err){
                console.log("Error Found");
            }
            else{
                res.writeHead(200, {'content-type' : 'text/html'});// Send status code 200 (Success) and tell the browser
                res.end(data);// Send the file content to the browser and finish the response
            }
          })
    }
    else if(req.url === '/about'){
         fs.readFile('about.html', (err,data)=>{
            if(err){
                console.log("Error Found");
            }
            else{
                res.writeHead(200, {'content-type' : 'text/html'});
                res.end(data);
            }
          })
    }
      else if(req.url === '/contact'){
         fs.readFile('contact.html', (err,data)=>{
            if(err){
                console.log("Error Found");
            }
            else{
                res.writeHead(200, {'content-type' : 'text/html'});
                res.end(data);
            }
          })
    }
    else{
           fs.readFile('Error.html', (err,data)=>{
            if(err){
                console.log("Error Found");
            }
            else{// If no routes match, serve the 404 Error page
                res.writeHead(404, {'content-type' : 'text/html'});
                res.end(data);
            }
          })
    }
});

const PORT = 3000;
app.listen(PORT, ()=>{// Keep the server running and listening for requests
    console.log(`Server is up and running on port http://localhost:${PORT}`);
});