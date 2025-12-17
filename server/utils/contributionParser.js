export function parseContributions(calendar) {
  const total = calendar.totalContributions;

  let maxStreak = 0;
  let currentStreak = 0;
  let previousDate = null;

  const monthCount = {};
  const weekdayCount = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

  const allDays = calendar.weeks.flatMap((week) => week.contributionDays);

  let activeDays = 0;
  let longestBreak = 0;
  let currentBreak = 0;

  for (const day of allDays) {
    const date = new Date(day.date);
    const count = day.contributionCount;

    // Month count
    const monthName = date.toLocaleString("default", { month: "long" });
    monthCount[monthName] = (monthCount[monthName] || 0) + count;

    // Weekday count
    const weekday = date.toLocaleString("default", { weekday: "short" });
    weekdayCount[weekday] += count;

    // Active days count
    if (count > 0) {
      activeDays++;
    }

    // Longest Break
    if (count === 0) {
      currentBreak++;
      if (currentBreak > longestBreak) longestBreak = currentBreak;
    } else {
      currentBreak = 0;
    }

    // Streak logic
    if (count > 0) {
      if (
        previousDate &&
        (date - previousDate) / (1000 * 60 * 60 * 24) === 1
      ) {
        currentStreak++;
      } else {
        currentStreak = 1;
      }
      if (currentStreak > maxStreak) {
        maxStreak = currentStreak;
      }
    }

    previousDate = date;
  }

  // Best & Worst months
  let bestMonth = "None";
  let worstMonth = "None";
  let bestCount = -1;
  let worstCount = Infinity;

  for (const month in monthCount) {
    const count = monthCount[month];
    if (count > bestCount) {
      bestCount = count;
      bestMonth = month;
    }
    if (count < worstCount) {
      worstCount = count;
      worstMonth = month;
    }
  }

  // Top weekday
  const topWeekday = Object.entries(weekdayCount).sort(
    (a, b) => b[1] - a[1]
  )[0][0];

  // Contribution Velocity
  const velocity = activeDays === 0 ? 0 : (total / activeDays).toFixed(1);

  // Heat score (my own formula)
  const heatScore = Math.round(
    total * 0.6 + maxStreak * 5 + activeDays * 1.2
  );

  return {
    total,
    maxStreak,
    activeDays,
    longestBreak,
    bestMonth,
    worstMonth,
    topWeekday,
    velocity,
    heatScore,
    weekdayCount,
    monthCount,
  };
}
