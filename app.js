const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");

const app = express();

// DB
mongoose.connect("mongodb://127.0.0.1:27017/trainDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Passport config
require("./config/passport")(passport);

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layout");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

// Global user
app.use((req, res, next) => {
    res.locals.user = req.user;
    next();
});

// Home route
app.get("/", (req, res) => {
    res.redirect("/login");
});

// Routes
app.use("/", require("./routes/auth"));
app.use("/train", require("./routes/train"));

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});