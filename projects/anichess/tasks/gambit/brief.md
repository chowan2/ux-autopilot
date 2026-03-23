# brief.md — Gambit Mode
Project: Anichess
Task: Gambit
Status: Phase 0 — Brief received
Written by: Human (from product spec)

---

## Raw Brief

Design the Gambit Mode feature for Anichess — a new high-stakes PvP game mode
where players buy in with USDC.e at a chosen stake level. The platform takes a
fee; the winner takes the rest.

---

## Feature Objectives

- Major monetisation mode generating USDC.e revenue
- $C token sink mechanism to reduce supply
- New engagement mode for competitive and pro players
- Skill-based earning opportunity (better player earns more)

---

## Stake Tiers (Day 1: one type only, highest selected if matched)

| Tier | Buy-in | Platform fee |
|---|---|---|
| Low | 1 USDC.e | 20% |
| Mid | 5 USDC.e | 15% |
| High | 15 USDC.e | 10% |
| Whale | 50 USDC.e | 5% |
| Legend | 250 USDC.e | 2.5% |

Fees are taken from both players.

---

## Game Mode

- Standard 5 min | 2 seconds increment, 3 spells (Day 1)
- Custom Mode: different time settings, 1–3 spells (non-Day 1)
- Chaos Mode: RNG parameter variations (non-Day 1)
- Spectator mode with prediction (non-Day 1)

---

## Access Control

- Early access: whitelisted wallets only
- Requires Gambit Pass NFT to play
- Day 1 is invite-only / whitelist-gated

---

## Leaderboard System

Two leaderboards:
1. Tier-based (Bronze → Grandmaster) by total fees paid
2. Earnings-based by total $C earned

### Tier thresholds (total fees paid)
| Tier | Range |
|---|---|
| Bronze | < 10 USDC |
| Silver | 10–49 USDC |
| Gold | 50–199 USDC |
| Platinum | 200–499 USDC |
| Diamond | 500–2,499 USDC |
| Master | 2,500–9,999 USDC |
| Grandmaster | 10,000+ USDC |

### Tier retention rules (monthly)
- Hit 100% of threshold → climb to next tier
- Hit 80% of threshold → stay at current tier
- Below 80% → demote to previous tier

---

## Rewards — CHECK Drops

- Distributed monthly based on tier
- Players spin a wheel of fortune for their tier-specific reward pool
- Example Diamond tier rewards: 5K, 7K, 10K, 15K, 17K, 20K CHECK
  (with probability table)

---

## Rewards — Fragments (non-Day 1)

Players earn a fragment after each match based on stake tier:
- Low / Mid → Small Tier Fragment
- High → Mid Tier Fragment
- Whale / Legend → Large Tier Fragment

Fragment types and probabilities:
| Type | Probability |
|---|---|
| Fire | 22% |
| Water | 22% |
| Earth | 22% |
| Storm | 10% |
| Time | 10% |
| Aether | 10% |
| Chaos | 4% |

---

## Known Constraints

- Day 1 scope: single stake type, standard game mode, no spectators,
  no custom mode, no chaos mode, no fragments (may use fragment tickets)
- Whitelist/Gambit Pass gating must be enforced at entry
- USDC.e buy-in requires wallet connection
- All transaction states (pending, success, failed) must be designed

---

## Open Questions for BA Agent to Resolve

1. What does the pre-match flow look like? (stake selection → matchmaking → game start)
2. Is there a lobby or waiting room UI during matchmaking?
3. What happens if no match is found? (timeout / cancel)
4. How is the Gambit Pass verified — on-chain check or backend whitelist?
5. Where does Gambit Mode sit in the main navigation?
6. Is there a Gambit-specific home/dashboard screen or does it go straight to stake selection?
7. What post-match screen shows result + earnings?
8. How does the leaderboard update — real-time or periodic?
