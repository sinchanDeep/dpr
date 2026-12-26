import { AudioTrack, SubtitleTrack } from "expo-video";
import mitt from "mitt"

type Events = {
    resolutionSelected : {
            id : string,
            text : string
        },
    audioSelected : AudioTrack,
    subSelected : SubtitleTrack,
    speedSelected : number
}

export const PlayerEvents = mitt<Events>();