// Ahmet Akif Öcal, 2025502180
// Array destructuring (forms 1 to 4). Plain JavaScript: run with `node js/arrays.mjs`.

// Form 1: take values out of an array by position (match scoreline tuple)
function getMatchScore(fixture) {
  // Returns [homeGoals, awayGoals] for Galatasaray vs Tottenham
  return [3, 2]
}
const [homeGoals, awayGoals] = getMatchScore('GS-TOT')
console.log('form 1:', homeGoals, awayGoals)

// Form 2: skip an item and collect the rest, [, second, ...others]
// Goalkeeper squad depth chart: [starter, backup, ...youthReserves]
const goalkeepers = ['Muslera', 'Günay Güvenç', 'Jankat Yılmaz', 'Batuhan Şen']
const [, backupKeeper, ...youthReserves] = goalkeepers
console.log('form 2:', backupKeeper, youthReserves)

// Form 3: swap two variables without a temporary, [a, b] = [b, a]
// Tactical role swap between wingers during the match
let leftWinger = 'Barış Alper Yılmaz'
let rightWinger = 'Roland Sallai'
;[leftWinger, rightWinger] = [rightWinger, leftWinger]
console.log('form 3:', leftWinger, rightWinger)

// Form 4: default values, const [a = 1, b = 2] = []
// Penalty shootout tiebreaker scores (empty if match decided in regular time)
const penaltyShootout = [5] // only home penalty recorded, away missing
const [homePenalties = 0, awayPenalties = 0] = penaltyShootout
console.log('form 4:', homePenalties, awayPenalties)
