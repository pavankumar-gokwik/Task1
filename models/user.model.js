import mongoose from "mongoose";

const userShema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "Name is Required"],
        trim : true,
        minLength : [4, "Name must have 4 characters"]
    },

    email : {
        type : String,
        required : [true, "Email is Required"],
        unique : true,
    }},
    {
        timestamps : true
})

const User = mongoose.model('User', userShema);
export default User;