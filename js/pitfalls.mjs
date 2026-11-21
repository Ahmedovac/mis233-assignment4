// Ahmet Akif Öcal, 2025502180
// Things that surprise people. Run with `node js/pitfalls.mjs`.

// Pitfall 1: destructuring undefined or null throws a TypeError.
try {
  const { scoutRating } = undefined
  console.log(scoutRating)
} catch (error) {
  console.log('pitfall 1:', error.constructor.name) // pitfall 1: TypeError
}

// Pitfall 2: a default only applies to undefined, not to null
// In football scouting, yellowCards: null means 'data recorded as null/unknown',
// which does NOT trigger the fallback default of 0.
const matchCardRecord = { yellowCards: null }
const { yellowCards = 0 } = matchCardRecord
console.log('pitfall 2:', yellowCards) // pitfall 2: null (NOT 0!)

// Pitfall 3: assigning without const/let needs parentheses, ({ a } = obj)
// In JavaScript, a statement starting with '{' is parsed as a block, not an object literal.
let tacticalRole = 'Bench'
const playerAssignment = { tacticalRole: 'Starter' }
try {
  // eval is used here to safely demonstrate that `{ tacticalRole } = playerAssignment` throws SyntaxError at parse time
  eval('{ tacticalRole } = playerAssignment')
} catch (error) {
  // Correct syntax: wrap in parentheses ({ tacticalRole } = playerAssignment)
  ;({ tacticalRole } = playerAssignment)
  console.log('pitfall 3:', error.constructor.name, '-> fixed:', tacticalRole)
}

// Pitfall 4: it copies references, not deep copies (nested objects are shared)
const originalPlayer = {
  name: 'Barış Alper Yılmaz',
  attributes: { pace: 93, stamina: 90 }
}
const { ...playerClone } = originalPlayer
playerClone.attributes.pace = 99 // mutates shared nested object reference!
console.log('pitfall 4: original pace mutated:', originalPlayer.attributes.pace)

// Pitfall 5: in objects the order does not matter, in arrays it does
const playerTuple = ['Victor Osimhen', 'Striker']
const [posWrong, nameWrong] = playerTuple // swapped order corrupts meaning
const playerObj = { playerName: 'Victor Osimhen', playerRole: 'Striker' }
const { playerRole: r, playerName: n } = playerObj // reversed key order still works correctly
console.log('pitfall 5 array (order dependent):', posWrong, 'instead of name | object (key-based):', n, r)
