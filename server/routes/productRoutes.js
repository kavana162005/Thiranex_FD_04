const express = require("express");

const Product = require("../models/Product");

const router = express.Router();


// GET PRODUCTS

router.get("/", async(req,res)=>{

  try{

    const products = await Product.find();

    res.json(products);

  }

  catch(err){

    res.status(500).json(err);

  }

});


// ADD PRODUCT

router.post("/", async(req,res)=>{

  try{

    const newProduct = new Product(req.body);

    await newProduct.save();

    res.json({
      message:"Product Added"
    });

  }

  catch(err){

    res.status(500).json(err);

  }

});

module.exports = router;