const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let userSchema = new Schema({
	id: Number,
	name  : String,
	password  : String,
    role  : String,
	token: String,
	currentPoints: Number,
	alreadyAsked: Array
});

module.exports = mongoose.model("user", userSchema, 'user');
