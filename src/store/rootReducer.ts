import { combineReducers } from "@reduxjs/toolkit";
import userReducer from "../storeServices/user/userReducer";
import authReducer from "../storeServices/auth/authReducer";

const combinedReducer = combineReducers({
  user: userReducer,
  auth: authReducer,
});

const rootReducer = (state, action) => {
  if (action.type === "USER_LOGOUT") {
    state = undefined;
  }
  return combinedReducer(state, action);
};

export default rootReducer;
