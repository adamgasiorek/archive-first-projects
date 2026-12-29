import { combineReducers } from 'redux'
import authentication from './authentication.reducer'
import game from './game.reducer'

export default combineReducers({
    authentication: authentication,
    game: game,
})


export const getUser = (state) => state.authentication;
export const getCharacters = (state) => state.characters;
export const getGame = (state) => state.game;

export const getGameRoute = (state) => state.game.route;
export const getGameStories = (state) => state.game.stories;