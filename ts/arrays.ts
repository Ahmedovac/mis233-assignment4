// Ahmet Akif Öcal, 2025502180
// The same four array forms as js/arrays.mjs, now typed in strict TypeScript. Run with `npx tsx ts/arrays.ts`.

// Form 1: take values out of an array by position; function return type is a tuple.
function getMatchScore(fixture: string): [number, number] {
  // Returns [homeGoals, awayGoals] for Galatasaray vs Tottenham
  return [3, 2]
}
const [homeGoals, awayGoals] = getMatchScore('GS-TOT')
console.log('form 1:', homeGoals, awayGoals)

// Form 2: skip an item and collect the rest, [, second, ...others]
// Squad depth tuple with known minimum length to satisfy strict indexing
const goalkeepers: [string, string, ...string[]] = [
  'Muslera',
  'Günay Güvenç',
  'Jankat Yılmaz',
  'Batuhan Şen'
]
const [, backupKeeper, ...youthReserves] = goalkeepers
console.log('form 2:', backupKeeper, youthReserves)

// Form 3: swap two variables without a temporary, [a, b] = [b, a]
let leftWinger = 'Barış Alper Yılmaz'
let rightWinger = 'Roland Sallai'
;[leftWinger, rightWinger] = [rightWinger, leftWinger]
console.log('form 3:', leftWinger, rightWinger)

// Form 4: default values, const [a = 1, b = 2] = []
// With noUncheckedIndexedAccess, default values ensure variables are typed 'number', not 'number | undefined'
const penaltyShootout: number[] = [5]
const [homePenalties = 0, awayPenalties = 0] = penaltyShootout
console.log('form 4:', homePenalties, awayPenalties)
