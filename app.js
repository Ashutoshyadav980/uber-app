

const dotenv = require("dotenv");
dotenv.config();
const userRoutes=require('./routes/user.routes')

const express = require("express");
const cors = require("cors");
const app = express();
const connectToDb=require('./db/db');
connectToDb();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/", (req, res) => {
  res.send("hello");
});

app.use('/user',userRoutes);

module.exports = app;