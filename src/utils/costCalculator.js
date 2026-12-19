export function calculateMonthlyCost(hourlyRate, instances, uptimeHours = 720) {
  // Intentional bug: agar instances string ho ("2") ya negative ho to edge case break hoga
  if (!hourlyRate || !instances) return 0;
  return hourlyRate * instances * uptimeHours;
}

export function getCostTier(monthlyTotal) {
  if (monthlyTotal < 100) return "Low";
  if (monthlyTotal < 500) return "Medium";
  return "High";
}