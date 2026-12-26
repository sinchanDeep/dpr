import { combineReducers, configureStore, createAction, type UnknownAction } from "@reduxjs/toolkit";
import PlayerSlice from "./slices/PlayerSlice";
import signInSlice from "./slices/SignInSlice";

export const resetStore = createAction('store/reset');

const appReducer = combineReducers({
    player: PlayerSlice,
    signIn: signInSlice,
});

const rootReducer = (
    state: ReturnType<typeof appReducer> | undefined,
    action: UnknownAction,
) => appReducer(resetStore.match(action) ? undefined : state, action);

export const store = configureStore({ reducer: rootReducer });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;