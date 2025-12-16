// server/routes/wrappedRoutes.js - UPDATED VERSION
import express from "express";
import { getContributions } from "../controllers/contributionController.js";
import { getRepos } from "../controllers/repoController.js";

const router = express.Router();

console.log("🔥 ROUTES FILE LOADED");

router.get("/test", (req, res) => {
  console.log("🔥 ROUTE HIT");
  res.json({ ok: true });
});

router.get("/contributions/:username", getContributions);

router.get("/repos/:username", getRepos);

export default router;