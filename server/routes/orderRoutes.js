const express = require("express");

const Order = require("../models/Order");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE ORDER

router.post("/", authMiddleware, async(req,res)=>{

  try{

    const newOrder = new Order({

      userId:req.user.id,

      products:req.body.products,

      totalPrice:req.body.totalPrice

    });

    await newOrder.save();

    res.json({
      message:"Order Placed"
    });

  }

  catch(err){

    res.status(500).json(err);

  }

});

module.exports = router;