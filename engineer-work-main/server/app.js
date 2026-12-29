//import modules
const express = require("express");
const bodyParser = require("body-parser");
const enviroments = require("./enviroments.js");
const sockets = require("./config/sockets.js");
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const expressValidator = require('express-validator');
const passport = require('passport');
const session = require('express-session');
const connection = require("./config/database.js");
const utils = require("./utils/functions.js");
const MongoStore = require('connect-mongo')(session);

//import api
const characterAPI = require("./api/characters.js");
const routeAPI = require("./api/route.js");
const userAPI = require("./api/user.js");
const storyAPI = require("./api/story.js");

// set main varaibles
const app = express();
app.use(function (req, res, next) {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
});
app.use(session({ secret: 'adam', saveUninitialized: true, resave: true,
    store: new MongoStore({ mongooseConnection: connection.db }),
    cookie: {
        httpOnly: true,
        maxAge: 60*60*1000
    }
}));
app.use(passport.initialize());
app.use(passport.session());

const router = express.Router();

//config
app.use(bodyParser.urlencoded({ extended: true }));
app.use(expressValidator());
app.use(bodyParser.json());
app.use('/server/api/v1', router);
app.use('/server', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Credentials", "true");
    res.header("Access-Control-Allow-Methods", "GET,HEAD,OPTIONS,POST,PUT");
    res.header("Access-Control-Allow-Headers", "Authentication, content-type");
    next();
});

connection.connectToDb((error) => {
    console.log(error)
    userAPI.setDefaultUsers(require('./mock/users.json'));
    storyAPI.setDefaultStories(require('./mock/stories.json'));
    characterAPI.setDefaultCharacters(require('./mock/characters.json'));
});

// set api
const routerCharacter = express.Router();
      routerCharacter.get("", characterAPI.getAllCharacters);
      routerCharacter.post("", characterAPI.createCharacter);
      routerCharacter.get("/:id", characterAPI.getCharacters);
      routerCharacter.put("/:id", characterAPI.updateCharacter);
      routerCharacter.delete("/:id", characterAPI.deleteCharacter);
router.use("/characters", routerCharacter);

const routerRoute = express.Router();
      routerRoute.get("/:waypoint0/:waypoint1", routeAPI.getParticularWay);
router.use("/route", routerRoute);

const routerUser = express.Router();
      routerUser.post("/login", userAPI.loginUser);
      routerUser.post("/logout", userAPI.logoutUser);
      routerUser.post("/current", utils.checkAuth, userAPI.currentUser);
      routerUser.post("/register", userAPI.registerUser);
      routerUser.get("", utils.checkAuth, userAPI.getAllUsers);
      routerUser.get("/:id", userAPI.getUser);
      routerUser.put("/:id", userAPI.updateUser);
      routerUser.put("/:id/updatePoints", userAPI.updatePoints);
      routerUser.put("/:id/addIdtoAsked", userAPI.addIdToAsked);
router.use("/user", routerUser);

const routerStory = express.Router();
      routerStory.get("", storyAPI.getAllStories);
      routerStory.post("", storyAPI.createStory);
      routerStory.get("/:id", storyAPI.getStory);
      routerStory.put("/:id", storyAPI.updateStory);
      routerStory.put("/:id/updateQuestions", storyAPI.addNewQuestionStory);
      routerStory.delete("/:id/updateQuestions", storyAPI.deleteQuestionStory);
      routerStory.delete("/:id", storyAPI.deleteStory);
router.use("/story", routerStory);



// starting sockets and server
sockets.startSocketServer(app, app.listen(enviroments.app.port));
console.log("Server Started @ " + new Date() + " Running on port no: " + enviroments.app.port);


