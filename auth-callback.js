import express from "express";
import { exchangeCode } from "../services/token.js";
import { validateState } from "../middlewares/security.js";
import { saveSession } from "../services/session.js";

const router = express.Router();

router.get("/", async (req, res) => {

  const { code, state } = req.query;

  if (!code || !validateState(req, state)) {
    return res.redirect("/?error=invalid_state");
  }

  try {
    const tokenData = await exchangeCode({
      code,
      codeVerifier: req.session.codeVerifier
    });

    if (!tokenData.access_token) {
      return res.redirect("/?error=token_failed");
    }

    saveSession(req, tokenData);

    res.redirect("/?success=1");

  } catch (err) {
    res.redirect("/?error=server_error");
  }
});

export default router;