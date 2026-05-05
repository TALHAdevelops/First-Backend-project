const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set("view engine", "ejs");


app.get('/', (req, res) => {
  fs.readdir("./tasks", (err, files) => {
    res.render("index", {tasks: files});
  });
});

app.post('/create', (req, res) => {
  fs.writeFile(`./tasks/${req.body.title}.txt`, req.body.details, (err) => {
  res.redirect('/');
  });
});

app.get("/tasks/:title", (req, res ) => {
  fs.readFile(`./tasks/${req.params.title}`, "utf-8", (err, data) => {  
    res.render("task", {title: req.params.title, details: data});
  });
})

app.listen(3000, () => {  console.log('App listening on port 3000!');
});