// Ahmet Akif Öcal, 2025502180
// Props and children in plain JavaScript (JSX). Run with `npx tsx js/props.jsx`.
import { renderToStaticMarkup } from 'react-dom/server'

// P1: Props is ONE object; the parameter pattern takes it apart.
// PlayerCardA accesses props via dot notation; PlayerCardB destructures props (Form 5 inside Form 11).
function PlayerCardA(props) {
  return <section><h2>{props.title}</h2>{props.children}</section>
}
function PlayerCardB({ title, children }) {
  return <section><h2>{title}</h2>{children}</section>
}
console.log('P1 A:', renderToStaticMarkup(<PlayerCardA title="Mauro Icardi">Captain</PlayerCardA>))
console.log('P1 B:', renderToStaticMarkup(<PlayerCardB title="Mauro Icardi">Captain</PlayerCardB>))

// P2: children is only a prop. Passing between tags vs passing as attribute.
console.log('P2 tags:', renderToStaticMarkup(<PlayerCardB title="Osimhen">Star Striker</PlayerCardB>))
console.log('P2 attr:', renderToStaticMarkup(<PlayerCardB title="Osimhen" children="Star Striker" />))

// P3: What children can be: string, number, single element, multiple elements, boolean/null/undefined, function
function Box({ children }) {
  return <div className="box">{children}</div>
}
console.log('P3 string:', renderToStaticMarkup(<Box>{'Galatasaray'}</Box>))
console.log('P3 number:', renderToStaticMarkup(<Box>{1905}</Box>))
console.log('P3 element:', renderToStaticMarkup(<Box><span>Striker</span></Box>))
console.log('P3 elements:', renderToStaticMarkup(<Box><span>Pace: 91</span><span>Shooting: 89</span></Box>))
console.log('P3 false:', renderToStaticMarkup(<Box>{false}</Box>))
console.log('P3 null:', renderToStaticMarkup(<Box>{null}</Box>))
console.log('P3 undefined:', renderToStaticMarkup(<Box>{undefined}</Box>))

// Function as children (render prop pattern)
function FunctionConsumer({ children }) {
  return <div className="render-prop">{typeof children === 'function' ? children('Forward') : children}</div>
}
console.log('P3 function:', renderToStaticMarkup(
  <FunctionConsumer>{(role) => <strong>Assigned Role: {role}</strong>}</FunctionConsumer>
))

// P4: Separating children from other props, and prop overriding order
function CardOverridden({ title, children, ...rest }) {
  // className on div is AFTER rest: explicit prop wins!
  return <section {...rest} className="fixed-class"><h2>{title}</h2>{children}</section>
}
function CardOverrideWins({ title, children, ...rest }) {
  // rest is AFTER className: caller's className wins!
  return <section className="fixed-class" {...rest}><h2>{title}</h2>{children}</section>
}
console.log('P4 fixed wins:', renderToStaticMarkup(
  <CardOverridden title="Player" className="custom-style" id="p1">Card content</CardOverridden>
))
console.log('P4 rest wins:', renderToStaticMarkup(
  <CardOverrideWins title="Player" className="custom-style" id="p1">Card content</CardOverrideWins>
))

// P5: Props or children? (Explicit slots vs Inversion of Control)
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
// Method B: Children only
function MatchCardCompound({ children }) {
  return <article className="match-card">{children}</article>
}
console.log('P5 slots:', renderToStaticMarkup(
  <MatchCardSlots
    header={<h3>Galatasaray vs Tottenham</h3>}
    matchSummary={<p>Score: 3 - 2</p>}
    footer={<small>RAMS Park</small>}
  />
))
console.log('P5 compound:', renderToStaticMarkup(
  <MatchCardCompound>
    <header><h3>Galatasaray vs Tottenham</h3></header>
    <p>Score: 3 - 2</p>
    <footer><small>RAMS Park</small></footer>
  </MatchCardCompound>
))

// P6: Defaults in props (Form 7). undefined triggers default; null does NOT.
function Badge({ tier = 'Gold', children }) {
  return <span className={`badge badge-${tier}`}>{children}</span>
}
console.log('P6 undefined (default triggers):', renderToStaticMarkup(<Badge tier={undefined}>Osimhen</Badge>))
console.log('P6 omitted (default triggers):', renderToStaticMarkup(<Badge>Osimhen</Badge>))
console.log('P6 null (default NOT triggered):', renderToStaticMarkup(<Badge tier={null}>Osimhen</Badge>))
