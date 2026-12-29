const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let storySchema = new Schema({
    id	: String,
	name  : String,
    isHuman  : Boolean,
    questions  : [{
        question	: String,
        answer	: String
	}]
});

module.exports = mongoose.model("story", storySchema, 'story');
