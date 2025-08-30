const express = require("express");
const router = express.Router();
const Product = require("../models/product-model"); // Your Mongoose model

router.get("/shop", async (req, res) => {
    try {
        const products = await Product.find({}); 

        res.render("shop", { products });
    } catch (err) {
        console.log(err);
        res.send("Something went wrong");
    }
});

module.exports = router;
