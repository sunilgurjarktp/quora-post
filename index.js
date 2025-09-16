const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));




app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: "1a",
        username: "sunilgurjarktp",
        content: "i love gurjar"
    },
    {
        id: "2b",
        username: "sanjaygurjarktp",
        content: "i love coding"
    },
    {
        id: "3c",
        username: "vijaygurjarktp",
        content: "we are good developer"
    },
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    let id = uuidv4();   // random unique id
    posts.push({ id, username, content });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    
    if (post) {
        res.render("show.ejs", { post });   
    } else {
        res.send("Post not found");
    }
});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newcontent = req.body.content;
    let post = posts.find((p) => p.id === id);
    post.content = newcontent;
    res.redirect("/posts");
   
});

app.get("/posts/:id/edit", (req, res) => {
     let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs",{post});
   
});


app.delete("/posts/:id", (req ,res)=> {
    let{id} = req.params;
    posts = posts.filter((p)=> id !==p.id);
    res.redirect("/posts");
});
app.listen(port, () => {
    console.log("listening on port : " + port);
});
