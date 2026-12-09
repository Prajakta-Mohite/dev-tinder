const mongoose = require('mongoose');
const dns = require('node:dns');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () =>{
   await mongoose.connect("mongodb+srv://prajaktamohite0497_db_user:5M74NnxsBBFBLUqD@cluster0.df0swnq.mongodb.net/", {
    dbName: "DevTinder"
});
}

module.exports = connectDB;
