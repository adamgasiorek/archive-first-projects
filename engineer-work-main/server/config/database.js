const mongoose = require("mongoose");
const enviroments = require("./../enviroments.js");
const option = {
    socketTimeoutMS: 30000,
    keepAlive: true,
    reconnectTries: 30000,
    useNewUrlParser: true
};


exports.connectToDb = (callback) => {
	if (mongoose.connection.readyState) {
		callback({msg: "connected", code: 200});
		return;
	}
    mongoose.connect("mongodb://" +enviroments.db.user+":"+enviroments.db.password+"@"+enviroments.db.host+":"+enviroments.db.port+"/"+enviroments.db.name, option);
    mongoose.set('useFindAndModify', false);
	mongoose.connection.on("connected", () => {
		callback({msg: "connected", code: 200});
	});

	mongoose.connection.on("error", (err) => {
        console.log("[connectToDb] Error connecting to DB " + err);
		callback(err);
	});
};
exports.db = mongoose.connection;

exports.checkErrorsArguments = (req, res) => {
    if (!req.params.id) {
        res.status(400).json({msg: "Missing required parameter", status: "BAD_REQUEST"});
        return;
    }
};

exports.checkErrorsConnection = (error, res) => {
    if (error) {
        return res.status(500).json({msg: "Error connecting to db", status: "CONNECTION_ERROR"});
    }
};

exports.checkErrorsReceiving = (error, res, success) => {
    if (error) {
        res.status(500).json({msg: "Error receiving the info",  status: "CONNECTION_ERROR"});
        return;
    }
    res.status(200).json(success);
};

exports.checkResponse = (req, error, callback, success, continueAction) => {
    if (error) {
        console.log(req.method + " " + req.baseUrl + " " + req.params.id +" Error fetching the doc " + error);
        callback(error);
        return;
    }
    if(!continueAction)
        callback(undefined, success);
};

exports.realizeQuery = ( func , req, res, callback, noParameters ) => {
    if(!noParameters)
        this.checkErrorsArguments(req, res);

        func(req, res, callback);
};
