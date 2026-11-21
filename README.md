# Destructuring Field Guide

Name: Ahmet Akif Öcal  
Student number: 2025502180  
Course: MIS 233 Web Based Application Programming (Fall 2026)  
Bonuses claimed: **Bonus 1: LaTeX**, **Bonus 2: Depth**, **Bonus 3: Real code**, **Bonus 4: Git repository**

---

## Run

```bash
npm install
npm run all      # runs the JavaScript and TypeScript examples
npm run check    # type-checks everything in strict mode
```

This project runs in strict TypeScript (`strict: true` and `noUncheckedIndexedAccess: true`) on Node.js. It contains zero `any` types and zero `@ts-ignore` comments. The only compiler directive permitted is a single `// @ts-expect-error` in topic T5 to document an intentional type-level destructuring compile error.

---

## Field Guide: The Twelve Forms

Destructuring unpacks values from arrays or properties from objects into distinct variables using a pattern that mirrors the literal construction of the data. All examples below follow a cohesive domain theme: **European Football Squad & Scouting Analytics (FM 24 Scouting Database: Galatasaray & Champions League Fixtures)**.

### Form 1: Array destructuring by position, `const [x, y] = f()`

**Syntax:** `const [homeGoals, awayGoals] = getMatchScore('GS-TOT')`

**Example** (from `js/arrays.mjs` and `ts/arrays.ts`):

```js
function getMatchScore(fixture) {
  // Returns [homeGoals, awayGoals] for Galatasaray vs Tottenham
  return [3, 2]
}
const [homeGoals, awayGoals] = getMatchScore('GS-TOT')
console.log('form 1:', homeGoals, awayGoals)
```

**Output:** `form 1: 3 2`

**Use it when:** A function returns a fixed sequence of ordered values, such as coordinates, mathematical pairs, scorelines, or React hook return tuples (e.g. `const [state, dispatch] = useReducer(...)`).

**Watch out:** Array destructuring is strictly positional. Variable names on the left do not map to names inside the source; the 0th variable receives the 0th element. If the source array contains fewer items than variables in the pattern, missing variables evaluate to `undefined`.

*Rest vs. Spread note:* In `const [first, ...rest] = list`, the `...` is a **rest pattern** that collects remaining items into a new array. In contrast, `const copy = [...list]` uses `...` as a **spread expression** to unpack elements into an array literal. They use the same syntax for opposite tasks.

---

### Form 2: Skip an item and collect the rest, `const [, second, ...others] = list`

**Syntax:** `const [, backupKeeper, ...youthReserves] = goalkeepers`

**Example** (from `js/arrays.mjs` and `ts/arrays.ts`):

```js
const goalkeepers = ['Muslera', 'Günay Güvenç', 'Jankat Yılmaz', 'Batuhan Şen']
const [, backupKeeper, ...youthReserves] = goalkeepers
console.log('form 2:', backupKeeper, youthReserves)
```

**Output:** `form 2: Günay Güvenç [ 'Jankat Yılmaz', 'Batuhan Şen' ]`

**Use it when:** You want to bypass leading or intermediate elements without allocating unnecessary variable bindings, while gathering all remaining elements into a single array slice.

**Watch out:** Leading commas can be difficult to count visually in long patterns (e.g., `[,,, fourth]`). The rest identifier `...others` must always appear as the trailing element of the array destructuring pattern; placing any comma or identifier after rest triggers a `SyntaxError: Rest element must be last element`.

---

### Form 3: Swap two variables without a temporary, `[a, b] = [b, a]`

**Syntax:** `;[leftWinger, rightWinger] = [rightWinger, leftWinger]`

**Example** (from `js/arrays.mjs` and `ts/arrays.ts`):

```js
let leftWinger = 'Barış Alper Yılmaz'
let rightWinger = 'Roland Sallai'
;[leftWinger, rightWinger] = [rightWinger, leftWinger]
console.log('form 3:', leftWinger, rightWinger)
```

**Output:** `form 3: Roland Sallai Barış Alper Yılmaz`

**Use it when:** Swapping variable contents in algorithms (sorting, matrix rotations, in-game tactical position swaps) without allocating a temporary variable `temp`.

**Watch out:** In JavaScript without semicolons, a leading `[` on a new line is parsed by the engine as property access on the previous line (`expression[...]`), leading to runtime `TypeError` or silent logic bugs. Always prefix standalone array destructuring assignments with a defensive semicolon (`;[`).

---

### Form 4: Default values in array destructuring, `const [a = 1, b = 2] = []`

**Syntax:** `const [homePenalties = 0, awayPenalties = 0] = penaltyShootout`

**Example** (from `js/arrays.mjs` and `ts/arrays.ts`):

```js
const penaltyShootout = [5] // only home penalty recorded, away missing
const [homePenalties = 0, awayPenalties = 0] = penaltyShootout
console.log('form 4:', homePenalties, awayPenalties)
```

**Output:** `form 4: 5 0`

**Use it when:** The source array may be sparse, dynamically truncated, or empty, and safe numeric or string defaults are required to prevent `undefined` propagation.

**Watch out:** Defaults only trigger when an element in the source is strictly `undefined`. If the array contains `null`, `0`, or `""`, the default is ignored because those are defined JavaScript primitives.

---

### Form 5: Object properties by name, `let { a, b } = t`

**Syntax:** `const { name, position } = scoutedPlayer`

**Example** (from `js/objects.mjs` and `ts/objects.ts`):

```js
const scoutedPlayer = {
  id: 'p09',
  name: 'Mauro Icardi',
  position: 'Striker',
  club: 'Galatasaray',
  marketValueEUR: 15000000
}
const { name, position } = scoutedPlayer
console.log('form 5:', name, position)
```

**Output:** `form 5: Mauro Icardi Striker`

**Use it when:** Extracting multiple known fields from an API response, database entity, or configuration object without repetitive dot-notation (`player.name`, `player.position`).

**Watch out:** The variable identifiers must match existing property keys on the target object. Unlike arrays, order is irrelevant; `{ position, name }` behaves identically to `{ name, position }`.

---

### Form 6: Rename while you take it, `const { a: alpha } = t`

**Syntax:** `const { marketValueEUR: valuation } = scoutedPlayer`

**Example** (from `js/objects.mjs` and `ts/objects.ts`):

```js
const { marketValueEUR: valuation } = scoutedPlayer
console.log('form 6:', valuation)
```

**Output:** `form 6: 15000000`

**Use it when:** The incoming property key clashes with a local variable in scope, or the key is overly verbose, ambiguous, or violates local naming conventions.

**Watch out:** The left side of the colon is the property key to read (`marketValueEUR`), and the right side is the new variable name (`valuation`). The original key `marketValueEUR` is **never declared** as a variable. In TypeScript, beginners frequently mistake `{ key: type }` for a type annotation when it is actually a rename!

---

### Form 7: Default values in object destructuring, `const { a = 1 } = t`

**Syntax:** `const { scoutRating = 7.5 } = scoutReport`

**Example** (from `js/objects.mjs` and `ts/objects.ts`):

```js
const scoutReport = {
  scout: 'Chief Scout',
  player: 'Gabriel Sara',
  matchesWatched: 8
}
const { scoutRating = 7.5 } = scoutReport
console.log('form 7:', scoutRating)
```

**Output:** `form 7: 7.5`

**Use it when:** Reading optional fields from an object that might be omitted or returned as `undefined`.

**Watch out:** Just like in arrays, the default is evaluated and assigned if and only if the property evaluates to `undefined`. If the property exists with value `null` (e.g. `{ scoutRating: null }`), the variable receives `null`, bypassing the fallback.

---

### Form 8: Rest in an object, `const { a, ...others } = t`

**Syntax:** `const { id, ...contractDetails } = playerContract`

**Example** (from `js/objects.mjs` and `ts/objects.ts`):

```js
const playerContract = {
  id: 'p09',
  weeklyWageEUR: 120000,
  bonusPerGoalEUR: 15000,
  expiryYear: 2026
}
const { id, ...contractDetails } = playerContract
console.log('form 8:', id, contractDetails)
```

**Output:** `form 8: p09 { weeklyWageEUR: 120000, bonusPerGoalEUR: 15000, expiryYear: 2026 }`

**Use it when:** Stripping primary identifiers, sensitive fields, or specific props (such as stripping `className` or `children` in React) and forwarding all remaining fields.

**Watch out:** Object rest constructs a shallow copy of leftover own enumerable properties. If `playerContract` contains nested objects or arrays, `contractDetails` holds references to those identical nested structures on the heap.

---

### Form 9: Nested patterns, `const { p: { x }, list: [first] } = t`

**Syntax:** `const { attributes: { pace }, positions: [primaryRole] } = playerProfile`

**Example** (from `js/objects.mjs` and `ts/objects.ts`):

```js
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
```

**Output:** `form 9: 91 Center Forward`

**Use it when:** Drilling into deeply structured responses (GraphQL payloads, complex JSON models) to bind nested leaf properties directly.

**Watch out:** Intermediate keys (`attributes`, `positions`) are structural matching patterns and are **not bound as variables**. Furthermore, if any intermediate object is `null` or `undefined` (e.g. `attributes: undefined`), the runtime throws an uncatchable `TypeError: Cannot destructure property 'pace' of undefined`.

---

### Form 10: Computed key, `const { [key]: value } = t`

**Syntax:** `const { [targetMetric]: metricValue } = performanceStats`

**Example** (from `js/objects.mjs` and `ts/objects.ts`):

```js
const targetMetric = 'aerialDuelSuccessRate'
const performanceStats = {
  tacklesWon: 34,
  aerialDuelSuccessRate: '78.4%',
  progressiveCarries: 52
}
const { [targetMetric]: metricValue } = performanceStats
console.log('form 10:', metricValue)
```

**Output:** `form 10: 78.4%`

**Use it when:** The property name to extract is determined at runtime via a dynamic variable, calculated expression, or Symbol.

**Watch out:** Computed property destructuring requires an explicit alias colon `: variableName` because the compiler cannot deduce an identifier name from arbitrary runtime bracket expressions like `[targetMetric]`.

---

### Form 11: Destructuring in parameters with defaults, `function f({ a = 1, b } = {})`

**Syntax:** `function createScoutingAssignment({ targetClub = 'Ajax Amsterdam', scout = 'Ahmet Akif Öcal', priority = 'high' } = {})`

**Example** (from `js/params.mjs` and `ts/params.ts`):

```js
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

// Form 11b: Array parameter destructuring
function calculateGoalDifference([scored = 0, conceded = 0] = []) {
  return scored - conceded
}
console.log('form 11b:', calculateGoalDifference([4, 1]))
```

**Output:**
```
form 11: {
  targetClub: 'Sporting CP',
  scout: 'Ahmet Akif Öcal',
  priority: 'high'
}
form 11b: 3
```

**Use it when:** Designing functions that accept configuration options or tuple coordinates, allowing callers to supply named parameters in any order and omit optional settings.

**Watch out:** Always provide an outer default (`= {}` or `= []`). Without the outer default, calling `createScoutingAssignment()` with zero arguments attempts to destructure `undefined`, throwing `TypeError: Cannot destructure property 'targetClub' of 'undefined' as it is undefined`.

---

### Form 12: Patterns in loops, `for (const [k, v] of Object.entries(o))` and `Map`

**Syntax:** `for (const [player, squadNo] of Object.entries(squadNumbers))` and `for (const [tacticalRole, starter] of tacticalBoard)`

**Example** (from `js/params.mjs` and `ts/params.ts`):

```js
const squadNumbers = { Muslera: 1, Osimhen: 45, Icardi: 9, Sara: 8 }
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
```

**Output:**
```
form 12 entries: Muslera: #1, Osimhen: #45, Icardi: #9, Sara: #8
form 12 map: GK->Muslera, CB->Davinson Sánchez, CAM->Dries Mertens, ST->Victor Osimhen
```

**Use it when:** Processing associative key-value dictionaries, HTTP headers, query parameters, or `Map` data structures in a single readable loop statement.

**Watch out:** `Object.entries(o)` returns an array of string tuples `[string, any]`. Iterating over `Map` directly yields `[KeyType, ValueType]` natively. Never use `for (const [k, v] in o)`: `for...in` iterates only string property keys, so `[k, v]` would destructure the first two characters of the key string!

---

## Pitfalls

The starter lists five pitfalls where developers frequently make wrong assumptions about destructuring. Here is each pitfall with real output from `node js/pitfalls.mjs` and an explanation of the underlying runtime mechanics.

### Pitfall 1: Destructuring `undefined` or `null` throws `TypeError`

**Real Output:** `pitfall 1: TypeError`

```js
try {
  const { scoutRating } = undefined
  console.log(scoutRating)
} catch (error) {
  console.log('pitfall 1:', error.constructor.name) // TypeError
}
```

**Why it happens:** In the ECMAScript specification (ECMA-262 §13.3.3.5), evaluating an object destructuring assignment invokes the internal abstract operation `ToObject(value)`. While primitive numbers, booleans, and strings can be boxed into wrapper objects (`Number`, `Boolean`, `String`), calling `ToObject` on `undefined` or `null` immediately throws a runtime `TypeError`. Always guard with optional chaining or fallback to `{}` (`const { scoutRating } = data ?? {}`).

---

### Pitfall 2: Defaults only apply to `undefined`, NOT to `null`

**Real Output:** `pitfall 2: null`

```js
const matchCardRecord = { yellowCards: null }
const { yellowCards = 0 } = matchCardRecord
console.log('pitfall 2:', yellowCards) // null (NOT 0!)
```

**Why it happens:** The ECMAScript specification strictly checks `if (v === undefined)` before substituting the default expression. In JavaScript semantics, `null` represents the intentional absence of any object value, whereas `undefined` indicates that a variable has not been initialized or a property does not exist. Because `null !== undefined`, the default value is never evaluated, and `yellowCards` remains `null`.

---

### Pitfall 3: Re-assignment without `const`/`let` needs parentheses `({ a } = obj)`

**Real Output:** `pitfall 3: SyntaxError -> fixed: Starter`

```js
let tacticalRole = 'Bench'
const playerAssignment = { tacticalRole: 'Starter' }
try {
  eval('{ tacticalRole } = playerAssignment')
} catch (error) {
  ;({ tacticalRole } = playerAssignment)
  console.log('pitfall 3:', error.constructor.name, '-> fixed:', tacticalRole)
}
```

**Why it happens:** The JavaScript grammar rules dictate that an opening curly brace `{` at the beginning of a statement is interpreted as the start of a `BlockStatement` (like an `if` block or loop body). Inside a block statement, `tacticalRole } = ...` is invalid syntax, resulting in an immediate parse-time `SyntaxError`. Wrapping the entire assignment in parentheses `({ tacticalRole } = playerAssignment)` instructs the parser to treat the contents as an `ExpressionStatement`.

---

### Pitfall 4: Destructuring performs shallow copies (references are shared)

**Real Output:** `pitfall 4: original pace mutated: 99`

```js
const originalPlayer = {
  name: 'Barış Alper Yılmaz',
  attributes: { pace: 93, stamina: 90 }
}
const { ...playerClone } = originalPlayer
playerClone.attributes.pace = 99 // mutates shared nested object reference!
console.log('pitfall 4: original pace mutated:', originalPlayer.attributes.pace)
```

**Why it happens:** The object rest operator (`...playerClone`) performs a shallow copy of own enumerable properties, copying primitive values by value and non-primitives (objects, arrays, functions) by reference pointer. Mutating a property on the nested object `playerClone.attributes` mutates the exact same memory reference pointed to by `originalPlayer.attributes`. For true isolation, a deep clone via `structuredClone()` is required.

---

### Pitfall 5: Positional dependency in arrays vs. key-based lookups in objects

**Real Output:** `pitfall 5 array (order dependent): Victor Osimhen instead of name | object (key-based): Victor Osimhen Striker`

```js
const playerTuple = ['Victor Osimhen', 'Striker']
const [posWrong, nameWrong] = playerTuple // swapped order corrupts meaning
const playerObj = { playerName: 'Victor Osimhen', playerRole: 'Striker' }
const { playerRole: r, playerName: n } = playerObj // reversed key order still works correctly
console.log('pitfall 5 array (order dependent):', posWrong, 'instead of name | object (key-based):', n, r)
```

**Why it happens:** Array destructuring relies on the iterator protocol, binding identifiers sequentially to indices `0, 1, 2, ...`. Inverting variable names in an array pattern assigns the 0th element to the first identifier regardless of semantic meaning. Object destructuring, however, performs named property lookups (`playerObj['playerName']`), making it completely independent of key insertion or declaration order.

---

## TypeScript Topics (T1 to T5)

TypeScript adds a static typing layer to destructuring. These five topics illustrate the most common pitfalls and compiler behaviors.

### Topic T1: `{ a: string }` is a rename, not a type

**Real Output:** `T1: Mauro Icardi`

```ts
type Player = { name: string; squadNumber: number }
const player: Player = { name: 'Mauro Icardi', squadNumber: 9 }

// The confusion: writing { name: string } creates a variable called `string`!
// The correct way: place the type annotation outside/after the pattern:
const { name: playerName }: { name: string } = player
console.log('T1:', playerName)
```

**Explanation:** In JavaScript and TypeScript syntax, `{ propertyKey: identifierName }` is the syntax for renaming a destructured variable. When developers write `const { name: string } = player`, TypeScript parses `string` as a local variable identifier, creating a variable called `string` holding the value `'Mauro Icardi'`. The type annotation must always be placed after the complete destructuring pattern (`const { name }: { name: string } = player`).

---

### Topic T2: Tuple return types and `as const`

**Real Output:** `T2: 4 2 3 1`

```ts
function getTacticalFormation(): readonly [number, number, number, number] {
  return [4, 2, 3, 1] as const
}
const [defenders, defensiveMids, attackingMids, strikers] = getTacticalFormation()
console.log('T2:', defenders, defensiveMids, attackingMids, strikers)
```

**Explanation:** By default, TypeScript infers an array literal like `[4, 2, 3, 1]` as `number[]` (an array of arbitrary length containing numbers). Destructuring `number[]` cannot guarantee that an index exists. Adding `as const` asserts the value as an immutable tuple `readonly [4, 2, 3, 1]`. TypeScript now knows the exact length (4) and the exact literal type of each position, allowing safe, strictly typed positional destructuring.

---

### Topic T3: `noUncheckedIndexedAccess` and `undefined` handling

**Real Output:** `T3: Michy Batshuayi | slot 3: Bench slot empty`

```ts
const substituteBench: string[] = ['Michy Batshuayi', 'Hakim Ziyech']
const [sub1, sub2, sub3] = substituteBench

// In strict mode with noUncheckedIndexedAccess, sub1 and sub3 have type `string | undefined`.
const confirmedSub1: string = sub1 ?? 'No substitute'
const confirmedSub3: string = sub3 ?? 'Bench slot empty'
console.log('T3:', confirmedSub1, '| slot 3:', confirmedSub3)
```

**Explanation:** When `noUncheckedIndexedAccess: true` is enabled in `tsconfig.json`, TypeScript acknowledges that runtime arrays might not contain elements at every accessed index. Therefore, destructuring any standard array `T[]` types every extracted variable as `T | undefined`. Developers must either provide fallback default values in the pattern (`[sub1 = 'Default']`) or use nullish coalescing (`??`) to handle possible `undefined` values safely before passing them to APIs expecting non-null `string`.

---

### Topic T4: Defaults and optional fields

**Real Output:** `T4: Victor Osimhen tactical IQ: 7.0`

```ts
type ScoutEvaluation = {
  player: string
  tacticalIQ?: number // optional field: number | undefined
}
const evaluation: ScoutEvaluation = { player: 'Victor Osimhen' }

// Providing a default value `= 7.0` narrows `rating` strictly to `number`.
const { tacticalIQ: rating = 7.0 } = evaluation
const formattedRating: string = rating.toFixed(1)
console.log('T4:', evaluation.player, 'tactical IQ:', formattedRating)
```

**Explanation:** In TypeScript, destructuring an optional property `tacticalIQ?: number` without a default produces a variable of type `number | undefined`. Attempting to call `.toFixed()` would cause `error TS18048: 'rating' is possibly 'undefined'`. However, when a default value `= 7.0` is provided in the destructuring pattern, TypeScript's control flow analysis narrows the type of the extracted variable from `number | undefined` to strictly `number`, making numeric methods immediately accessible.

---

### Topic T5: Compile error caused by destructuring (`// @ts-expect-error`)

**Real Output:** `T5 (handled compile error): undefined`

```ts
type StrikerProfile = { name: string; goals: number }
const profile: StrikerProfile = { name: 'Mauro Icardi', goals: 25 }

// @ts-expect-error Property 'assists' does not exist on type 'StrikerProfile'.
const { assists } = profile
console.log('T5 (handled compile error):', assists)
```

**Explanation:** TypeScript verifies that every property key requested in an object destructuring pattern exists on the source type. Because `assists` is not declared on `StrikerProfile`, the compiler raises `error TS2339: Property 'assists' does not exist on type 'StrikerProfile'`. We annotate this line with `// @ts-expect-error` to prove that TypeScript's strict static checking protects against extracting non-existent properties at compile time, avoiding runtime bugs where `assists` would silently be `undefined`.

---

## Props and Children

A React component receives **exactly one argument**: its `props` object. This single object bundles both the attributes written on the JSX element and the content placed between its opening and closing tags (under the special property `props.children`). Destructuring is the idiomatic mechanism React developers use to unpack this object.

All examples below are validated with `renderToStaticMarkup` from `react-dom/server` in both `js/props.jsx` and `ts/props.tsx`.

### P1: Props is one object

**Code:**

```jsx
function PlayerCardA(props) {
  return <section><h2>{props.title}</h2>{props.children}</section>
}
function PlayerCardB({ title, children }) {
  return <section><h2>{title}</h2>{children}</section>
}
```

**Real Output:**
```
P1 A: <section><h2>Mauro Icardi</h2>Captain</section>
P1 B: <section><h2>Mauro Icardi</h2>Captain</section>
```

**Explanation:** `PlayerCardA` and `PlayerCardB` are computationally identical. `PlayerCardA` accepts the `props` object directly and accesses properties via property dot-notation (`props.title`, `props.children`). `PlayerCardB` applies **Form 5 (object destructuring)** directly within **Form 11 (function parameter destructuring)**. React always passes a single object to functional components; destructuring simply unpacks its keys into local identifiers within the function scope.

---

### P2: `children` is only a prop

**Code:**

```jsx
console.log('P2 tags:', renderToStaticMarkup(<PlayerCardB title="Osimhen">Star Striker</PlayerCardB>))
console.log('P2 attr:', renderToStaticMarkup(<PlayerCardB title="Osimhen" children="Star Striker" />))
```

**Real Output:**
```
P2 tags: <section><h2>Osimhen</h2>Star Striker</section>
P2 attr: <section><h2>Osimhen</h2>Star Striker</section>
```

**Explanation:** There is no magic in JSX children tags. `<Card>text</Card>` is syntactic sugar for `React.createElement(Card, { children: 'text' })`. Writing `children="Star Striker"` as an explicit JSX attribute populates the exact same field on the props object. When both are provided (`<Card children="attr">tag</Card>`), the tag content between the opening and closing tags takes precedence in the JSX compiler.

---

### P3: What `children` can be

**Code & Real Outputs:**

```jsx
function Box({ children }) {
  return <div className="box">{children}</div>
}
```

- **String:** `<Box>{'Galatasaray'}</Box>` -> `<div class="box">Galatasaray</div>`
- **Number:** `<Box>{1905}</Box>` -> `<div class="box">1905</div>`
- **Single element:** `<Box><span>Striker</span></Box>` -> `<div class="box"><span>Striker</span></div>`
- **Multiple elements:** `<Box><span>Pace: 91</span><span>Shooting: 89</span></Box>` -> `<div class="box"><span>Pace: 91</span><span>Shooting: 89</span></div>`
- **Boolean false:** `<Box>{false}</Box>` -> `<div class="box"></div>` (renders nothing)
- **Null:** `<Box>{null}</Box>` -> `<div class="box"></div>` (renders nothing)
- **Undefined:** `<Box>{undefined}</Box>` -> `<div class="box"></div>` (renders nothing)
- **Function (Render Prop):**
  ```jsx
  function FunctionConsumer({ children }) {
    return <div className="render-prop">{typeof children === 'function' ? children('Forward') : children}</div>
  }
  <FunctionConsumer>{(role) => <strong>Assigned Role: {role}</strong>}</FunctionConsumer>
  ```
  Output: `<div class="render-prop"><strong>Assigned Role: Forward</strong></div>`

**Explanation:** In React's reconciliation engine, `null`, `undefined`, `true`, and `false` are considered valid children that render nothing. This design enables conditional rendering idioms like `{isCaptain && <Badge />}`. Placing a function directly as children of a DOM node (`<div>{() => {}}</div>`) throws a React runtime error, but passing a function to a custom component allows the component to invoke `children('Forward')` (the **render prop** pattern), enabling inversion of control.

---

### P4: Separating `children` from other props, and prop overriding order

**Code:**

```jsx
function CardOverridden({ title, children, ...rest }) {
  return <section {...rest} className="fixed-class"><h2>{title}</h2>{children}</section>
}
function CardOverrideWins({ title, children, ...rest }) {
  return <section className="fixed-class" {...rest}><h2>{title}</h2>{children}</section>
}
```

**Real Output:**
```
P4 fixed wins: <section class="fixed-class" id="p1"><h2>Player</h2>Card content</section>
P4 rest wins: <section class="custom-style" id="p1"><h2>Player</h2>Card content</section>
```

**Explanation:** In React component authoring, destructuring `{ title, children, ...rest }` separates explicit component props from standard HTML attributes. When spreading `...rest` onto an element, **attribute evaluation order matters**:
- In `CardOverridden`, `className="fixed-class"` appears **after** `{...rest}`. The explicit attribute wins, overwriting `className="custom-style"` passed in `rest`.
- In `CardOverrideWins`, `{...rest}` appears **after** `className="fixed-class"`. The caller's `className` in `rest` overwrites the default class.

---

### P5: Props or children? (Slot pattern vs Inversion of Control)

**Code:**

```jsx
// Method A: Dedicated slot props
function MatchCardSlots({ header, footer, matchSummary }) {
  return (
    <article className="match-card">
      <header>{header}</header>
      <div className="summary">{matchSummary}</div>
      <footer>{footer}</footer>
    </article>
  )
}

// Method B: Children only (Compound component structure)
function MatchCardCompound({ children }) {
  return <article className="match-card">{children}</article>
}
```

**Real Output:**
```
P5 slots: <article class="match-card"><header><h3>Galatasaray vs Tottenham</h3></header><div class="summary"><p>Score: 3 - 2</p></div><footer><small>RAMS Park</small></footer></article>
P5 compound: <article class="match-card"><header><h3>Galatasaray vs Tottenham</h3></header><p>Score: 3 - 2</p><footer><small>RAMS Park</small></footer></article>
```

**Architectural Comparison:**
- **When to choose Slot Props (`header`, `footer`):** Use dedicated props when the component must enforce a strict semantic layout contract (e.g. ensuring `<header>` is always rendered above `<footer>` regardless of caller ordering), when slots are optional, or when slots need to be passed down into deeper internal sub-elements.
- **When to choose Children (`children`):** Use children when you want **Inversion of Control**. It gives the consumer complete freedom to compose layout, add custom wrappers, include arbitrary buttons, or omit sections entirely without having to extend the component's prop interface.

---

### P6: Defaults in props (undefined vs null)

**Code:**

```jsx
function Badge({ tier = 'Gold', children }) {
  return <span className={`badge badge-${tier}`}>{children}</span>
}
```

**Real Output:**
```
P6 undefined (default triggers): <span class="badge badge-Gold">Osimhen</span>
P6 omitted (default triggers): <span class="badge badge-Gold">Osimhen</span>
P6 null (default NOT triggered): <span class="badge badge-null">Osimhen</span>
```

**Explanation:** When `<Badge tier={undefined}>` or `<Badge>` (omitted prop) is rendered, the default value `'Gold'` kicks in, resulting in `class="badge badge-Gold"`. However, when `<Badge tier={null}>` is passed, `null !== undefined`, so the default is bypassed! `tier` remains `null`, causing the template literal to evaluate to `badge badge-null`. This demonstrates that passing `null` in React props disables parameter fallbacks.

---

### P7: TypeScript types for props and children

**Code (from `ts/props.tsx`):**

```tsx
import type { ReactNode, ComponentProps, PropsWithChildren } from 'react'

// 1. Explicit children?: ReactNode
type PlayerCardProps = { title: string; children?: ReactNode }

// 2. PropsWithChildren utility type
type SquadHeaderProps = PropsWithChildren<{ title: string }>
function SquadHeader({ title, children }: SquadHeaderProps) {
  return <header><h1>{title}</h1>{children}</header>
}

// 3. ComponentProps<'button'> for full HTML attribute forwarding
type ActionButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary'
}
function ActionButton({ variant = 'primary', children, ...buttonProps }: ActionButtonProps) {
  return <button className={`btn btn-${variant}`} {...buttonProps}>{children}</button>
}
```

**Real Output:**
```
P7 button: <button class="btn btn-secondary" disabled="">Confirm Lineup</button>
P7 squad header: <header><h1>Starting XI</h1><p>Champions League Matchday 4</p></header>
```

**Explanation:**
- `ReactNode`: The most permissive and standard React type for children. It accepts strings, numbers, React elements, fragments, arrays of nodes, booleans, `null`, and `undefined`.
- `PropsWithChildren<P>`: A built-in TypeScript helper that creates the intersection `P & { children?: ReactNode | undefined }`, avoiding manual repetition of the `children` declaration across every component interface.
- `ComponentProps<'button'>`: Extracts the complete HTML attribute definitions of a native `<button>` element (`onClick`, `disabled`, `type`, `aria-*`, etc.). Combining it with custom props via intersection (`&`) enables type-safe prop forwarding while destructuring rest (`...buttonProps`).

---

## JavaScript vs TypeScript

The following comparison table contrasts destructuring between JavaScript and TypeScript across all forms, detailing what remains identical, what static typing requires, and the exact compiler errors produced when mistakes occur.

| Form | What Stays the Same in TS | What You Must Add in TS | Error You Get When Wrong |
|---|---|---|---|
| **Form 1: Positional Array** `[x, y] = f()` | The destructuring pattern `[a, b]` on the left of `=` has identical runtime syntax. | A tuple return type annotation on the function: `(): [number, number]`. | `TS2493: Tuple type '[number, number]' of length '2' has no element at index '2'` (if accessing out-of-bounds) or `TS2339` on array elements. |
| **Form 2: Skip & Rest** `[, b, ...rest]` | The empty comma skipping `,` and rest identifier `...rest`. | A tuple type with rest spread: `[string, string, ...string[]]`. | `TS2532: Object is possibly 'undefined'` when `noUncheckedIndexedAccess` is enabled without tuple bounds. |
| **Form 3: Variable Swap** `[a, b] = [b, a]` | Array literal creation and assignment syntax with defensive semicolon `;[a, b]`. | Type declaration for the swapped mutable variables (`let a: string`, `let b: string`). | `TS2322: Type 'number' is not assignable to type 'string'` if swapped variables have incompatible types. |
| **Form 4: Array Defaults** `[a = 1] = []` | The default assignment operator `= defaultValue` inside the pattern. | An array or tuple type annotation: `number[]` or `[number?]`. | `TS2322: Type 'string' is not assignable to type 'number'` if the default value does not match array element type. |
| **Form 5: Properties by Name** `{ a, b } = t` | Extracting keys matching object property identifiers directly into local scope. | Object type or interface declaration (`type Player = { name: string; position: string }`). | `TS2339: Property 'role' does not exist on type 'Player'`. |
| **Form 6: Renaming** `{ a: alpha } = t` | The colon renaming syntax `{ originalKey: newLocalIdentifier }`. | Type annotation must go AFTER the whole pattern: `{ a: alpha }: MyType = t`. | `TS7006: Variable 'string' implicitly has an 'any' type` (when writing `{ a: string }` mistaking rename for type). |
| **Form 7: Object Defaults** `{ a = 1 } = t` | Fallback expression syntax `= value` inside the object pattern. | Marking the property as optional (`a?: number`) in the interface definition. | `TS2322: Type 'number' is not assignable to type 'string'` if default expression conflicts with declared property type. |
| **Form 8: Object Rest** `{ a, ...others } = t` | Rest syntax `...others` collecting remaining own enumerable properties. | Proper type narrowing; TypeScript computes `Omit<T, 'a'>` automatically for `others`. | `TS2339: Property 'a' does not exist on type 'Omit<Player, "a">'` if trying to access the omitted key on `others`. |
| **Form 9: Nested Patterns** `{ p: { x } } = t` | Nested structural matching syntax drilling into sub-objects and sub-arrays. | Fully typed nested interface (`type Profile = { attributes: { pace: number } }`). | `TS2532: Object is possibly 'undefined'` if the intermediate object `attributes` is optional (`attributes?: { ... }`). |
| **Form 10: Computed Keys** `{ [k]: v } = t` | Bracketed identifier syntax `{ [dynamicKey]: value }`. | The dynamic key must be typed as `as const` or a keyof string literal union. | `TS7053: Element implicitly has an 'any' type because type 'T' has no index signature`. |
| **Form 11: Parameter Defaults** `f({ a = 1 } = {})` | Parameter destructuring and inner/outer default values. | Parameter type definition placed after the pattern: `({ a }: Options = {})`. | `TS2339: Property 'b' does not exist on type 'Options'`, or missing outer default causes compile error on empty call `f()`. |
| **Form 12: Loop Entries** `for ([k, v] of ...)` | Loop pattern `for (const [k, v] of ...)` unpacking iterator elements. | Generics on `Map<K, V>` or `Record<string, number>` so entries have strong types. | `TS2488: Type 'T' must have a '[Symbol.iterator]()' method that returns an iterator`. |

---

## My Own Log

Here are real errors, wrong guesses, and surprises encountered while developing this project in strict mode, along with the lessons learned.

### 1. The `noUncheckedIndexedAccess` surprise with array destructuring
- **Wrong guess:** I assumed that `const [first, second] = ['A', 'B']` would automatically give `first` and `second` the type `string`.
- **Exact Error:** `error TS2532: Object is possibly 'undefined'`.
- **Lesson learned:** Because `noUncheckedIndexedAccess: true` was enabled in `tsconfig.json`, TypeScript refuses to trust the length of a general `string[]`. It treats any index access as `string | undefined`. To resolve this, one must either supply a default value (`const [first = 'Fallback']`), check with nullish coalescing (`first ?? 'Fallback'`), or type the array as a non-empty tuple (`[string, ...string[]]`).

### 2. Accidental variable declaration when attempting to type a destructuring pattern
- **Wrong guess:** In `ts/types.ts`, I initially wrote `const { name: string } = player`, assuming it was typing `name` as `string`.
- **Exact Error:** `error TS7006: Variable 'string' implicitly has an 'any' type` (or variable shadowing).
- **Lesson learned:** In JavaScript, the colon inside an object pattern is an **alias (rename)**, not a type! `{ name: string }` creates a runtime variable called `string` holding the player's name. In TypeScript, types must always go after the complete destructuring pattern: `const { name }: { name: string } = player`.

### 3. ASI collision in variable swapping without defensive semicolon
- **Wrong guess:** Writing `[a, b] = [b, a]` on a new line right below another statement without a trailing semicolon.
- **Exact Error:** `TypeError: Cannot read properties of undefined (reading 'Barış Alper Yılmaz')`.
- **Lesson learned:** JavaScript's Automatic Semicolon Insertion (ASI) does not insert a semicolon before an opening bracket `[`. The engine parsed the previous statement and attempted to index it with comma-separated properties. Standalone array destructuring statements must always begin with a defensive semicolon: `;[a, b] = [b, a]`.

### 4. `null` in React props bypassing parameter defaults
- **Wrong guess:** I expected `<Badge tier={null} />` to trigger the default `tier = 'Gold'` and render `class="badge badge-Gold"`.
- **Surprise Output:** It rendered `<span class="badge badge-null">`.
- **Lesson learned:** JavaScript default parameters check `if (arg === undefined)`. Because `null` is a primitive value representing intentional emptiness, it does not trigger the default. In React components, passing `null` as a prop intentionally overrides any default prop parameter.

### 5. `SyntaxError` when reassigning existing variables via object destructuring
- **Wrong guess:** Trying to reassign an existing variable `let role; { role } = playerAssignment`.
- **Exact Error:** `SyntaxError: Unexpected token '='`.
- **Lesson learned:** A statement beginning with `{` is parsed as a block statement, not an expression. The parser interprets `{ role }` as a code block and then hits `= playerAssignment`, which is illegal syntax. The entire assignment must be wrapped in parentheses: `({ role } = playerAssignment)`.

---

## Bonus 1: LaTeX

The complete field guide has been written as a standalone, production-ready LaTeX document in `guide.tex` and compiled into `guide.pdf`.

- **Source File:** `guide.tex`
- **Output Document:** `guide.pdf`
- **Typesetting Features:**
  - Complete coverage of all 12 forms, 5 pitfalls, T1–T5 TypeScript topics, P1–P7 React props & children, the JavaScript vs TypeScript comparison table, the student log, and all depth/real-code bonus analyses.
  - Formatted using the `listings` package with custom syntax highlighting, line numbers, and distinct styling for JavaScript, TypeScript, and JSX.
  - Multi-page hyperlinked Table of Contents via `hyperref` with customizable link borders.
  - Clean publication-quality tables using `booktabs` and `tabularx`.
  - Zero overfull hbox warnings and balanced typography.

### Compilation Command

Compile the document with `pdflatex` using two passes to resolve section references and build the table of contents:

```bash
pdflatex -interaction=nonstopmode guide.tex
pdflatex -interaction=nonstopmode guide.tex
```

---

## Bonus 2: Depth

This section explores advanced runtime mechanics, ECMAScript specifications, and type-level destructuring experiments beyond standard documentation.

### 1. Destructuring non-array/object iterables and the ECMAScript Iterator Protocol

Array destructuring does not require an array; it works on any object implementing the `[Symbol.iterator]()` protocol.

```js
// 1. Strings: iterable by unicode code point
const [firstChar, secondChar, ...restChars] = 'Osimhen'
console.log(firstChar, secondChar, restChars)
// Output: 'O', 's', ['i', 'm', 'h', 'e', 'n']

// 2. Set: unique collection destructuring
const squadSet = new Set(['Icardi', 'Osimhen', 'Mertens'])
const [starterA, starterB] = squadSet
console.log(starterA, starterB)
// Output: 'Icardi', 'Osimhen'

// 3. Custom Generator
function* matchMinuteGenerator() {
  yield '15: Goal by Icardi'
  yield '42: Yellow card Torreira'
  yield '78: Goal by Osimhen'
}
const [event1, event2] = matchMinuteGenerator()
console.log(event1, event2)
// Output: '15: Goal by Icardi', '42: Yellow card Torreira'
```

**Spec Mechanics:** Under ECMAScript 2024 §13.3.3.6 (`IteratorBindingInitialization`), an array pattern invokes `GetIterator(value)`. It calls `.next()` on the iterator for each pattern position. Crucially, if destructuring terminates before consuming the entire iterator (e.g. `const [a] = generator()`), the engine automatically calls `iterator.return()` to close generator resources safely.

### 2. Evaluation order, lazy defaults, and side effects

Default value expressions are evaluated **strictly on demand (lazily)** from left to right:

```js
let callCount = 0
function computeFallback() {
  callCount++
  return 10
}

// Case A: Property is present, fallback is NEVER called
const { rating: r1 = computeFallback() } = { rating: 8.5 }
console.log('r1:', r1, 'calls:', callCount) // r1: 8.5 calls: 0

// Case B: Property is missing (undefined), fallback is evaluated
const { rating: r2 = computeFallback() } = {}
console.log('r2:', r2, 'calls:', callCount) // r2: 10 calls: 1

// Case C: Later defaults can reference earlier destructured bindings!
const [baseSalary = 50000, matchBonus = baseSalary * 0.2] = [80000]
console.log(baseSalary, matchBonus) // 80000 16000 (matchBonus uses 80000)
```

**Temporal Dead Zone (TDZ):** While later variables can reference earlier variables, earlier variables CANNOT reference later variables:
`const [a = b, b = 1] = []` -> Throws `ReferenceError: Cannot access 'b' before initialization` due to the Temporal Dead Zone in the destructuring lexical scope.

### 3. Destructuring in unconventional runtime locations

Destructuring is not limited to variable declarations:

```js
// 1. Exception handling (catch clause destructuring)
try {
  throw new Error('Transfer market window closed')
} catch ({ message, name }) {
  console.log(`Caught ${name}: ${message}`)
  // Output: Caught Error: Transfer market window closed
}

// 2. Assignment target into existing object properties
const playerRoster = { starter: '', substitute: '' }
;[playerRoster.starter, playerRoster.substitute] = ['Victor Osimhen', 'Michy Batshuayi']
console.log(playerRoster)
// Output: { starter: 'Victor Osimhen', substitute: 'Michy Batshuayi' }
```

### 4. Type-Level destructuring in TypeScript (`infer`)

Just as runtime JavaScript destructures arrays and objects, TypeScript's type system destructures types using conditional types and the `infer` keyword:

```ts
// Extracting the first element of a tuple
type Head<T extends readonly any[]> = T extends readonly [infer First, ...any[]] ? First : never

// Extracting the rest of a tuple
type Tail<T extends readonly any[]> = T extends readonly [any, ...infer Rest] ? Rest : never

type SampleTuple = [string, number, boolean]
type FirstType = Head<SampleTuple> // string
type RemainingTypes = Tail<SampleTuple> // [number, boolean]

// Destructuring function arguments and return types:
type FirstArgument<F> = F extends (first: infer Arg, ...rest: any[]) => any ? Arg : never
type ExtractReturnType<F> = F extends (...args: any[]) => infer R ? R : never

type SampleFn = (fixture: string, score: number) => boolean
type Arg1 = FirstArgument<SampleFn> // string
type Ret = ExtractReturnType<SampleFn> // boolean
```

### 5. Readability & Code Smell: The Anti-Pattern of Over-Destructuring

When destructuring goes too deep, it damages readability, obscures origin models, and creates brittle code:

```js
// Anti-Pattern: Deep nested destructuring with multiple renames
function processTransfer({
  player: {
    personal: { name: playerName, age },
    contract: { financial: { salary: rawSalary = 0, currency = 'EUR' } = {} } = {}
  } = {}
} = {}) {
  return `${playerName} (${age}): ${rawSalary} ${currency}`
}
```

**Why it's bad:**
1. It is hard to read and impossible to inspect the parameter type at a glance.
2. If `personal` is null, runtime throws `TypeError`.
3. Renaming `name` to `playerName` forces developers to memorize artificial local aliases.

**Clean Refactoring:**

```js
function processTransferClean(transferData = {}) {
  const { player } = transferData
  if (!player?.personal) return 'Unknown Player'

  const { name, age } = player.personal
  const { salary = 0, currency = 'EUR' } = player.contract?.financial ?? {}
  return `${name} (${age}): ${salary} ${currency}`
}
```

---

## Bonus 3: Real Code

Below are six real-world destructuring cases analysed from real production repositories, including Assignment 3's Task Manager, the TypeScript compiler source, and the `node_modules` packages.

### Case 1: React `useReducer` tuple destructuring
- **Location:** `assignment3/src/App.tsx:139`
- **Code:**
  ```ts
  const [state, dispatch] = useReducer(taskReducer, initialState)
  ```
- **Form:** Form 1 (Array positional destructuring of a returned tuple).
- **Equivalent without destructuring:**
  ```ts
  const reducerTuple = useReducer(taskReducer, initialState)
  const state = reducerTuple[0]
  const dispatch = reducerTuple[1]
  ```
- **Analysis:** Tuple destructuring gives the consumer complete freedom to name `state` and `dispatch` whatever they want (e.g. `[tasks, dispatchTasks]`), unlike object destructuring which would force a fixed property name.

### Case 2: React Component Prop Destructuring
- **Location:** `assignment3/src/TaskRow.tsx:9`
- **Code:**
  ```tsx
  export default function TaskRow({ task, onNext, onDelete }: TaskRowProps)
  ```
- **Form:** Form 11 (Parameter destructuring) combined with Form 5 (Object properties by name).
- **Equivalent without destructuring:**
  ```tsx
  export default function TaskRow(props: TaskRowProps) {
    const task = props.task
    const onNext = props.onNext
    const onDelete = props.onDelete
  ```
- **Analysis:** Notice that `TaskRow` receives three explicit props (`task`, `onNext`, `onDelete`) and **no children**. Destructuring directly in the parameter declaration documents the component's required inputs at the function signature.

### Case 3: Regex match destructuring with skipping and defaults in TypeScript Compiler
- **Location:** `assignment4/node_modules/typescript/lib/_tsc.js:2302`
- **Code:**
  ```js
  const [, major, minor = "0", patch = "0", prerelease = "", build2 = ""] = match;
  ```
- **Form:** Form 2 (Skipping an item) combined with Form 4 (Array default values).
- **Equivalent without destructuring:**
  ```js
  const major = match[1]
  const minor = match[2] !== undefined ? match[2] : "0"
  const patch = match[3] !== undefined ? match[3] : "0"
  const prerelease = match[4] !== undefined ? match[4] : ""
  const build2 = match[5] !== undefined ? match[5] : ""
  ```
- **Analysis:** `RegExp.prototype.exec()` returns index 0 as the full matched string. The TypeScript compiler uses Form 2 to cleanly discard index 0 with a leading comma `,` and provides defaults for optional semantic versioning components. Without destructuring, this takes 6 lines of defensive checks.

### Case 4: Node AST Flow Control in TypeScript Compiler
- **Location:** `assignment4/node_modules/typescript/lib/typescript.js:4665`
- **Code:**
  ```js
  const { switchStatement, clauseStart, clauseEnd } = flowNode2.node;
  ```
- **Form:** Form 5 (Object destructuring by name).
- **Equivalent without destructuring:**
  ```js
  const switchStatement = flowNode2.node.switchStatement;
  const clauseStart = flowNode2.node.clauseStart;
  const clauseEnd = flowNode2.node.clauseEnd;
  ```
- **Analysis:** Eliminates repetitive `flowNode2.node.` property accesses across the compiler's control flow graph analyzer, improving readability and caching references in local registers.

### Case 5: React Props vs. Children Case Study
- **Location:** `ts/props.tsx:95` (`SquadHeader`) and `assignment3/src/App.tsx:111` (`TaskList`)
- **Code:**
  ```tsx
  type HeaderProps = PropsWithChildren<{ title: string }>
  function SquadHeader({ title, children }: HeaderProps) {
    return <header><h1>{title}</h1>{children}</header>
  }
  ```
- **Analysis:** Here, `title` is a dedicated string attribute (`<SquadHeader title="Starting XI">`), whereas `children` represents arbitrary nested elements passed between opening and closing tags (`<p>Champions League Matchday 4</p>`). Destructuring allows the component to separate the metadata attribute (`title`) from the content slot (`children`) with distinct typing.

### Case 6: Real-Code Anti-Pattern: Excessive Parameter Destructuring
- **Location:** Observed frequently in CLI argparsers and Redux middleware:
  ```js
  function middleware({ dispatch, getState }) {
    return next => action => {
      const { meta: { analytics: { eventName } = {} } = {} } = action
  ```
- **Analysis:** Destructuring `action` across three nested levels with multiple fallback objects (`= {}`) makes it difficult to read and obscures whether `meta` or `analytics` exists. Refactoring to optional chaining (`const eventName = action.meta?.analytics?.eventName`) is vastly superior in modern JavaScript.

---

## Bonus 4: Git repository

The source code, revision history, and documentation for this assignment are hosted in a public GitHub repository:

**Repository URL:** [https://github.com/Ahmedovac/mis233-assignment4](https://github.com/Ahmedovac/mis233-assignment4)

### Commit History Overview

The project was constructed with progressive, logical commits representing each stage of development:

1. `feat(init): initialize project from starter with clean configuration and gitignore`
2. `feat(js): implement 12 destructuring forms and 5 pitfalls with football scouting theme`
3. `feat(react-js): implement P1-P7 props and children examples in js/props.jsx`
4. `feat(ts): implement typed forms and T1-T5 topics in strict TypeScript mode`
5. `feat(react-ts): implement typed P1-P7 props and children in ts/props.tsx`
6. `docs: write comprehensive destructuring field guide in README.md with real outputs`
7. `feat(latex): typeset complete field guide in LaTeX (guide.tex) and build guide.pdf`
8. `feat(bonuses): add depth experiments and real-world code analysis for bonuses 2 & 3`
