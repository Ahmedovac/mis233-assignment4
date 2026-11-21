// Ahmet Akif Öcal, 2025502180
// Object destructuring (forms 5 to 10). Run with `node js/objects.mjs`.

// Form 5: take properties out of an object by name
const scoutedPlayer = {
  id: 'p09',
  name: 'Mauro Icardi',
  position: 'Striker',
  club: 'Galatasaray',
  marketValueEUR: 15000000
}
const { name, position } = scoutedPlayer
console.log('form 5:', name, position)

// Form 6: rename while you take it, { marketValueEUR: valuation }
const { marketValueEUR: valuation } = scoutedPlayer
console.log('form 6:', valuation)

// Form 7: default values, { scoutRating = 7.5 }
const scoutReport = {
  scout: 'Chief Scout',
  player: 'Gabriel Sara',
  matchesWatched: 8
}
const { scoutRating = 7.5 } = scoutReport
console.log('form 7:', scoutRating)

// Form 8: rest, { id, ...contractDetails }
const playerContract = {
  id: 'p09',
  weeklyWageEUR: 120000,
  bonusPerGoalEUR: 15000,
  expiryYear: 2026
}
const { id, ...contractDetails } = playerContract
console.log('form 8:', id, contractDetails)

// Form 9: nested patterns, { attributes: { pace }, positions: [primaryRole] }
const playerProfile = {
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
const targetMetric = 'aerialDuelSuccessRate'
const performanceStats = {
  tacklesWon: 34,
  aerialDuelSuccessRate: '78.4%',
  progressiveCarries: 52
}
const { [targetMetric]: metricValue } = performanceStats
console.log('form 10:', metricValue)
