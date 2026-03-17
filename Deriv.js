import WebSocket from "ws";
import { ENV } from "../config/env.js";

export function connectDeriv(token) {
  return new Promise((resolve, reject) => {

    const ws = new WebSocket(
      `wss://ws.derivws.com/websockets/v3?app_id=${ENV.CLIENT_ID}`
    );

    ws.on("open", () => {
      ws.send(JSON.stringify({
        authorize: token
      }));
    });

    ws.on("message", (msg) => {
      const data = JSON.parse(msg);

      if (data.error) {
        reject(data.error);
      }

      if (data.msg_type === "authorize") {
        resolve({ ws, data });
      }
    });

    ws.on("error", reject);
  });
}