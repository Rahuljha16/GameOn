const mongoose = require("mongoose");

mongoose.connect("mongoose://127.0.0.1:27017/GameOn");

const userSchema = mongoose.Schema({
    fullname:{
        type: String,
        minLength: 3,
        trim: true,
    },
    email: String,
    password: String,
    cart: {
        type: Array,
        default: []
    },
    isadmin: Boolean,
    orders: {
        type: Array,
        dafault: []
    },
    contact: Number,
    picture: String,
});

module.exports = mongoose.model("user",userSchema);