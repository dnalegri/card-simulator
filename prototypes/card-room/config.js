// PROTOTYPE - NOT FOR PRODUCTION
// Question: do the four tables feel like real card-room play, with correct rules and satisfying chips and cards?
// Date: 2026-12-02
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.6, min: 0, max: 1, step: 0.05 },
  sfx_room: { value: 0.22, min: 0, max: 0.8, step: 0.02 },        // how much of each sound rings in the room
  sfx_chips: { value: 0.9, min: 0, max: 1.5, step: 0.05 },        // chip clacks, bets and pushed pots
  sfx_cards: { value: 0.85, min: 0, max: 1.5, step: 0.05 },       // deals, flips, folds, the shuffle
  sfx_ui: { value: 0.7, min: 0, max: 1.5, step: 0.05 },           // menu and button presses, your-turn cue

  // Money
  bankroll: { value: 1000, min: 100, max: 10000, step: 100 },      // $ you start with, and a reload
  reload_below: { value: 5, min: 0, max: 100, step: 1 },           // $ under which Reload shows

  // Pace (seconds)
  deal_gap: { value: 0.16, min: 0.05, max: 0.6, step: 0.01 },      // between dealt cards
  card_fly: { value: 0.22, min: 0.05, max: 0.6, step: 0.01 },      // a card's flight from the shoe
  bot_think: { value: 0.75, min: 0.1, max: 3, step: 0.05 },        // a bot's pause before acting
  bot_think_folded: { value: 0.3, min: 0.05, max: 3, step: 0.05 }, // when you are out of the hand
  street_pause: { value: 0.55, min: 0.1, max: 2, step: 0.05 },     // before the next street turns
  next_hand: { value: 3.2, min: 0.5, max: 8, step: 0.1 },          // after a pot is pushed
  chip_slide: { value: 0.55, min: 0.1, max: 2, step: 0.05 },       // the pot sliding to a winner

  // Hold'em ($1/$2 no-limit)
  small_blind: { value: 1, min: 1, max: 50, step: 1 },
  big_blind: { value: 2, min: 2, max: 100, step: 1 },
  buy_in: { value: 200, min: 40, max: 1000, step: 10 },            // $ to sit, for you and each new bot
  bot_call: { value: 0.55, min: 0.4, max: 0.7, step: 0.01 },       // preflop heads-up equity to play a hand
  bot_raise: { value: 0.66, min: 0.5, max: 0.85, step: 0.01 },     // preflop equity to raise
  bot_vs_raise: { value: 0.06, min: 0, max: 0.2, step: 0.01 },     // extra equity needed facing a raise
  bot_bluff: { value: 0.08, min: 0, max: 0.4, step: 0.01 },        // chance to bet when checked to with nothing
  bot_jitter: { value: 0.08, min: 0, max: 0.3, step: 0.01 },       // per-decision noise: small human mistakes
  bot_samples: { value: 160, min: 40, max: 600, step: 20 },        // Monte Carlo deals per decision
  open_raise: { value: 3, min: 2, max: 5, step: 0.5 },             // bot open, in big blinds

  // Blackjack
  bj_decks: { value: 6, min: 1, max: 8, step: 1 },
  bj_penetration: { value: 0.75, min: 0.4, max: 0.9, step: 0.05 }, // shoe dealt before the reshuffle
  bj_min: { value: 5, min: 1, max: 100, step: 1 },
  bj_max: { value: 500, min: 50, max: 5000, step: 50 },
  bj_natural_pays: { value: 1.5, min: 1, max: 2, step: 0.1 },      // 3 to 2
  bj_double_after_split: { value: 1, min: 0, max: 1, step: 1 },

  // Baccarat
  bac_decks: { value: 6, min: 1, max: 8, step: 1 },
  bac_min: { value: 5, min: 1, max: 100, step: 1 },
  bac_max: { value: 500, min: 50, max: 5000, step: 50 },
  bac_commission: { value: 0.05, min: 0, max: 0.1, step: 0.01 },   // taken from Banker wins
  bac_tie_pays: { value: 8, min: 5, max: 9, step: 1 },
  bac_cut: { value: 16, min: 6, max: 60, step: 1 },                // cards left when the shoe is changed

  // Gin rummy
  gin_point: { value: 0.1, min: 0.01, max: 1, step: 0.01 },        // $ a point at settlement
  gin_target: { value: 100, min: 25, max: 250, step: 5 },
  gin_knock: { value: 10, min: 0, max: 10, step: 1 },              // most deadwood you may knock with
  gin_bonus: { value: 25, min: 0, max: 50, step: 1 },              // gin and undercut bonus
  gin_game_bonus: { value: 100, min: 0, max: 200, step: 5 },
  gin_box: { value: 25, min: 0, max: 50, step: 1 },
  gin_bot_knock: { value: 10, min: 0, max: 10, step: 1 },          // the bot knocks at this or less
};
