import fetch from "node-fetch";
import { ENV } from "../config/env.js";

export async function exchangeCode({ code, codeVerifier }) {
  const res = await fetch("https://api.deriv.com/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: ENV.CLIENT_ID,
      code,
      code_verifier: codeVerifier,
      redirect_uri: ENV.REDIRECT_URI
    })
  });

  if (!res.ok) {
    throw new Error("Token request failed");
  }

  return await res.json();
}