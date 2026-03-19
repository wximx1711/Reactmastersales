import api from "../api";
import { USER_LOGGED_IN, USER_LOGGED_OUT } from "../types";
import { setAuthorizationHeader } from "../utils";

const userLoggedIn = authInfo => ({
  type: USER_LOGGED_IN,
  authInfo
});

const userLoggedOut = () => ({
  type: USER_LOGGED_OUT
});

export const loginUser = ({ username, password, rememberMe }) => async dispatch => {
  console.log(process.env.IS_PROD);
  const tokens = await api.auth.login({ username, password });
  setAuthorizationHeader(tokens.authToken, { persist: !!rememberMe });
  dispatch(userLoggedIn({ ...tokens, username }));
};

export const logout = () => dispatch => {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("appstate");
  localStorage.removeItem("token");
  localStorage.removeItem("appstate");
  localStorage.removeItem("rememberMe");
  setAuthorizationHeader();
  dispatch(userLoggedOut());
};
