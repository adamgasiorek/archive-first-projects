const superagent = require('superagent');
const enviroments = require("./../enviroments.js");

exports.getParticularWay = (req, res, callback) => {

    const urlProperties = {
        waypoint0: req.params.waypoint0,
        waypoint1: req.params.waypoint1,
        mode: 'fastest;pedestrian',
        app_id: enviroments.here.app_id,
        app_code: enviroments.here.app_code
    };

    superagent.get('https://route.api.here.com/routing/7.2/calculateroute.json')
        .query(urlProperties)
        .end((error, response) => {
            if (error) {
                if(error["response"].text)
                    error["response"].text = JSON.parse(error["response"].text);
                res.send(error.response);
            } else {
                let obj = response.body;
                    obj = obj.response.route[0].leg[0].maneuver.map(cord => ({ point: {lat: cord.position.latitude, lng: cord.position.longitude}, travelTime: cord.travelTime }));

                res.send(obj);
            }
        });


};
