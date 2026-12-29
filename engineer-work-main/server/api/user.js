const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const BearerStrategy = require('passport-http-bearer').Strategy;
const User = require("../models/user.js");
const Character = require("../models/characters.js");
const Story = require("../models/story.js");
const bcrypt = require('bcryptjs');
const connection = require("../config/database.js");
const jwt = require('jwt-simple');
///////////////////////////////////// LOGIN ///////////////////////////
passport.use(new BearerStrategy((token, done) => {
    User.findOne({ token: token }, function (err, user) {
            if (err) { return done(err); }
            if (!user) { return done(null, false); }
            return done(null, user, { scope: 'all' });
        });
}));


passport.serializeUser(function (user, done) {
    done(null, user.token);
});

passport.deserializeUser(function (token, done) {
    User.findOne({token: token}, function (err, user) {
        done(err, user);
    });
});

const SECRET = 'mysecret';

exports.loginUser = (req, res, callback) => {
    let name = req.body.name;
    let password = req.body.password;

    User.findOne({ name: name}, (err, user) => {
        if (err) { return err; }
        if (user) {
            bcrypt.compare(password, user.password, (error, isMatching) => {
                if(isMatching) {
                    let token = jwt.encode({ name }, SECRET);
                    User.findOneAndUpdate({name: name}, {$set:{token: token}}, {new: true}, (errDoc, doc) => {
                        if (errDoc) {
                            res.status(500).json({ message: "Something wrong when updating data!" });
                        } else {
                            passport.authenticate('bearer', {}, (errPassport, user, info) => {
                                if(errPassport) { return res.status(500).json(errPassport); }
                                req.logIn(doc, (errReq) => {
                                    if(errReq) { return res.status(500).json(errReq); }
                                    return res.status(200).json(doc);
                                })
                            })(req, res, callback);
                        }
                    })
                }
            });
        } else {
            res.status(400).json({ message: 'Cannot find user with this credentials' });
            return null;
        }
    });
}

exports.logoutUser = (req, res, callback) => {
    req.logout();
    res.status(200).json({ message: 'Logout success' });
}

exports.currentUser = (req, res, callback) => {
    res.json(req.user);
}

randomIntFromInterval = (min,max) => {
    return Math.random()*(max-min)+min;
}

exports.registerUser = (req, res, callback) => {
    let name = req.body.name;
    let password = req.body.password;
    let role = req.body.role === undefined ? "USER" : req.body.role;

    // Validation
    req.checkBody('name', 'name is required').notEmpty();
    req.checkBody('password', 'password is required').notEmpty();

    var errors = req.validationErrors();

    if (errors) {
        res.json({
            errors: errors
        });
    } else {
        User.findOne({name: name}, (error, success) => {
            if(!success) {
                bcrypt.genSalt(10, (err, salt) => {
                    bcrypt.hash(password, salt, (err, hash) => {
                        new User({
                            name: name,
                            password: hash,
                            role: role,
                            token: '',
                            currentPoints: 0,
                            alreadyAsked: []
                        }).save((err, doc) => {
                            let hashImage = Math.floor(randomIntFromInterval(1,8))+"-"+Math.floor(randomIntFromInterval(1,8));
                            let positionLng = randomIntFromInterval(19.932025,19.944383)
                            let positionLat = randomIntFromInterval(50.061299,50.066065)

                            new Character({
                                id: doc._id,
                                image: hashImage,
                                position: {
                                    lat: positionLat,
                                    lng: positionLng
                                }
                            }).save();

                            new Story({
                                id: doc._id,
                                name: name,
                                isHuman: true,
                                questions: []
                            }).save();
                        });



                    });
                });

                res.status(200).json({ message: 'Registered new user' });
            } else {
                res.status(500).json({msg: "Already exist user with this name"});
            }
        });
    }
};

///////////////////
exports.setDefaultUsers = (users) => {
    User.deleteMany().exec();
    users.forEach((user) => {
        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(user.password, salt, (err2, hash) => {
                User({
                    "id": user.id,
                    "name"  : user.name,
                    "password"   : hash,
                    "role"   : user.role,
                    "token"   : user.token,
                    "currentPoints": user.currentPoints,
                    "alreadyAsked": user.alreadyAsked
                }).save();
            });
        });
    });
};

//////////////////////////////////// CRUD //////////////////////////////////////////////
editUser = (req, res, callback) => {
    User.findOneAndUpdate({id: req.params.id}, req.body, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

updatePoints = (req, res, callback) => {
    User.findOneAndUpdate({id: req.params.id}, { $inc: {currentPoints: req.body.points}}, {new: true}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

addIdToAsked = (req, res, callback) => {
    User.findOneAndUpdate({id: req.params.id}, { $push: {alreadyAsked: req.body.id}}, {new: true}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

getUser = (req, res, callback) => {
    User.find({id: req.params.id}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

getAllUsers = (req, res, callback) => {
    User.find( (error, success) => connection.checkResponse(req, error, callback, success, false));
};

deleteUser = (req, res, callback) => {
    User.findOneAndRemove({id: req.params.id}, (error, success) => connection.checkResponse(req, error, callback, success, false));
};

////////////////////////////////////////////////
exports.getUser = (req, res) => connection.realizeQuery(getUser, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.getAllUsers = (req, res) => connection.realizeQuery(getAllUsers, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), true);
exports.updateUser = (req, res) => connection.realizeQuery(editUser, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.updatePoints = (req, res) => connection.realizeQuery(updatePoints, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.addIdToAsked = (req, res) => connection.realizeQuery(addIdToAsked, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);
exports.deleteUser = (req, res) => connection.realizeQuery(deleteUser, req, res, (err, success) => connection.checkErrorsReceiving(err, res, success), false);