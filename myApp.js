require('dotenv').config();
console.log("Hello World");

let express = require('express');
let app = express();

let bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));

app.use("/public", express.static(__dirname + "/public"));

app.use(function(req, res, next) {
  console.log(req.method + " " + req.path + " - " + req.ip);
  next();
});

app.get("/", function(req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/json", function(req, res) {
  let message = "Hello json";
  if (process.env.MESSAGE_STYLE === "uppercase") {
    message = message.toUpperCase();
  }
  res.json({"message": message});
});

app.get("/now", function(req, res, next) {
  req.time = new Date().toString();
  next();
}, function(req, res) {
  res.json({time: req.time});
});

app.get("/name", function(req, res) {
  res.json({name: req.query.first + " " + req.query.last});
});

app.get("/:word/echo", function(req, res) {
  res.json({echo: req.params.word});
});

app.post("/name", function(req, res) {
  res.json({name: req.body.first + " " + req.body.last});
});

module.exports = app;