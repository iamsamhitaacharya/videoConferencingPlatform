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

            //Loops through every user currently in that room(inc the person who just joined) ans emits "user-joined" with : 
            // socket.id: who just entered, connections[path]: the full list of everyone in the room so each browser knows how many peer video connections to create.
            for(let a = 0; a< connections[path].length; a++){
                io.to(connections[path][a]).emit("user-joined", socket.id, connections[path]);
            }

            //if people were already chatting before this user arrived, the server loops through messages[path] and emits each 
            //past message only to the new user(io.to(socket.id))
            if(messages[path]!==undefined){
                for(let a=0; a<messages[path].length; a++){
                    io.to(socket.id).emit("chat-message", messages[path][a]["data"], messages[path][a]["sender"], messages[path][a]["socket-id-sender"])                
                }
            }
        });

        //Event 2: signal(The webRTC Handshake Postman)
        socket.on("signal", (toId, message) => {
            io.to(toId).emit("signal", socket.id, message);
        })

        //Event 3: chat-message(In-Call Room Chat)
        socket.on("chat-message", (data, sender) => {
            let matchingRoom = null;

            // Find which room this socket.id belongs to
            for (const [roomKey, users] of Object.entries(connections)) {
                if (users.includes(socket.id)) {
                    matchingRoom = roomKey;
                    break; // Stop searching once found
                }
            }

            // Save to room history and broadcast to everyone in that room
            if (matchingRoom) {
                if (!messages[matchingRoom]) {
                    messages[matchingRoom] = [];
                }

                messages[matchingRoom].push({
                    sender: sender,
                    data: data,
                    "socket-id-sender": socket.id
                });

                for (const userSocketId of connections[matchingRoom]) {
                    io.to(userSocketId).emit("chat-message", data, sender, socket.id);
                }
            }
        });

            //Event 4: disconnect
            socket.on("disconnect", ()=>{
                var diffTime = Math.abs(timeOnline[socket.id]- new Date());
                var key;
                for(const [room, persons] of JSON.parse(JSON.stringify(Object.entries(connections)))){
                    for(let a=0; a<persons.length; a++){
                        if(persons[a] === socket.id){
                            key =room;
                            for (let a = 0; a < connections[key].length; ++a) {
                                io.to(connections[key][a]).emit('user-left', socket.id)
                            }
                            var index = connections[key].indexOf(socket.id)
                            connections[key].splice(index, 1)
                            if (connections[key].length === 0) {
                                delete connections[key]
                            }
                        }
                    }
                }
            });

            //Another method for event-4:
            //  socket.on("disconnect", () => {
            //     const diffTime = Math.abs(timeOnline[socket.id] - new Date());
            //     delete timeOnline[socket.id]; // Clean up timestamp memory too

            //     for (const [roomKey, users] of Object.entries(connections)) {
            //         const index = users.indexOf(socket.id);

            //         if (index !== -1) {
            //             // Remove the disconnected user from the room
            //             users.splice(index, 1);

            //             // Tell everyone remaining in the room that this user left
            //             for (const remainingUserId of users) {
            //                 io.to(remainingUserId).emit("user-left", socket.id);
            //             }

            //             // Delete the room if nobody is left
            //             if (users.length === 0) {
            //                 delete connections[roomKey];
            //             }

            //             break; // User can only be in one room, so exit the loop
            //         }
            //     }
            // });
    
    });
}