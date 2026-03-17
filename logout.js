import express from "express";
import { clearSession } from "../services/session.js";

const router = express.Router();

router.get("/", (req, res) => {
  clearSession(req);
  res.redirect("/");
});

export default router;