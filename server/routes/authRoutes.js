const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();


// REGISTER

router.post("/register", async(req,res)=>{

  try{

    const {name,email,password} = req.body;

    const hashedPassword =
      await bcrypt.hash(password,10);

    const newUser = new User({

      name,
      email,
      password:hashedPassword

    });

    await newUser.save();

    res.json({
      message:"User Registered"
    });

  }

  catch(err){

    res.status(500).json(err);

  }

});


// LOGIN

router.post("/login", async(req,res)=>{

  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){

      return res.status(400).json({
        message:"User Not Found"
      });

    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if(!validPassword){

      return res.status(400).json({
        message:"Invalid Password"
      });

    }

    const token = jwt.sign(

      {
        id:user._id,
        role:user.role
      },

      process.env.JWT_SECRET

    );

    res.json({

      token,

      user:{
        id:user._id,
        name:user.name,
        email:user.email
      }

    });

  }

  catch(err){

    res.status(500).json(err);

  }

});

module.exports = router;