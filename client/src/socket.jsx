import { io } from "socket.io-client";

// ✅ Connect to the local server
export const socket = io("http://localhost:4000", {
  transports: ["websocket"],
});
