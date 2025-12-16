// server/controllers/contributionController.js - UPDATED VERSION
import { fetchContributions } from "../utils/githubAPI.js";

export const getContributions = async (req, res) => {
  try {
    const username = req.params.username;
    console.log(`🎯 getContributions called for user: ${username}`);
    
    const calendar = await fetchContributions(username);

    return res.json({
      success: true,
      username,
      calendar,
    });
  } catch (error) {
    console.error(`❌ Error in getContributions:`, error.message);
    return res.status(500).json({
      success: false,
      message: "Error fetching contribution data",
      error: error.message,
    });
  }
};