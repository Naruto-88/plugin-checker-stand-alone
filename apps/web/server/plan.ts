export type PlanKey = 'trial' | 'free' | 'starter' | 'pro' | 'enterprise'

export function planDefaults(plan: PlanKey) {
  switch (plan) {
    case 'trial':
      // Keep trial modest but distinct from free
      return { maxSites: 3, checksPerDay: 5, retentionDays: 14, seatsMax: 2 }
    case 'free':
      // Requested: 3 sites, 2 checks/day, 1 seat
      return { maxSites: 3, checksPerDay: 2, retentionDays: 14, seatsMax: 1 }
    case 'starter':
      // Requested: 10 checks/day, 2 seats (keep 10 sites)
      return { maxSites: 10, checksPerDay: 10, retentionDays: 90, seatsMax: 2 }
    case 'pro':
      // Requested: 30 checks/day (keep existing seats and sites)
      return { maxSites: 50, checksPerDay: 30, retentionDays: 180, seatsMax: 15 }
    case 'enterprise':
      // Requested: unlimited checks/day (approximate with a very large number)
      return { maxSites: -1, checksPerDay: 1000000000, retentionDays: 365, seatsMax: 100 }
    default:
      return { maxSites: 10, checksPerDay: 200, retentionDays: 90, seatsMax: 5 }
  }
}

export function applyPlanDefaults(plan: PlanKey) {
  return planDefaults(plan)
}
