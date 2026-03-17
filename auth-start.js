import express from "express";
import crypto from "crypto";
import { generatePKCE } from "../services/pkce.js";
import { ENV } from "../config/env.js";

const router = express.Router();

router.get("/", (req, res) => {

  const { codeVerifier, codeChallenge } = generatePKCE();
  const state = crypto.randomBytes(16).toString("hex");

  req.session.codeVerifier = codeVerifier;
  req.session.state = state;

  const url = "https://oauth.deriv.com/oauth2/authorize?" +
    new URLSearchParams({
      app_id: ENV.CLIENT_ID,
      response_type: "code",
      scope: "trade account",
      redirect_uri: ENV.REDIRECT_URI,
      state,
      code_challenge: codeChallenge,
      code_challenge_method: "S256"
    });

  res.redirect(url);
});

export default router;