const express = require("express");
const router = express.Router();


router.get("/", function(req,res){
    res.send("hey it's working");
});

router.post("/register", async function(req,res){
    try{
    let {email,username,fullname} = req.body;

    await userModel.create({
        email,
        password,
        fullname,
    }); 
} catch(err) {
    console.log(err.message);
}
});


module.exports = router;