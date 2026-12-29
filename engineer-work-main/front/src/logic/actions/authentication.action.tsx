export const LOGIN_SUCCESS = '[Authentication] Login Success';
export const LOGOUT_SUCCESS = '[Authentication] Logout Success';
export const AUTHENTICATED_SUCCESS = '[Authentication] Authentication Success';
export const SET_POINT_SUCCESS = '[Authentication] Set Point Success';
export const SET_ALREADY_ASKED_SUCCESS = '[Authentication] Set Already Asked Success';

export const SetAlreadyAskedSuccess = (payload: any) => ({ type: SET_ALREADY_ASKED_SUCCESS, payload });
export const SetPointSuccess = (payload: any) => ({ type: SET_POINT_SUCCESS, payload });
export const LoginSuccess = (payload: any) => ({ type: LOGIN_SUCCESS, payload });
export const AuthenticatedSuccess = (payload: any) => ({ type: AUTHENTICATED_SUCCESS, payload });