const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let characterSchema = new Schema({
	id  : String,
	position  : {
		lat: Number,
		lng: Number
	},
	image: String
});

module.exports = mongoose.model("characters", characterSchema, 'characters');