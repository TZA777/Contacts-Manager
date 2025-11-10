const dotenv = require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/dbConnection');


const Port = process.env.PORT || 8080;
const errorHandler =require("./middelwares/errorHandler")
const contactRouter = require('./routes/contactRouter');
const userRouter = require('./routes/userRouter')

connectDB();
app.use(express.json());
app.use('/api/contacts', contactRouter);
app.use('/api/users', userRouter);
app.use(errorHandler);



app.get('/',(req,res)=>{
    res.send("This is test route");
})

app.listen(Port,()=>{
    console.log(`listning to port ${Port}`);
})