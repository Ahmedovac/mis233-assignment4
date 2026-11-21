// Ahmet Akif Öcal, 2025502180
// What only TypeScript adds (topics T1 to T5). Run with `npx tsx ts/types.ts`.

// T1: `{ a: string }` inside a pattern is a RENAME, not a type.
// The confusion: writing `{ name: string }` creates a variable named `string`.
// The correct way: place the type annotation outside/after the pattern.
type Player = { name: string; squadNumber: number }
const player: Player = { name: 'Mauro Icardi', squadNumber: 9 }
const { name: playerName }: { name: string } = player
console.log('T1:', playerName)

// T2: Tuple return type and what `as const` does to an array.
// Without `as const`, [4, 2, 3, 1] is inferred as number[].
// With `as const`, it becomes readonly [4, 2, 3, 1] with literal types for each position.
function getTacticalFormation(): readonly [number, number, number, number] {
  return [4, 2, 3, 1] as const
}
const [defenders, defensiveMids, attackingMids, strikers] = getTacticalFormation()
console.log('T2:', defenders, defensiveMids, attackingMids, strikers)

// T3: noUncheckedIndexedAccess: what const [first] = items has as its type, and dealing with undefined.
// In strict mode with noUncheckedIndexedAccess, destructuring a standard array gives `T | undefined`.
const substituteBench: string[] = ['Michy Batshuayi', 'Hakim Ziyech']
const [sub1, sub2, sub3] = substituteBench
// sub1 and sub3 have type `string | undefined`. We handle `undefined` safely via nullish coalescing:
const confirmedSub1: string = sub1 ?? 'No substitute'
const confirmedSub3: string = sub3 ?? 'Bench slot empty'
console.log('T3:', confirmedSub1, '| slot 3:', confirmedSub3)

// T4: Defaults and optional fields: how the type changes when a field is optional and has a default.
type ScoutEvaluation = {
  player: string
  tacticalIQ?: number // optional field: number | undefined
}
const evaluation: ScoutEvaluation = { player: 'Victor Osimhen' }
// Destructuring without default yields `number | undefined`.
// Providing default value `= 7.0` narrows the variable `rating` strictly to `number`.
const { tacticalIQ: rating = 7.0 } = evaluation
const formattedRating: string = rating.toFixed(1)
console.log('T4:', evaluation.player, 'tactical IQ:', formattedRating)

// T5: Exactly one compile error caused by destructuring, with message and fix.
type StrikerProfile = { name: string; goals: number }
const profile: StrikerProfile = { name: 'Mauro Icardi', goals: 25 }
// In TypeScript, destructuring a property that does not exist on the type is a compile error.
// Error message: Property 'assists' does not exist on type 'StrikerProfile'. (TS2339)
// @ts-expect-error Property 'assists' does not exist on type 'StrikerProfile'.
const { assists } = profile
console.log('T5 (handled compile error):', assists)
