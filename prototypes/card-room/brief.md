# Game Brief: Card Room

## In your words
build a card game simulator where a player can choose between Texas Hold Em, Blackjack and Bacarrat. We need to design something that can be clicked, like chips, and buttons to raise, hold, call, fold, etc. We also need to design the cards, and it should follow real table rules as found on Britannia for each game.

for design refrain from typical AI design like tags and pills, excessive italics, over the top detailed UI, containers with borders, eyebrows, squircles, all caps subtitles, gradient backgrounds, periods in titles

1. Existing table: build a new game and start from scratch
2. Rules source: yes i mean the entries from britannica's website like this one: https://www.britannica.com/topic/Texas-holdem
3. Hold'em: it should be structured like a regular holdem game that one would play at a real casino, no-limit
4. Blackjack: rules should again follow what is on the encyclopaedia site for blackjack, standard rules
5. Money: one bankroll
6. Look: it should be modeled after this and we revise as needed/later (references/holdem-table.png)
7. Goal: no end, just play hands and watch the bankroll
8. Scope: short session of all three games

also in addition there should be a rules section for the player to look at for hands, calls, bets, etc

Change: let's also add gin rummy, source from this https://www.britannica.com/topic/gin-rummy
After play: can we improve the table design a bit based on these references? i know it is 2d but can we add some more elements to the asset to make it look more like a table? let's also work on the menu screen design to improve it to look better, i have attached the cards for font reference and symbol reference (references/table-blue.png, references/table-brown.png, references/card-faces.png)
After play: when betting and clicking the sound does not sound rich or meaningful, and the sound of going around the table doesn't either. the sounds need improvement in general. from the main menu select screen to clicking on chips and cards. this needs improvement and should sound less arcadey
After play: Yes, make it mobile

**Pitch:** Sit down at a dark online-style card room, pick Hold'em, Blackjack, Baccarat or Gin Rummy, and play real casino and parlour hands with clickable chips from one bankroll.

**Genre:** casino card games (board-and-abstract, luck variant)

**Controls:** mouse, or touch on a phone held upright. Click a table to sit; click chips to build a bet; action buttons Fold, Check, Call, Bet/Raise (size slider with ½ pot, pot, all-in), Hit, Stand, Double, Split, Insurance, Deal; Gin: click stock or discard to draw, click a card to discard, Knock or Gin when allowed. A Rules button is always on screen.

**Question:** do the four tables feel like real card-room play, with correct rules and satisfying chips and cards?

**Hooks:** rules taken from Britannica with gaps filled by standard practice and labelled as such in the Rules section; hand-drawn cards and chips.

**Intent:** no goal to reach *(you said)*

## Look and references
- Look: flat dark slate room (#1c2630) around a racetrack-shaped table: a drop shadow on the floor, a padded dark rail with stitching, a thin amber racetrack line, a wooden lip, flat blue felt (#24507f) with a printed betting line and the game and stakes printed on it; blackjack and baccarat add the dealer's chip rack and a card shoe. Seats are dark discs with a drawn head and shoulders and a dark nameplate holding name and stack. Cards are white with a heavy condensed index (rank over suit) in four-colour ink (spades black, hearts red, diamonds blue, clubs green) and a large suit on bigger cards. Solid chips with a white edge pattern, stacking on the felt. The lobby has a large title, a fan of four aces, and one tile per table with a miniature table, stakes, a line about the game and a Sit down button. Seat status as plain text, never a tag; no gradients, bordered boxes, pills, squircles, all-caps subtitles, eyebrows or periods in titles. Every figure drawn, no emoji, no plain circles.
- References: references/holdem-table.png (the oval table, the seat ring, four-colour cards, the pot label in the middle, action results under each seat; not its "S" avatars or boxed tags); references/table-blue.png and references/table-brown.png (the racetrack shape, padded rail, nameplates, printed felt text; their felt lighting is left out under Avoid's no gradients); references/card-faces.png (the card index font and suit shapes).
- View: 2D · Camera: static, the table filling the window

## First minute
A lobby with four tables (Hold'em $1/$2 no-limit, Blackjack, Baccarat, Gin Rummy at 10¢ a point) and the $1,000 bankroll at the top. Clicking Hold'em buys in for $200; blinds post, cards fly to 9 seats, bots fold or call after short pauses. Your turn lights up: you click Call, the flop turns, you check, on the river you raise with the slider, a bot folds, and the pot slides to your stack. Back in the lobby you sit at Blackjack, click two chips, deal, and double down on 11.

## Challenge
Hold'em bots play tight-aggressive with randomness: they raise good hands, bluff sometimes, fold weak ones. Blackjack and Baccarat have their real house edge. The Gin bot keeps its melds, discards high deadwood and knocks as soon as it can. Busting a Hold'em stack means buying in again from the bankroll; a $0 bankroll offers "Reload $1,000". Nothing else is at stake.

## Core loop
- Choose a table and put chips in
- Play the hand by the table's rules
- Win or lose chips; the bankroll updates
- Next hand, or switch tables

## Goal & fail state
- No end: play hands and watch the bankroll *(you said)*
- Going broke offers a reload *(guessed)*

## Features
- [x] Lobby with four tables and one bankroll
- [x] No-limit Hold'em, 9 seats (you and 8 bots), $1/$2 blinds, $200 buy-in, rotating button, burn cards, minimum-raise rule, side pots, showdown naming each hand, best 5 of 7 *(inferred (strong))*
- [x] Blackjack: 6-deck shoe, dealer peeks on ace or ten, natural pays 3:2, dealer draws to 16 and stands on all 17s, split pairs, double on 10 or 11 (as Britannica), insurance on a dealer ace *(provisional: soft 17, insurance and the reshuffle are standard practice, not in Britannica)*
- [x] Baccarat (punto banco): 6 decks, naturals 8 or 9, player draws on 0–5 (the American rule), banker follows the standard tableau; Player 1:1, Banker 1:1 less 5%, Tie 8:1 *(provisional: tableau details and payouts not in Britannica)*
- [x] Gin Rummy against one bot, per Britannica: 10 cards each, upcard offered non-dealer then dealer, then stock; melds are runs or sets of 3+; faces 10, aces 1; knock with 10 or less deadwood; opponent lays off; undercut bonus 25; gin bonus 25 and can't be undercut; game to 100 with a 100 game bonus, 25 per box, shutout doubles; settled at 10¢ a point *(provisional: ace low only, hand void with 2 cards left in stock — standard practice, not in Britannica)*
- [x] Clickable chip tray ($1, $5, $25, $100, $500); cards and chips drawn in the page
- [x] Rules section for all four games: hand rankings, actions (call, raise, fold, check, all-in, hit, stand, double, split, knock), bet sizes and payouts, each rule marked Britannica or standard practice
- [x] Short pauses for dealing and bot moves; the pot slides to the winner
- [x] Table sounds built from filtered noise and wooden tones in a small room: clay chip clacks (one per chip in a bet), card swishes and flips, a knuckle knock for a check or a gin knock, a riffle shuffle before each deal, chips pushed with a pot, soft presses for menus and buttons, and a two-note wooden cue for your turn
- [x] Phones held upright get their own layouts: a tall table, a top bar with the bankroll, the lobby as a two-by-two grid, and controls along the bottom sized for a thumb (buttons about 50px high, 14px text at the smallest); a phone on its side is asked to turn upright; wide screens keep the desktop layout

## Keep
-

## Avoid
- tags and pills, excessive italics, over the top detailed UI, containers with borders, eyebrows, squircles, all caps subtitles, gradient backgrounds, periods in titles *(you said)*
- The screenshot's site branding and avatars
- arcadey sounds: "should sound less arcadey" *(you said)*

## Out of scope
- Online play against people: needs a server (bots stand in)
- A hint that names the best move, and a review of the hand after: change it after play
- Variants and house rules (surrender, re-splitting, limit Hold'em, Oklahoma gin, Hollywood scoring): change it after play
- Saving the bankroll between visits: change it after play *(guessed)*

## Build order
1. The whole slice: lobby, four tables, shared bankroll, rules section, the full look

---
**Kill condition:** if the tables still feel like forms instead of a card room after two look revisions *(guessed)*

**Who it's for / what they feel:** someone who wants to play real casino rules casually at a calm, readable table *(guessed)*

**Games you love / don't:** the look in references/holdem-table.png
