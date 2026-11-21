// Ahmet Akif Öcal, 2025502180
// The same six object forms as js/objects.mjs, now typed in strict TypeScript. Run with `npx tsx ts/objects.ts`.

type ScoutedPlayer = {
  id: string
  name: string
  position: 'Striker' | 'Midfielder' | 'Defender' | 'Goalkeeper'
  club: string
  marketValueEUR: number
}

// Form 5: properties by name
const scoutedPlayer: ScoutedPlayer = {
  id: 'p09',
  name: 'Mauro Icardi',
  position: 'Striker',
  club: 'Galatasaray',
  marketValueEUR: 15000000
}
const { name, position } = scoutedPlayer
console.log('form 5:', name, position)

// Form 6: rename while you take it, { marketValueEUR: valuation }
const { marketValueEUR: valuation }: ScoutedPlayer = scoutedPlayer
console.log('form 6:', valuation)

// Form 7: default values, { scoutRating = 7.5 }
type ScoutReport = {
  scout: string
  player: string
  matchesWatched: number
  scoutRating?: number
}
const scoutReport: ScoutReport = {
  scout: 'Chief Scout',
  player: 'Gabriel Sara',
  matchesWatched: 8
}
const { scoutRating = 7.5 } = scoutReport
console.log('form 7:', scoutRating)

// Form 8: rest, { id, ...contractDetails }
type PlayerContract = {
  id: string
  weeklyWageEUR: number
  bonusPerGoalEUR: number
  expiryYear: number
}
const playerContract: PlayerContract = {
  id: 'p09',
  weeklyWageEUR: 120000,
  bonusPerGoalEUR: 15000,
  expiryYear: 2026
}
const { id, ...contractDetails } = playerContract
console.log('form 8:', id, contractDetails)

// Form 9: nested patterns, { attributes: { pace }, positions: [primaryRole] }
type PlayerProfile = {
  athlete: string
  attributes: { pace: number; finishing: number; heading: number }
  positions: [string, ...string[]]
}
const playerProfile: PlayerProfile = {
  athlete: 'Victor Osimhen',
  attributes: { pace: 91, finishing: 89, heading: 90 },
  positions: ['Center Forward', 'Target Man']
}
const {
  attributes: { pace },
  positions: [primaryRole]
} = playerProfile
console.log('form 9:', pace, primaryRole)

// Form 10: computed key, { [key]: value }
type PerformanceMetrics = {
  tacklesWon: number
  aerialDuelSuccessRate: string
  progressiveCarries: number
}
const targetMetric = 'aerialDuelSuccessRate' as const
const performanceStats: PerformanceMetrics = {
  tacklesWon: 34,
  aerialDuelSuccessRate: '78.4%',
  progressiveCarries: 52
}
const { [targetMetric]: metricValue } = performanceStats
console.log('form 10:', metricValue)
