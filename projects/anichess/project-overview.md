# project-overview.md — Anichess
Last updated: 2026-03-23
Maintained by: BA Agent / Human

---

## What is Anichess?

Anichess is a web-based strategy game fusing traditional chess with magic-based
combat and blockchain integration. Players engage in chess matches enhanced by
spell-casting mechanics, earn in-game currencies through skill-based play, and
own their assets as NFTs on the Polygon network.

Free-to-play foundation with deeper layers unlocked through token ownership
and staking. Targets both competitive chess players and casual gamers.

---

## Platform

| Property | Value |
|---|---|
| Type | Web application |
| Primary breakpoint | Desktop |
| Secondary breakpoint | Mobile |
| Tablet | Supported (iPad) |
| Blockchain | Polygon |
| Payment currency | USDC.e |
| In-game currencies | $C (Check Token), M8 Points |

---

## Core Game Mechanics

**Mana system**: Each player has a mana pool per turn, used to cast spells
alongside chess moves.

**Spellcasting**: Players bring a deck of spells to each match. Spells
manipulate pieces, boards, or timers.

**Victory condition**: No check mechanic. Win by directly capturing the
opponent's king — called a "Kingslay".

**Spell loadouts**: Players customise their deck pre-match to match playstyle
or counter the meta.

---

## Currencies & Items

| Type | Symbol | On-chain | Tradable | Usage |
|---|---|---|---|---|
| Check Token | $C | ✅ | ✅ | Purchases, staking, lootboxes, premium entry |
| M8 Points | M8 | ❌ | ❌ | Unlock spells, cosmetics, quest access |
| Spells | — | ✅ NFT | ✅ | Tactical options during matches |
| Boards & Cosmetics | — | ✅ NFT | ✅ | Personalisation and prestige |
| Lootboxes | — | — | — | Cosmetic drops, tiered by rarity |

---

## Shipped Features

- PvP Battles (ranked + unranked) with spell mechanics
- Staking: stake $C → passively generate M8
- Quests: daily, seasonal, and milestone
- Spell crafting and loadout customisation
- NFT integration: boards, emotes, pieces, spells
- OG Exclusives: founding player rewards and perks
- Lootboxes: unlockable with M8 or $C

---

## Roadmap

| Feature | Status | Notes |
|---|---|---|
| Gambit Mode | 🟡 In design | High-stakes PvP buy-in mode — CURRENT TASK |
| Puzzle Mode | Planned | Mechanic intro, no PvP pressure |
| Adventure Mode | Planned | Single-player vs NPC series |
| Time Attack | Planned | Competitive puzzle/adventure + leaderboard |
| Tournament Mode | Planned | Limited-time, criteria-based entry |
| Asset NFT Conversion | Planned | In-game assets → tradeable NFTs |
| Quests & Achievements | Planned | Goal-driven tasks + valuable rewards |

---

## Value Propositions

- **Strategic depth**: Chess + spell mechanics = limitless tactical variation
- **True ownership**: Spells, boards, cosmetics are player-owned NFTs
- **Skill-based earning**: Earn $C and M8 through gameplay, not just wallet size
- **Regular seasons**: Fresh content, balance tweaks, leaderboard resets
- **Inclusive access**: Free-to-play base; staking unlocks deeper layers

---

## Key Constraints

- All design must work across Desktop, Tablet, and Mobile breakpoints
- Wallet connection state affects navigation (connected vs disconnected)
- On-chain transactions require clear status feedback (pending, success, failed)
- $C and M8 balances must always be visible when wallet is connected
- Dark theme is the primary visual mode
