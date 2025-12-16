// server/utils/githubAPI.js - FIXED VERSION
import axios from "axios";
import { contributionQuery } from "./graphqlQuery.js";

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const GITHUB_REST_URL = "https://api.github.com";

export const fetchContributions = async (username) => {
  try {
    console.log("📡 Fetching contributions for:", username);
    const token = process.env.GITHUB_TOKEN;
    console.log("🔐 Token available:", !!token);
    console.log("🔐 Token length:", token?.length);
    console.log("🔐 Token starts with:", token?.substring(0, 10) + "...");

    const response = await axios.post(
      GITHUB_GRAPHQL_URL,
      {
        query: contributionQuery,
        variables: { username },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ GraphQL Response Status:", response.status);

    // Check for GraphQL errors
    if (response.data.errors) {
      console.log("❌ GraphQL Errors:", JSON.stringify(response.data.errors, null, 2));
      throw new Error(JSON.stringify(response.data.errors));
    }

    return response.data.data.user.contributionsCollection.contributionCalendar;

  } catch (error) {
    console.log("🔥 GRAPHQL ERROR STATUS:", error.response?.status);
    console.log("🔥 GRAPHQL ERROR HEADERS:", error.response?.headers);
    console.log("🔥 GRAPHQL ERROR DATA:", JSON.stringify(error.response?.data, null, 2));
    console.log("🔥 GRAPHQL ERROR MESSAGE:", error.message);
    throw error;
  }
};

export const fetchRepos = async (username) => {
  try {
    console.log("📡 Fetching repos for:", username);
    const token = process.env.GITHUB_TOKEN;
    console.log("🔐 Token available:", !!token);

    const response = await axios.get(
      `${GITHUB_REST_URL}/users/${username}/repos?per_page=200&sort=updated&direction=desc`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ REST API Response Status:", response.status);
    return response.data;

  } catch (error) {
    console.log("🔥 REST API ERROR STATUS:", error.response?.status);
    console.log("🔥 REST API ERROR DATA:", JSON.stringify(error.response?.data, null, 2));
    console.log("🔥 REST API ERROR MESSAGE:", error.message);
    throw error;
  }
};