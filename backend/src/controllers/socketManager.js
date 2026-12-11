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
    io.on("connection", (socket)=> {
        console.log("Someone connected");

        //Event 1:(entering a meeting room)
        socket.on("join-call", (path) => {
            if(connections[path] === undefined){
                connections[path] =[];
            }
            connections[path].push(socket.id)
            timeOnline[socket.id] = new Date();
        });

        //Loops through every user currently in that room(inc the person who just joined) ans emits "user-joined" with : 
        // socket.id: who just entered, connections[path]: the full list of everyone in the room so each browser knows how many peer video connections to create.
        for(let a = 0; a< connections[path].length; a++){
            io.to(connections[path][a].emit("user-joined", socket.id, connections[path]));
        }

        //if people were already chatting before this user arrived, the server loops through messages[path] and emits each 
        //past message only to the new user(io.to(socket.id))
        if(messages[path]!==undefined){
            for(let a=0; a<messages[path].length; a++){
                io.to(socket.id).emit("chat-message", messages[path][a]["data"], messages[path][a]["sender"], messages[path][a]["socket-id-sender"])                
            }
        }
    });
}