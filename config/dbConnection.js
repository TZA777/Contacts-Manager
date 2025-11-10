const mongoose = require('mongoose');

const connectDB= async ()=>{
    const connect= await mongoose.connect(process.env.CONNECT_DB)
    console.log('Database connected', connect.connection.host, connect.connection.name );

}

module.exports= connectDB;