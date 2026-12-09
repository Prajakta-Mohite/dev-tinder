const express = require("express");
const connectDB = require('./config/database');
const User = require('./modules/user');
const app = express();

app.use(express.json());

app.post("/signup", async (req,res) => {
    //Create a new instance of User model
    console.log("request==",req.body);
    const userData = new User(req.body);
    try{
        await userData.save();
        res.send("User data save successfully");      
    }catch(err){
        res.status(400).send("Something went wrong : " + err.message);
    }
});

//Get data by emailid
app.get("/user", async (req,res) => {
    const userEmailId = req.body.emailId;
    try{
        // const findUser =  await User.findOne({ emailId : userEmailId});
        const findUser =  await User.find({ emailId : userEmailId});

        if(findUser.length === 0)
        {
            res.status(404).send("User not found!!!");
        }else{
            res.send(findUser);
        }
    }catch(err){
        res.status(400).send("Something went wrong : " + err.message);
    }
});

// Get all User data
app.get("/feed", async (req,res) =>{
    try{
        const userData = await User.findOne();
        res.send(userData);
    }catch(err){
        res.status(400).send("Something went wrong!..." + err.message);
    }
});

//Delete the data by _id
app.delete('/user', async (req,res) => {
    const userId = req.body.userId;
    try{
        const deleteUserById = await User.findByIdAndDelete({ _id : userId });
        // const deleteUserById = await User.findByIdAndDelete( userId );

        res.send("User deleted Successfully");
    }catch(err){
        res.status(400).send("Something went wrong!..." + err.message);
    }
});

//Update user
app.patch('/user', async (req,res) => {
    const data = req.body;
    try{
        const update = await User.findByIdAndUpdate(data.userId,data,{runValidators : true});
        // const update = await User.findByIdAndUpdate({_id : data.userId},data);
       
        console.log("update == " + update);
        if(update)
        {
            res.send("User updated successfully");      
        }else{
            res.status(404).send("User Not Found");      
        }
      
    }catch(err){
        res.status(400).send("Something wend wrong!!!... "+ err.message );
    }
})



connectDB().then(()=>{
    console.log("Database connection established!...");
    app.listen(3000, () => {
        console.log("Server is successfully listening to port 3000...");
    });
}).catch((err) => {
    console.log("Database cannot be connected!...");
});

