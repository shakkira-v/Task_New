import User from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userRegistration = async (req,res) => {
    try{
        const {name, email, password, cpassword} = req.body;
        if(!(name && email && password && cpassword)){
            return res.status(400).json({message:"Please fill all the fields"});
        }
        if(password !== cpassword){
            return res.status(400).json({message:"Password and confirm password should be same"});
        }
        const userExist = await User.findOne({email});
        if(userExist){
            return res.status(400).json({message:"User already exist"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });
        return res.status(201).json({message:"User registered successfully", user});
    } catch(error){
        return res.status(500).json({message:"Internal server error"});
    }
}

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email:email});
        if(!user){
            return res.status(400).json({message:"Invalid email or passsword"});

        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid credentials"});
        }
        const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});
        res.status(200).json({
          message: "Login successful",
          token,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
          },
        });
    }
    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
}