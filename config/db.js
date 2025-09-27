const mongoose = require('mongoose')
const colors = require('colors')
const connectDB = async ()=>{
    try{
        let conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`Successfully Connected to the MONGODB Server ${conn.connection.host}`.bgBlue);
    }catch(error)
    {
        console.log(`Error while connecting to the database ${error}`.bgRed)
    }
}
module.exports = connectDB