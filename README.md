# Card Room

Four card-room tables in the browser, sharing one bankroll: Texas Hold'em, Blackjack, Baccarat and Gin Rummy. Each game follows its real table rules, taken from the Encyclopaedia Britannica entries. Standard casino practice fills the gaps, and the in-game Rules page labels which source each rule comes from.

## Play

Open `prototypes/card-room/index.html` in a browser. There is no build step, no install and no network use.

- **Texas Hold'em:** $1/$2 no-limit at a nine-seat table, you against eight computer players. Blinds, a moving button, burn cards, minimum raises, side pots and a showdown that names each hand.
- **Blackjack:** a six-deck shoe. Blackjack pays 3 to 2, and the dealer stands on all 17s. You can split, double down on 10 or 11, and take insurance.
- **Baccarat:** punto banco, with the standard drawing tableau. Bet on Player, Banker (5% commission) or Tie (8 to 1).
- **Gin Rummy:** head to head against a computer player. Knocking, laying off, undercuts, gin bonuses, boxes and shutouts, with the game played to 100 at 10¢ a point.

Click chips to bet and buttons to act. The Rules page is at the top right of every screen.

## Files

- `prototypes/card-room/index.html`: the tables, the drawing, the computer players and the sound
- `prototypes/card-room/rules.js`: the rules of all four games, kept separate from the drawing
- `prototypes/card-room/rules.test.js`: rules tests, run with `node prototypes/card-room/rules.test.js`
- `prototypes/card-room/config.js`: every tuning value, including stakes, pace, bot style and volumes
- `design/game-brief.md`: the design brief the game is built from

## Credits

Card Room is built with [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) by Donchitos, a set of Claude Code agents, skills and workflows for making games. The framework is MIT-licensed, and its license and copyright notice are kept in [LICENSE](LICENSE). Its files make up most of this repository: `.claude/`, `docs/`, `studio-tests/` and the rest outside `prototypes/` and `design/`.

The rules come from Encyclopaedia Britannica's entries on [Texas hold'em](https://www.britannica.com/topic/Texas-holdem), [blackjack](https://www.britannica.com/topic/blackjack-card-game), [baccarat](https://www.britannica.com/topic/baccarat-card-game) and [gin rummy](https://www.britannica.com/topic/gin-rummy). They are summarized in our own words. All cards, chips, tables and sounds are drawn or synthesized in code.
