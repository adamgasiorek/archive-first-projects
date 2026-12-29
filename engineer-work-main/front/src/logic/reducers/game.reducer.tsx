import * as gameAction from '../actions/game.action'

export class gameModel {
    route: any;
    stories: any;
    characters: any;
    map: {
        center: {
            lat: any;
            lng: any;
        }
    };
}

const initialState: gameModel = {
    route: null,
    stories: null,
    characters: null,
    map: {
        center: {
            lat: null,
            lng: null
        }
    },
};

export default function reducer(state = initialState, action) {
    switch (action.type) {
        case gameAction.SET_ROUTE_SUCCESS: {
            return {
                ...state,
                route: action.payload
            }
        }

        case gameAction.SET_STORIES_SUCCESS: {
            return {
                ...state,
                stories: action.payload
            }
        }

        case gameAction.SET_CHARACTERS_SUCCESS: {
            return {
                ...state,
                characters: action.payload
            }
        }

        case gameAction.SET_MAP_CENTER_SUCCESS: {
            return {
                ...state,
                map: {
                    center: action.payload
                }
            }
        }

        default:
            return state
    }
}

