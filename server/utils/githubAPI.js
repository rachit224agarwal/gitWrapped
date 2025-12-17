import axios from "axios";
import { contributionQuery } from "./graphqlQuery.js";

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const GITHUB_REST_URL = "https://api.github.com";

export const fetchContributions = async (username) => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured");
  }

  // Sanitize username
  const cleanUsername = username.trim();
  console.log("📡 Fetching contributions for:", cleanUsername);

  try {
    const response = await axios.post(
      GITHUB_GRAPHQL_URL,
      {
        query: contributionQuery,
        variables: { username: cleanUsername },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Check for GraphQL errors
    if (response.data.errors) {
      console.log("❌ GraphQL Errors:", JSON.stringify(response.data.errors, null, 2));
      throw new Error(response.data.errors[0]?.message || "GraphQL error");
    }

    // Check if user exists
    if (!response.data.data.user) {
      throw new Error(`User '${cleanUsername}' not found on GitHub`);
    }

    return response.data.data.user.contributionsCollection.contributionCalendar;

  } catch (error) {
    console.log("🔥 GRAPHQL ERROR:", error.response?.data || error.message);
    throw error;
  }
};

export const fetchRepos = async (username) => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured");
  }

  // Sanitize username
  const cleanUsername = username.trim();
  console.log("📡 Fetching repos for:", cleanUsername);

  try {
    const response = await axios.get(
      `${GITHUB_REST_URL}/users/${cleanUsername}/repos?per_page=200&sort=updated&direction=desc`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;

  } catch (error) {
    console.log("🔥 REST API ERROR:", error.response?.data || error.message);
    throw error;
  }
};