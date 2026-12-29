export const SET_ROUTE_SUCCESS = '[Game] Set Route Success';
export const SET_STORIES_SUCCESS = '[Game] Set Stories Success';
export const SET_CHARACTERS_SUCCESS = '[Game] Set Characters Success';
export const SET_MAP_CENTER_SUCCESS = '[Game] Set Map Center Success';

export const SetMapCenterSuccess = (payload: any) => ({ type: SET_MAP_CENTER_SUCCESS, payload });
export const SetRouteSuccess = (payload: any) => ({ type: SET_ROUTE_SUCCESS, payload });
export const SetStoriesSuccess = (payload: any) => ({ type: SET_STORIES_SUCCESS, payload });
export const SetCharactersSuccess = (payload: any) => ({ type: SET_CHARACTERS_SUCCESS, payload });
