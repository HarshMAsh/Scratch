const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/scratch");

const userSchema = mongoose.Schema({
    fullname : {
        type: String,
        minLength: 3,
        trim: true,
    },
    email: String,
    password: String,
    cart: {
        types: Array,
        default: [],
    },
    isadmin: Boolean,
    orders: {
        type: Array,
        default: [],
    },
    contact: Number,
    pictures: String,
});

module.exports = mongoose.model("user", userSchema);