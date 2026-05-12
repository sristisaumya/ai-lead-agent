

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* Middlewares */
app.use(cors());
app.use(express.json());

/* Serve frontend */
app.use(express.static("frontend"));

/* Routes */
const leadRoutes = require("./routes/leadRoutes");

app.use("/api",leadRoutes);

/* Test route */

app.get("/test",(req,res)=>{

res.json({

message:"Server working"

});

});

/* Start server */

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{

console.log(`Server running on port ${PORT}`);

});