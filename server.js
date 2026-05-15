const http = require("http");

const routeHandler = require("./routes/routes");

const PORT = 3000;

const server = http.createServer(routeHandler);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
