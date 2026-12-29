const superagent = require('superagent');
const enviroments = require("./../../enviroment");

export const getLoggedUser = () => {
    return new Promise((resolve,reject) => {
        superagent.agent().post(enviroments.default.api.serverAPI + 'user/current')
            .withCredentials()
            .end((error, response) => {
                if (error) {
                    reject(error.response);
                } else {
                    let resp;
                    if(JSON.parse(response.text).message !== undefined) {
                        resp = {
                            id: "",
                            name: "",
                            role: "",
                            token: ""
                        }
                    } else {
                        resp = JSON.parse(response.text);
                    }
                    resolve(resp);
                }
            });
    });
};

export const Login = (form) => {
    return new Promise((resolve,reject) => {
        superagent.post(enviroments.default.api.serverAPI + 'user/login', form)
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

export const Register = (form) => {
    return new Promise((resolve,reject) => {
        superagent.post(enviroments.default.api.serverAPI + 'user/register', form)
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

export const Logout = () => {
    return new Promise((resolve,reject) => {
        superagent.post(enviroments.default.api.serverAPI + 'user/logout')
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

export const UpdatePoints = (id, points) => {
    return new Promise((resolve,reject) => {
        superagent.put(enviroments.default.api.serverAPI + 'user/' + id + '/updatePoints', {"points": points})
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

export const UpdateAlreadyAsked = (id, toId) => {
    return new Promise((resolve,reject) => {
        superagent.put(enviroments.default.api.serverAPI + 'user/' + id + '/addIdToAsked', {"id": toId})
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

export const NewQuestion = (id, questionAnswer) => {
    return new Promise((resolve,reject) => {
        superagent.put(enviroments.default.api.serverAPI + 'story/' + id + '/updateQuestions', questionAnswer)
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

export const RemoveQuestion = (id, idQuestion) => {
    return new Promise((resolve,reject) => {
        superagent.delete(enviroments.default.api.serverAPI + 'story/' + id + '/updateQuestions', {"id": idQuestion})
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