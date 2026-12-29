const connection = require("../config/database.js");
const Story = require("../models/story.js");

editStory = (req, res, callback) => {
    Story.findOneAndUpdate({id: req.params.id}, req.body, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

addNewQuestionStory = (req, res, callback) => {
    Story.findOneAndUpdate({id: req.params.id}, { $push: {questions: req.body}}, {new: true}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

createStory = (req, res, callback) => {
    Story.find({id: req.body.id}, (error, success) => {
        connection.checkResponse(req, error, callback, success, true);

        if (success.length === 0) {
            let Story = Story({
                "id"  : req.body.id,
                "name"  : req.body.name,
                "isHuman"  : req.body.isHuman,
                "questions" : req.body.questions
            });
            Story.save( (error, success) => connection.checkResponse(req, error, callback, success, false));
        } else {
            res.status(500).json({msg: "Already existing element with this id",  status: "BAD_REQUEST"});
        }
    });
};

getStory = (req, res, callback) => {
    Story.find({id: req.params.id}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

getAllStories = (req, res, callback) => {
    Story.find( (error, success) => connection.checkResponse(req, error, callback, success, false));
};

deleteStory = (req, res, callback) => {
    Story.findOneAndRemove({id: req.params.id}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

deleteQuestionStory = (req, res, callback) => {
    Story.findOneAndUpdate({id: req.params.id}, { $pull: {questions: {"_id": req.body.id}}}, {new: true}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

////////////////////////////////////////////////
exports.getStory = (req, res) => connection.realizeQuery(getStory, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.getAllStories = (req, res) => connection.realizeQuery(getAllStories, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), true);
exports.updateStory = (req, res) => connection.realizeQuery(editStory, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.addNewQuestionStory = (req, res) => connection.realizeQuery(addNewQuestionStory, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.createStory = (req, res) => connection.realizeQuery(createStory, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), true);
exports.deleteStory = (req, res) => connection.realizeQuery(deleteStory, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.deleteQuestionStory = (req, res) => connection.realizeQuery(deleteQuestionStory, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);

///
exports.setDefaultStories = (stories) => {
    Story.deleteMany().exec();
    stories.forEach((story) => {
        let newStory = Story({
            "id"	: story.id,
            "name"  : story.name,
            "isHuman"  : story.isHuman,
            "questions"  : story.questions
        });
        newStory.save();
    });
};