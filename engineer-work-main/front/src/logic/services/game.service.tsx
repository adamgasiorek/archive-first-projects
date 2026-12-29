const superagent = require('superagent');
const enviroments = require("./../../enviroment");

export const GetRoute = (waypoint0,waypoint1) => {
    return new Promise((resolve,reject) => {
        superagent.get(enviroments.default.api.serverAPI + 'route/'+waypoint0+'/'+waypoint1)
            .withCredentials()
            .end((error, response) => {
                if (error) {
                    reject(error.response);
                } else {
                    resolve(response.body)
                }
            });
    });
};

export const GetCharacters = () => {
    return new Promise((resolve,reject) => {
        superagent.get(enviroments.default.api.serverAPI + 'characters')
            .withCredentials()
            .end((error, response) => {
                if (error) {
                    reject(error.response);
                } else {
                    resolve(response.body)
                }
            });
    });
};

export const GetStories = () => {
    return new Promise((resolve,reject) => {
        superagent.get(enviroments.default.api.serverAPI + 'story')
            .withCredentials()
            .end((error, response) => {
                if (error) {
                    reject(error.response);
                } else {
                    resolve(response.body)
                }
            });
    });
};