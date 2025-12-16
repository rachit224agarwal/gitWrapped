// server/controllers/repoController.js - UPDATED VERSION
import { fetchRepos } from "../utils/githubAPI.js";

export const getRepos = async (req, res) => {
  try {
    const username = req.params.username;
    console.log(`🎯 getRepos called for user: ${username}`);
    
    const repos = await fetchRepos(username);

    return res.json({
      success: true,
      username,
      repos,
    });
  } catch (error) {
    console.error(`❌ Error in getRepos:`, error.message);
    return res.status(500).json({
      success: false,
      message: "Error fetching repos",
      error: error.message,
    });
  }
};