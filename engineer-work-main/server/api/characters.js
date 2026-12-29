const connection = require("../config/database.js");
const Character = require("../models/characters.js");

editCharacter = (req, res, callback) => {
    Character.findOneAndUpdate({id: req.params.id}, req.body, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

createCharacter = (req, res, callback) => {
    Character.find({id: req.body.id}, (error, success) => {
        connection.checkResponse(req, error, callback, success, true);

        if (success.length === 0) {
            let character = Character({
                "id"  : req.body.id,
                "name"  : req.body.name,
                "position"   : {
                    lat : req.body.position.lat,
                    lng : req.body.position.lng
                }
            });
            character.save( (error, success) => connection.checkResponse(req, error, callback, success, false));
        } else {
            res.status(500).json({msg: "Already existing element with this id",  status: "BAD_REQUEST"});
        }
    });
};

getCharacter = (req, res, callback) => {
    Character.find({id: req.params.id}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

getAllCharacters = (req, res, callback) => {
    Character.find( (error, success) => connection.checkResponse(req, error, callback, success, false));
};

deleteCharacter = (req, res, callback) => {
    Character.findOneAndRemove({id: req.params.id}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

////////////////////////////////////////////////
exports.getCharacters = (req, res) => connection.realizeQuery(getCharacter, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.getAllCharacters = (req, res) => connection.realizeQuery(getAllCharacters, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), true);
exports.updateCharacter = (req, res) => connection.realizeQuery(editCharacter, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.createCharacter = (req, res) => connection.realizeQuery(createCharacter, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), true);
exports.deleteCharacter = (req, res) => connection.realizeQuery(deleteCharacter, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);

/////////////////
exports.setDefaultCharacters = (characters) => {
    Character.deleteMany().exec();
    characters.forEach((character) => {
        Character({
            "id"  : character.id,
            "position"   : {
                "lat": character.position.lat,
                "lng": character.position.lng
            },
            "image": character.image
        }).save();
    });
};