import * as authenticationAction from '../actions/authentication.action'

export class authenticationModel {
    id: string;
    name: string;
    role: string;
    token: string;
    currentPoints: number;
    alreadyAsked: Array<any>;
}

const initialState: authenticationModel = {
    id: "",
    name: "",
    role: "",
    token: "",
    currentPoints: 0,
    alreadyAsked: []
};

export default function reducer(state = initialState, action) {
    switch (action.type) {
        case authenticationAction.AUTHENTICATED_SUCCESS: {
            let id = action.payload.id === undefined ? action.payload._id : action.payload.id;
            return {
                ...state,
                name: action.payload.name,
                id: id,
                token: action.payload.token,
                role: action.payload.role,
                currentPoints: action.payload.currentPoints,
                alreadyAsked: action.payload.alreadyAsked,
            }
        }

        case authenticationAction.LOGIN_SUCCESS: {
            let id = action.payload.id === undefined ? action.payload._id : action.payload.id;
            return {
                id: id,
                name: action.payload.name,
                token: action.payload.token,
                role: action.payload.role,
                currentPoints: action.payload.currentPoints,
                alreadyAsked: action.payload.alreadyAsked,
            }
        }

        case authenticationAction.SET_POINT_SUCCESS: {
            return {
                ...state,
                currentPoints: action.payload
            }
        }

        case authenticationAction.SET_ALREADY_ASKED_SUCCESS: {
            return {
                ...state,
                alreadyAsked: action.payload
            }
        }

        default:
            return state
    }
}

