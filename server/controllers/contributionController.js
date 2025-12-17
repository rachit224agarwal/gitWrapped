import { fetchContributions } from "../utils/githubAPI.js";
import { parseContributions } from "../utils/contributionParser.js";
import { getInsights } from "../utils/insights.js";

export const getContributions = async (req, res) => {
  try {
    const username = req.params.username;

    const calendar = await fetchContributions(username);

    const stats = parseContributions(calendar);

    const insights = getInsights(stats);

    res.json({ success: true, username, stats, insights });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching contributions",
      error: err.message,
    });
  }
};
