const express = require("express");
const app = express();
const postRoute = require("./routes/post.route");
const homeRoute = require("./routes/home.route");
const contactRoute = require("./routes/contact.route");
const dotenv = require("dotenv");
const connectToDB = require("./config/db");
dotenv.config();
connectToDB();
const PORT = process.env.PORT || 5000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", homeRoute);
app.use('/', postRoute);
app.use('/contact', contactRoute);

app.listen(PORT, () => {
  console.log(`Example app listening at https://localhost:${PORT}`);
});
