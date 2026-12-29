import * as React from 'react';
import { connect } from 'react-redux'
import { SetRouteSuccess, SetStoriesSuccess, SetCharactersSuccess, SetMapCenterSuccess } from '../../logic/actions/game.action'
import '../styles/home.scss';
import ReactMapboxGl, { Marker } from "react-mapbox-gl";
const enviroments = require("./../../enviroment");
import {GetRoute, GetStories, GetCharacters} from "../../logic/services/game.service";
import {getGameRoute, getUser} from "../../logic/reducers/index.reducer";
import {goCharacterFromTo, handleWay, getDialog} from "./engine";
import socketIOClient from "socket.io-client";
import PopoverComponent from "./ui/popover.component";
import ModalComponent from "./ui/modal.component";

const Map = ReactMapboxGl({
    accessToken: enviroments.default.map.token,
    scrollZoom: false,
    dragPan: false
});

class Home extends React.Component<any, any> {
    socket: socketIOClient;

    constructor(props: any) {
        super(props);
        this.state = {
            map: {
                center: {
                    lat: enviroments.default.map.center[1],
                    lng: enviroments.default.map.center[0]
                }
            },
            myUser: {
                currentPoint: 0,
                alreadyAsked: []
            },
            characters: [],
            stories: [],
            modal: null,
            walking: false
        }
        this.socket = socketIOClient(enviroments.default.api.server, {path: '/server/socket-io'});
    }

    componentDidMount() {
        // Listen Socket
        this.socket.on("moveCharacter", (data) => {
            goCharacterFromTo(data, this.state.myUser.id, this);
        });
    }

    componentWillReceiveProps(nextProps) {
        this.setState((prevState) => {
            return ({
                ...prevState,
                myUser: nextProps.currentUser
            })
        })

        GetStories().then((data) => {
            this.props.setStoriesSuccess(data);
            this.setState((prevState) => {
                return ({
                    ...prevState,
                    stories: data
                })
            })
        });

        GetCharacters().then((data:any) => {
            // Load center
            let position = data.find(b => b.id == this.state.myUser.id).position;
            this.props.setMapCenterSuccess(position);
            this.props.setCharactersSuccess(data);
            this.setState((prevState) => {
                return ({
                    ...prevState,
                    characters: data,
                    map: {
                        center: {
                            lat: position.lat,
                            lng: position.lng
                        }
                    }
                })
            })
        });
    }

    onClickMap = (map, evt) => {
        if(!this.state.walking) {
            let startedPos = this.state.characters.find(b => b.id == this.state.myUser.id);
            let from = startedPos.position.lat+','+startedPos.position.lng;
            let to = evt.lngLat.lat+','+evt.lngLat.lng;

            GetRoute(from, to).then((data) => handleWay(data, this));
        }
    }

    render() {
        return (
            <div>
                <div className='button-container'>
                    <PopoverComponent stories={this.state.stories} myUser={this.state.myUser}/>
                    <ModalComponent data={this.state.modal} element={this} />
                </div>

                <Map style={enviroments.default.map.style} center={this.state.map.center}
                     zoom={[enviroments.default.map.zoom]} pitch={[enviroments.default.map.pitch]}
                     onClick={this.onClickMap}>
                        {this.state.characters.map((character, i) => {
                            console.log();
                            return <Marker coordinates={[character.position.lng, character.position.lat]} key={i}>
                                        <div className={`character character${character.image}`} onClick={() => getDialog(character, this)}></div>
                                    </Marker>;
                        })}
                </Map>
            </div>
        )
    }
}

const mapStateToProps = (state) => ({
    route: getGameRoute(state),
    currentUser: getUser(state)
});

const mapDispatchToProps = {
    setRouteSuccess: SetRouteSuccess,
    setStoriesSuccess: SetStoriesSuccess,
    setCharactersSuccess: SetCharactersSuccess,
    setMapCenterSuccess: SetMapCenterSuccess,
};

export default connect(mapStateToProps, mapDispatchToProps)(Home)

