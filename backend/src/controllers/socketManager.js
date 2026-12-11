import { Server} from "socket.io";

let connections = {};  //maps each meeting URL(path) to an array of connected user socket IDs.
let messages = {};  //maps each meeting URL to an array of chat objects sent during that call so late joiners can catch up.
let timeOnline = {};  //maps each socket.id to the exact Date timestamp when they joined, used later to calculate how long they stayed in the meeting.

export const connectToSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
            allowedHeaders: ["*"],
            credentials: true,
        }
    });

}