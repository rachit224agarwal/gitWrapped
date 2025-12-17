export function getInsights(stats) {
  const insights = [];

  const {
    total,
    maxStreak,
    activeDays,
    longestBreak,
    bestMonth,
    worstMonth,
    topWeekday,
    velocity,
    heatScore
  } = stats;

  // 🔥 High-level, fun insights
  insights.push(`🔥 You wrote code on ${activeDays} different days this year!`);
  insights.push(`💣 Your longest break was ${longestBreak} days.`);
  insights.push(`📅 Your best month was ${bestMonth}.`);
  insights.push(`🥶 Your quietest month was ${worstMonth}.`);
  insights.push(`📌 You code most often on ${topWeekday}.`);
  insights.push(`⚡ Your coding velocity is ${velocity} contributions/day.`);

  // Personality Types
  if (maxStreak >= 12) {
    insights.push("👑 **Streak Sultan** — Unmatched discipline.");
  }

  if (velocity >= 4) {
    insights.push("⚡ **Productivity Machine** — You just keep shipping!");
  }

  if (longestBreak >= 20) {
    insights.push("😴 **Hibernate Mode** — Long breaks but strong comebacks.");
  }

  if (total > 300) {
    insights.push("🚀 **Open Source Warlock** — You went crazy this year.");
  }

  if (stats.weekdayCount.Sat + stats.weekdayCount.Sun > total / 2) {
    insights.push("🎉 **Weekend Coder** — Saturday is your hackathon.");
  }

  if (activeDays < 30) {
    insights.push("🥱 **Chill Developer** — No rush, no pressure.");
  }

  if (heatScore > 600) {
    insights.push("🔥 **Heatmap Monster** — Your GitHub is on fire.");
  }

  return insights;
}
