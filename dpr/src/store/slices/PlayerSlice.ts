import { createSlice } from "@reduxjs/toolkit";
import { AudioTrack, SubtitleTrack } from "expo-video";

type reudcerType = {
    selectedQuality : { id : string, text : string },
    selectedAudio : AudioTrack,
    selectedSub : SubtitleTrack,
    videoSpeed : number
}
const initialState : reudcerType= {
    selectedQuality : { id : "auto", text : "Auto" },
    selectedAudio : {id : "",label : "",language : "",autoSelect : false,isDefault : false,name : ""},
    selectedSub : {label : "",language : "",autoSelect : false,id : "",isDefault : false,name : ""},
    videoSpeed : 1
}

const PlayerSlice = createSlice({
    name : "PlayerSlice",
    initialState,
    reducers : {
        updateQuality : (state,action) => {
            state.selectedQuality = action.payload;
        },
        updateAudio : (state,action) => {
            state.selectedAudio = action.payload;
        },
        updateSub : (state,action) => {
            state.selectedSub = action.payload;
        },
        updateSpeed : (state,action) => {
            state.videoSpeed = action.payload
        }
    }
});

export const {updateQuality,updateAudio,updateSub,updateSpeed} = PlayerSlice.actions;
export default PlayerSlice.reducer;
