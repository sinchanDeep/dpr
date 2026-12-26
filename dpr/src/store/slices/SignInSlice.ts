import { createSlice } from "@reduxjs/toolkit";

export type signInType = {
    userName : string,
    password : string
}

const initialState : signInType = {
    userName : "",
    password : ""
}

const signInSlice = createSlice({
    name : "signInSlice",
    initialState,
    reducers : {
        writeToUserName : (state,action) => {
            state.userName = action.payload;
        },
        writeToPassword : (state,action) => {
            state.password = action.payload;
        }
    }
});

export const {writeToUserName,writeToPassword} = signInSlice.actions;
export default signInSlice.reducer;