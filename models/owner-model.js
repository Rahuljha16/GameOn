const mongoose = require("mongoose");

mongoose.connect("mongoose://127.0.0.1:27017/GameOn");

const ownerSchema = mongoose.Schema({
    fullname:{
        type: String,
        minLength: 3,
        trim: true,
    },
    email: String,
    password: String,
    products: {
        type: Array,
        default: []
    },
    picture: String,
    gstin: String,
});

module.exports = mongoose.model("owner",ownerSchema);