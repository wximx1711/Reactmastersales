import thunk from "redux-thunk";
import { createStore, applyMiddleware } from "redux";
import { createLogger } from "redux-logger";
import reducers from "./reducers";
import { setAuthorizationHeader } from "./utils";

const getPersistStorage = () =>
  localStorage.getItem("rememberMe") === "true" ? localStorage : sessionStorage;

const storage = getPersistStorage();
const persistedState = storage.getItem("appstate")
  ? JSON.parse(storage.getItem("appstate"))
  : {};

const persistedToken = storage.getItem("token");
if (persistedToken) {
  setAuthorizationHeader(persistedToken, {
    persist: localStorage.getItem("rememberMe") === "true"
  });
}

const configureStore = () => {
  const middlewares = [];

  middlewares.push(thunk);

  if (process.env.REACT_APP_ACC_BOOK !== "production") {
    middlewares.push(createLogger());
  }

  return createStore(reducers, persistedState, applyMiddleware(...middlewares));
};

const store = configureStore();

store.subscribe(() => {
  const persistStorage = getPersistStorage();
  persistStorage.setItem("appstate", JSON.stringify(store.getState()));

  if (persistStorage === sessionStorage) {
    localStorage.removeItem("appstate");
  }
});

export default store;

/*
window.addEventListener('storage',function(e){
   if(e.storageArea===sessionStorage){
     alert('change');
   } 
   // else, event is caused by an update to localStorage, ignore it
});
*/
