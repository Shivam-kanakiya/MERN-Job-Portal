import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import jobSlice from "./jobSlice";
import companySlice from "./companySlice";
import applicationSlice from "./applicationSlice";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage';
//const storage = storageModule.default || storageModule;            naaa chale to ye add karo        storage me error aaya tha  is liye likha tha abhi vite.config se ye error hata ya hai

console.log("storage:", storage);
console.log("getItem:", storage?.getItem);
console.log("setItem:", storage?.setItem);
console.log("storage.default:", storage.default);

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
}

const rootReducer = combineReducers({
  auth:authSlice,
  job:jobSlice,
  company:companySlice,
  application:applicationSlice,
})

const appReducer = (state, action) => {//chatgtp wala fun
  const newState = rootReducer(state, action);

  if (action.type === REHYDRATE && newState?.auth) {
    return {
      ...newState,
      auth: {
        ...newState.auth,
        loading: false,
      },
    };
  }

  return newState;
};// yaha tak

//const persistedReducer = persistReducer(persistConfig, rootReducer)
//const persistedReducer = persistReducer(persistConfig, appReducer)    //chatgtp
const persistedReducer = persistReducer(persistConfig, rootReducer)
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store;
