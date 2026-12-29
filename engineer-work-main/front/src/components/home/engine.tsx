import {asyncForEach, waitFor} from "../../utils/functions";
import {message} from "antd";
const enviroments = require("./../../enviroment");


const getDistanceFromLatLonInKm = (lat1,lon1,lat2,lon2) => {
    const deg2rad = (deg) => {
        return deg * (Math.PI/180)
    }
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2-lat1);  // deg2rad below
    var dLon = deg2rad(lon2-lon1);
    var a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon/2) * Math.sin(dLon/2)
    ;
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    var d = R * c; // Distance in km
    return d * 1000; // Distance in metres
}

const changePositionOfCharacter = (characters, id, edits) => {
    let found = characters.find(b => b.id == id);
    Object.assign(found,{position: {
            lat : found.position.lat+edits.width,
            lng : found.position.lng+edits.height,
        }});
    return characters;
}


const goCharacterFromTo = (data, idUser, element) => {
    let speed = 1;
    let steps = 80;
    let width = (data.to.lat - data.from.lat)/steps;
    let height = (data.to.lng - data.from.lng)/steps;
    let x = 0;
    let interval = setInterval( () => {
        element.setState((prevState) => {
            let mapCenter = data.id === idUser ?{
                center: {
                    lat: prevState.map.center.lat+width,
                        lng: prevState.map.center.lng+height
                }
            } : prevState.map;
            return ({
                ...prevState,
                characters: changePositionOfCharacter(prevState.characters, data.id, {width, height}),
                map: mapCenter
            })
        })

        if (++x === steps) {
            clearInterval(interval);
        }
    }, data.travelTime/(speed*steps));
}

const handleWay = (data, element) => {
    element.props.setRouteSuccess(data);

    const messageBox = message.loading('Walking', 0);
    element.setState((prevState) => ({ ...prevState, walking: true }));

    let travelTime;
    asyncForEach(element.props.route, async (route, index) => {
        if(index !== 0) {
            let currPos = element.state.characters.find(b => b.id == element.state.myUser.id);
            element.socket.emit('moveCharacter', {from: currPos.position,
                                                  to: route.point,
                                                  time: travelTime,
                                                  id: element.state.myUser.id});

            if(index === element.props.route.length - 1) {
                element.setState((prevState) => ({ ...prevState, walking: false }));
                setTimeout(messageBox, travelTime);
            } else {
                await waitFor(travelTime);
                travelTime = (route.travelTime*10)+200;
            }
        } else {
            travelTime = (route.travelTime*10)+200;
        }


    })
}

const getDialog = (character, element) => {
    if(character.id !== element.state.myUser.id) {
        if(element.state.myUser.alreadyAsked.indexOf(character.id) > -1) {
            message.warning('You asked him already', 1.5);
        } else {
            let myPosition = element.state.characters.find(b => b.id == element.state.myUser.id).position;
            if(getDistanceFromLatLonInKm(character.position.lat, character.position.lng, myPosition.lat, myPosition.lng) < enviroments.default.map.radiusClickable) {
                let stories = element.state.stories.find(b => b.id == character.id);
                element.setState((prevState) => {
                    return ({
                        ...prevState,
                        modal: {
                            visible: true,
                            stories: stories
                        }
                    })
                });
            } else {
                message.warning('Too far away', 1.5);
            }
        }
    }
}

export {goCharacterFromTo, handleWay, getDialog}