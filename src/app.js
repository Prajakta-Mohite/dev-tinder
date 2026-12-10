const express = require("express");
const connectDB = require('./config/database');
const User = require('./modules/user');
const bycrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req,res) => {
    
    try{
        //Create a new instance of User model
        const userData = new User(req.body);
        //validation

        //Encrypt Data
        const {firstName, lastName, emailId, password} = req.body;

        const passwordHash = await bycrypt.hash(password,10);

        await userData.save({
            firstName,
            lastName,
            emailId,
            password : passwordHash
        });

        res.status(200).json({
            "message" : "User data save successfully"
        });      
    }catch(err){
        // res.status(400).send("ERROR : " + err.message);
        if (err.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: Object.values(err.errors).map(e => ({
                    field: e.path,
                    message: e.message
                }))
            });
        }
        if (err.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }
        if (err.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID format"
            });
        } 
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.use("/login",async (req,res) => {
   try{
        const {emailId, password} = req.body;

        const user = await User.findOne({emailId : emailId});
        if(!user){
            res.status(401).json({
                status : false,
                message: "Invalid credentails"
            })
        }

        const validPassword = await bycrypt.compare(password,user.password);

        if(!validPassword)
        {
            res.status(401).json({
                status : false,
                message: "Invalid credentails"
            })
        }

        //create a jwt token
        const token = await jwt.sign({ _id: user._id }, "Dev@Tinder@#$12^^8$#@12#546$6");

        if(!token)
        {
            res.status(400).json({
                status : false,
                message: "Something went wrong"
            });
        }
        //store token in cookie        
        res.cookie("token",token);

        res.status(200).json({
                status : true,
                message: "Login Successfully"
        })

   }catch(err){
        res.status(400).json({
            'ERROR' : err.message
        }) 
    }
});


app.get("/profile", async (req,res) => {
    try{
        const {token} = req.cookies;

        let decodeToken = jwt.verify(token,"Dev@Tinder@#$12^^8$#@12#546$6");
        const {_id} = decodeToken;

        const profile = await User.findById(_id);
        if(!profile)
        {
            res.status(404).json({
                status:false,
                'message' : "User not found"
            })
        }
        res.status(200).json({
            data : profile
        });

    }catch(err){
        res.status(400).json({
            'ERROR' : err.message
        });
    }
})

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
        const allowedUpdates = ["firstName", "lastName", "age", "skills", "photoUrl","gender"];

        const isValidOperation = Object.keys(req.body).every((field) =>
        allowedUpdates.includes(field)
        );

        if (!isValidOperation) {
            throw new Error("Invalid updates!");
        }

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

