# Successioni

Simulator for Italian inheritance law (Civil Code, arts. 565 ff.), under the separation-of-property regime.

Add people, family links and assets, then simulate deaths in sequence or simultaneously and see how the estate is distributed. The forced-heirs share (*legittima*) is shown explicitly next to the share by law and the share by will.

> A rough estimation tool for educational use, not legal advice. The interface is in Italian.

## Features

- People, with an alive/deceased status
- Parent and spouse links, with an interactive family tree
- Assets (cash, real estate, other) with total value and ownership share, so co-ownership works
- Optional wills, expressed as percentages of the estate, with reduction when the *legittima* is infringed
- Death simulation in any order, including simultaneous deaths (*commorienza*, art. 4)
- Side-by-side comparison of every possible order, with a step-by-step explanation for each
- Exact fractions, no rounding errors
- JSON export/import; data is stored in the browser (localStorage)

## Usage

Static site, no build step. Open `index.html` in a browser, or deploy it.
All data stays in the visitor's browser. There is no server and nothing is collected.
Export/Import with the feature available top right in the UI

## Structure

```
index.html        page
css/style.css     styles
js/frazioni.js    exact fractions
js/stato.js       state, persistence, relationship helpers
js/motore.js      succession rules and simulation
js/app.js         UI: tabs, tree, actions
```

Plain scripts loaded in order and sharing the global scope, so it also works when opened straight from disk.

## Rules implemented

Spouse, children (with representation), ascendants, siblings (half-siblings take half a share), the State, wills with reduction for infringement of the *legittima*, and simultaneous deaths.

## Not yet supported

Relatives beyond the second collateral degree, renunciation, unworthiness, the surviving spouse's right of habitation (art. 540), gifts and collation, debts, community-of-property regime.
