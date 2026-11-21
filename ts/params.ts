// Ahmet Akif Öcal, 2025502180
// Forms 11 and 12 in TypeScript, and typing rules for parameters and loops. Run with `npx tsx ts/params.ts`.

type ScoutingAssignmentOptions = {
  targetClub?: string
  scout?: string
  priority?: 'low' | 'medium' | 'high'
}

// Form 11: parameter destructuring with defaults and object type
function createScoutingAssignment({
  targetClub = 'Ajax Amsterdam',
  scout = 'Ahmet Akif Öcal',
  priority = 'high'
}: ScoutingAssignmentOptions = {}) {
  return { targetClub, scout, priority }
}
console.log(
  'form 11:',
  createScoutingAssignment({ targetClub: 'Sporting CP' })
)

// Form 11b: array parameter destructuring
type ScorelineTuple = [scored?: number, conceded?: number]
function calculateGoalDifference([scored = 0, conceded = 0]: ScorelineTuple = []): number {
  return scored - conceded
}
console.log('form 11b:', calculateGoalDifference([4, 1]))

// Form 12: loops over entries, for (const [key, value] of Object.entries(obj)) and Map
const squadNumbers: Record<string, number> = {
  Muslera: 1,
  Osimhen: 45,
  Icardi: 9,
  Sara: 8
}
const entriesList: string[] = []
for (const [player, squadNo] of Object.entries(squadNumbers)) {
  entriesList.push(`${player}: #${squadNo}`)
}
console.log('form 12 entries:', entriesList.join(', '))

const tacticalBoard = new Map<string, string>([
  ['GK', 'Muslera'],
  ['CB', 'Davinson Sánchez'],
  ['CAM', 'Dries Mertens'],
  ['ST', 'Victor Osimhen']
])
const mapList: string[] = []
for (const [tacticalRole, starter] of tacticalBoard) {
  mapList.push(`${tacticalRole}->${starter}`)
}
console.log('form 12 map:', mapList.join(', '))
