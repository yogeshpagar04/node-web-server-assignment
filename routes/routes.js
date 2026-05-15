const fs = require("fs");
const path = require("path");

const routeHandler = (req, res) => {

  let filePath = "";

  if(req.url === "/home"){

    filePath = path.join(__dirname, "../pages/home.html");

    res.writeHead(200, {
      "Content-Type": "text/html"
    });

  }

  else if(req.url === "/about"){

    filePath = path.join(__dirname, "../pages/about.html");

    res.writeHead(200, {
      "Content-Type": "text/html"
    });

  }

  else if(req.url === "/contact"){

    filePath = path.join(__dirname, "../pages/contact.html");

    res.writeHead(200, {
      "Content-Type": "text/html"
    });

  }

  else if(req.url === "/style.css"){

    filePath = path.join(__dirname, "../public/style.css");

    res.writeHead(200, {
      "Content-Type": "text/css"
    });

  }

  else{

    filePath = path.join(__dirname, "../pages/404.html");

    res.writeHead(404, {
      "Content-Type": "text/html"
    });

  }

  fs.readFile(filePath, (err, data) => {

    if(err){

      res.writeHead(500);

      res.end("Server Error");

    }

    else{

      res.end(data);

    }

  });

};

module.exports = routeHandler;
