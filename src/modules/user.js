const mongoose = require("mongoose");
var validator = require('validator');
const { default: isURL } = require("validator/lib/isURL");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "First name is required"],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, "Last name is required"],
  },
  emailId: {
    type: String,
    required: [true,"Email Id required"],
    // match:[ /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email id"],
    unique: true,
    lowercase: true,
    validate: {
      validator (value) {
        return validator.isEmail(value)
      },
      message: "Invalid email address"
    },
    trim: true
  },
  password: {
    type: String,
    required: true,
    minLength: [8, "Password must be atleat 8 characters"],
    validate:{
      validator: function (value){
            return validator.isStrongPassword(value);
      },
      message: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
    },
    trim: true,
    select: false
  },
  gender: {
    type: String,
    enum: {
      values : ["male","female","others"],
      message: "Invalid gender"
    },  
    trim: true
  },
  age: {
    type: String,
    min: 18,
    max: 100,
    trim: true 
  },
  photoUrl: {
    type: String,
    trim: true,
    validate: {
      validator: function (value){
        return isURL(value);
        // return !value ||  /^https?:\/\/.+/.test(value);
      },
      message: "Provide valid photo url"
    }
  },
  about: {
    type: String,
    default: "It as default about"
  },
  skills: {
    type: [String],
    validate: {
      validator: function (value){
        return value.length > 0 && value.length < 6 &&  
        value.every(value => value.trim().length > 0)
      },
      message: "Skill must contain atleast one valid skill and maximum 5 skills"
    }
  },
},{
  timestamps: true
});

module.exports = mongoose.model("User",userSchema);
