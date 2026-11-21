// Ahmet Akif Öcal, 2025502180
// Destructuring in parameters and loops (forms 11 and 12). Run with `node js/params.mjs`.

// Form 11: an options object in the parameter list, with defaults
function createScoutingAssignment({
  targetClub = 'Ajax Amsterdam',
  scout = 'Ahmet Akif Öcal',
  priority = 'high'
} = {}) {
  return { targetClub, scout, priority }
}
console.log(
  'form 11:',
  createScoutingAssignment({ targetClub: 'Sporting CP' })
)

// Form 11b: the same idea with an array parameter, ([x, y]) => ...
// Calculates goal difference from a [scored, conceded] tuple
function calculateGoalDifference([scored = 0, conceded = 0] = []) {
  return scored - conceded
}
console.log('form 11b:', calculateGoalDifference([4, 1]))

// Form 12: loops over entries, for (const [key, value] of Object.entries(obj)) and a Map
const squadNumbers = {
  Muslera: 1,
  Osimhen: 45,
  Icardi: 9,
  Sara: 8
}
const entriesList = []
for (const [player, squadNo] of Object.entries(squadNumbers)) {
  entriesList.push(`${player}: #${squadNo}`)
}
console.log('form 12 entries:', entriesList.join(', '))

const tacticalBoard = new Map([
  ['GK', 'Muslera'],
  ['CB', 'Davinson Sánchez'],
  ['CAM', 'Dries Mertens'],
  ['ST', 'Victor Osimhen']
])
const mapList = []
for (const [tacticalRole, starter] of tacticalBoard) {
  mapList.push(`${tacticalRole}->${starter}`)
}
console.log('form 12 map:', mapList.join(', '))
