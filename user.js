import express from "express";
import { connectDeriv } from "../services/deriv.js";

const router = express.Router();

router.get("/", async (req, res) => {

  if (!req.session.user) {
    return res.status(401).json({ logged: false });
  }

  try {
    const { data } = await connectDeriv(req.session.user.access_token);

    res.json({
      logged: true,
      user: data.authorize
    });

  } catch (err) {
    res.status(500).json({ error: "Deriv connection failed" });
  }
});

export default router;