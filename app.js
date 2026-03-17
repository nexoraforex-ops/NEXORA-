import express from "express";
import session from "express-session";
import cors from "cors";
import fs from "fs";

import { ENV } from "./config/env.js";

import authStart from "./routes/auth-start.js";
import authCallback from "./routes/auth-callback.js";
import logout from "./routes/logout.js";
import userRoute from "./routes/user.js";

const app = express();

// logs
if (!fs.existsSync("./logs")) {
  fs.mkdirSync("./logs");
}

// trust proxy (produção)
app.set("trust proxy", 1);

// cors
app.use(cors({
  origin: ENV.FRONTEND_URL,
  credentials: true
}));

// sessão
app.use(session({
  secret: ENV.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: ENV.NODE_ENV === "production",
    httpOnly: true,
    sameSite: ENV.NODE_ENV === "production" ? "none" : "lax"
  }
}));

app.use(express.json());

// rotas
app.use("/auth/start", authStart);
app.use("/auth/callback", authCallback);
app.use("/auth/logout", logout);
app.use("/api/user", userRoute);

// health check
app.get("/", (req, res) => {
  res.send("NEXORA BACKEND RUNNING 🔥");
});

app.listen(ENV.PORT, () => {
  console.log(`🚀 Server: http://localhost:${ENV.PORT}`);
});