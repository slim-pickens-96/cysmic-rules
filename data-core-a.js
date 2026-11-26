window.CYSMIC_SECTIONS = [
  {
    id: "objective",
    tag: "objective",
    chip: "Goal",
    title: "Objective & Winning",
    items: [
      {
        id: "how-you-win",
        title: "How you win",
        tags: "victory win launch objective humanity die complete",
        html: `
          <p>There are <strong>no victory points</strong>. The first player to successfully <span class="k">Launch</span> their completed Colony Ship wins instantly, and the game ends.</p>
          <p>At the <strong>end of your turn</strong> you may attempt a Launch when:</p>
          <ul>
            <li>all <strong>6 Modules</strong> of your Colony Ship are constructed, and</li>
            <li>your Colony Ship is <strong>not</strong> sitting on a Devastated space.</li>
          </ul>
          <p>If every one of your Troops and Vehicles is already back in your Reserve, the Launch is <strong>automatic</strong>. If any are still out there — on the planet or held captive — you must roll the Humanity Die.</p>
          <div class="note"><b>One escape.</b> The force of a single launch dooms everyone still on the surface. There is no second place.</div>
        `
      },
      {
        id: "three-engines",
        title: "The three engines of your faction",
        tags: "strategy basics soldiers miners speakers overview",
        html: `
          <table class="table">
            <tr><th>Engine</th><th>What it does</th></tr>
            <tr><td>Soldiers &amp; Powermechs</td><td>Start Combats and capture enemy Units. Captured Units are your leverage to buy <strong>Blueprints</strong>.</td></tr>
            <tr><td>Miners &amp; Harvesters</td><td>Mine <strong>Lorium</strong> and Explore for <strong>Discovery Cards</strong>.</td></tr>
            <tr><td>Speakers</td><td>Take control of Habitats, raising <strong>Influence</strong> so you can Recruit more and store more Lorium.</td></tr>
            <tr><td>Colony Ship</td><td>Constructs Modules and Evacuates your Units for the Launch.</td></tr>
          </table>
          <p>Your 10 Command Cards are split into <span class="k">Tactic</span> cards (Recruit, Upgrade, Battle, Negotiate) and <span class="k">Unit</span> cards (one for each Unit type). Every turn you will <em>burn one and play one</em>, so you are always giving something up.</p>
        `
      },
      {
        id: "the-clock",
        title: "The planet is the clock",
        tags: "length game time cysmograph fracture collapse rounds",
        html: `
          <p>You are racing other players <em>and</em> the planet. Tremors advance the Cysmograph; when it reaches the Fracture Zone, hexes collapse and Units die — sometimes in the middle of a battle, before anyone can capture anything.</p>
          <p>Typical length: about <strong>6–8 rounds</strong> (under two cycles) at 1–3 players, and <strong>9–13 rounds</strong> at 4–6 players.</p>
          <div class="note"><b>Designer's note.</b> Defensive, passive play usually ends in doom. You are supposed to go on the offence.</div>
        `
      }
    ]
  },

  {
    id: "setup",
    tag: "setup",
    chip: "Setup",
    title: "Setup",
    items: [
      {
        id: "setup-board",
        title: "Build the planet",
        tags: "board setup hexes edge pieces colony city tiles ring",
        html: `
          <ol class="steps">
            <li>Unfold the Planet Game Board in the centre of the table, hexes side up.</li>
            <li>Place the <strong>6 Edge pieces</strong> on top, connected in a ring, each covering the art printed beneath it.</li>
            <li>Place the <strong>Colony City</strong> hex tile in the centre space.</li>
          </ol>
          <p>The board is two layers: the printed hex spaces underneath, and 127 hex tiles on top. Six concentric rings radiate out from Colony City — the ring number matters during Fractures.</p>
        `
      },
      {
        id: "setup-terrain",
        title: "Lay the terrain in rings",
        tags: "terrain stacks wetlands tundra savannah rocky forest desert 21 tiles ring placement",
        html: `
          <p>Split the remaining <strong>126 terrain tiles</strong> into 6 stacks of 21 by the terrain printed on their backs: <span class="k">Wetlands</span> <span class="k">Tundra</span> <span class="k">Savannah</span> <span class="k">Rocky</span> <span class="k">Forest</span> <span class="k">Desert</span>.</p>
          <ol class="steps">
            <li>Shuffle each stack face down.</li>
            <li>From each stack, place <strong>6 tiles face up</strong> into the 6 edge spaces matching that terrain type.</li>
            <li>Moving inward, place <strong>5</strong> more against the previous row, then 4, 3, 2 — one fewer each row until the final tile sits against Colony City.</li>
            <li>Repeat for all six terrain types until all 126 tiles are placed, face up.</li>
          </ol>
          <p>Every playthrough therefore produces a different planet, with the same six wedges of terrain around a central city.</p>
        `
      },
      {
        id: "setup-mountains-habitats",
        title: "Mountains and Habitats",
        tags: "mountains habitat camp outpost settlement colony city value 1 2 3 5 buildings",
        html: `
          <p><strong>Mountains (18):</strong> each terrain type has a dominant colour. Place its 3 matching mountains on the 3 Mountain hexes of that terrain. Repeat for all six types.</p>
          <p><strong>Habitats (37):</strong> per terrain type you place <strong>3 Camps (value 1)</strong>, <strong>2 Outposts (value 2)</strong> and <strong>1 Settlement (value 3)</strong> on their matching spaces. Then place the single <strong>Colony City (value 5)</strong> in the centre.</p>
          <p>You can tell them apart by height and by the number of pipes on the structure — the shortest building with one pipe is a Camp.</p>
        `
      },
      {
        id: "setup-cysmograph",
        title: "Set the Cysmograph",
        tags: "cysmograph tremor tokens track fracture zone player count stack",
        html: `
          <p>Stand the Cysmograph Board at the edge of the planet board where everyone can reach it.</p>
          <p>Put <strong>one Tremor Token on every numbered space higher than the player count</strong>, then stack the remaining tokens on the space matching the player count.</p>
          <div class="note"><b>Example — 4 players.</b> One token on 6, one on 5, and the remaining 6 tokens stacked on 4.</div>
          <p>Shuffle all <strong>42 Fracture Tokens</strong> into the Fracture Bag and keep it beside the board.</p>
        `
      },
      {
        id: "setup-decks",
        title: "Shared decks and supplies",
        tags: "discovery relic cards deck 111 54 molten core espionage lorium tokens dice markers",
        html: `
          <ul>
            <li><strong>Discovery Deck:</strong> shuffle all 111 Discovery Cards. For a first game you <em>may</em> set aside the 40 cards with the Molten Core icon (including the 12 Planetary Event cards), but the designer recommends playing with them. Remove the 6 Espionage cards unless you are using the Espionage Expansion.</li>
            <li><strong>Relic Deck:</strong> shuffle all 54 Relic Cards. Remove the Espionage Relic unless playing that expansion.</li>
            <li><strong>Supplies within reach:</strong> Relic Tokens, Lorium Tokens, Combat Markers, and the dice — red Military D12s, yellow Support D12s, blue Attacker Strike Die, green Defender Strike Die, and the Humanity Die.</li>
          </ul>
        `
      },
      {
        id: "setup-player",
        title: "What each player takes",
        tags: "components command board construction board blueprint tokens influence cube miniatures control flags",
        html: `
          <p>Each player takes:</p>
          <ul>
            <li>1 <strong>Command Board</strong> (competitive side up) and 1 <strong>Construction Board</strong></li>
            <li><strong>10 Command Cards</strong> (the Espionage Negotiate card is removed in a base game)</li>
            <li><strong>6 Blueprint Tokens</strong>, 1 <strong>orange Influence Cube</strong>, 1 Player Aid</li>
            <li>Miniatures in one colour: Colony Ship Launcher + 6 Modules, <strong>10 Soldiers</strong>, <strong>6 Miners</strong>, <strong>5 Speakers</strong>, <strong>2 Powermechs</strong>, <strong>2 Harvesters</strong>, <strong>7 Control Flags</strong></li>
          </ul>
          <p>Leave room above your Command Board — that is where you will place Burned and Played cards each turn.</p>
        `
      },
      {
        id: "setup-blueprints",
        title: "Set your Blueprint Tokens",
        tags: "blueprint missing acquired token colours red x construction board",
        html: `
          <p>Your six Blueprint Tokens sit in their matching slots on the Construction Board. Two sides: <span class="k">Missing</span> (red X) and <span class="k">Acquired</span>.</p>
          <ul>
            <li>Flip <strong>your own colour</strong> to Acquired.</li>
            <li>Flip tokens for <strong>colours not in play</strong> to Acquired.</li>
            <li>Leave every <strong>opponent's colour</strong> showing Missing.</li>
          </ul>
          <p>So in a 4-player game you should see four Missing red Xs — one for each rival you still have to out-negotiate. Place each token on the right side of its slot, covering the green Module Activated icon.</p>
        `
      },
      {
        id: "setup-faction",
        title: "Draft your faction",
        tags: "faction draft cards abilities difficulty starting influence resources units",
        html: `
          <p>Remove Faction Cards that require more players than you have, and Espionage factions if that expansion is not in play. Deal <strong>3 Faction Cards</strong> to each player; everyone keeps one and returns the other two.</p>
          <p>Then follow the setup printed on the front of your card:</p>
          <ul>
            <li><strong>Starting Influence</strong> — set your orange cube on that value.</li>
            <li><strong>Starting Resources</strong> — Lorium, Discovery Cards, Relic Cards, and any Habitats listed.</li>
            <li><strong>Starting Units</strong> — Speakers, Miners and Soldiers by quantity.</li>
          </ul>
          <div class="note"><b>First game.</b> It is fine to ignore Faction Abilities while everyone learns. Once comfortable, use the abilities on the back.</div>
        `
      },
      {
        id: "setup-placement",
        title: "Place your faction on the planet",
        tags: "starting terrain launcher deploy units adjacent habitat lakes mountains",
        html: `
          <ol class="steps">
            <li>Choose one of the <strong>six terrain types</strong> that nobody else has taken — usually the one nearest your seat.</li>
            <li>Place your <strong>Colony Ship Launcher</strong> in one of the inner spaces of that terrain.</li>
            <li>If your faction lists a Habitat as a starting resource, put a Control Flag on a Habitat of that type anywhere in your terrain and raise your Influence by its value.</li>
            <li>Place <strong>up to 3 starting Units</strong> in each space adjacent to your Launcher, and up to 3 in a space containing a Habitat you control.</li>
          </ol>
          <p>Nothing may start on a <strong>Lake</strong> or <strong>Mountain</strong>.</p>
        `
      },
      {
        id: "setup-first-player",
        title: "First player & the 2–3 player variant",
        tags: "first player token launch button variant two three player blueprints",
        html: `
          <p>Give the First Player Token — the clicky Launch Button — to the player <em>most like their faction character</em> in profession, personality, appearance or name.</p>
          <p><strong>2–3 player variant:</strong> each player starts with their own Blueprint <em>plus</em> one (or two) more already Acquired. Because there are fewer rivals, you will need to gain a Blueprint from each opponent more than once to finish all six Modules.</p>
        `
      }
    ]
  },

  {
    id: "turn",
    tag: "turn",
    chip: "Your Turn",
    title: "Your Turn",
    items: [
      {
        id: "turn-anatomy",
        title: "Cycles, rounds and turns",
        tags: "cycle round turn reset five 5 columns structure",
        html: `
          <ul>
            <li>A <strong>turn</strong> is one player performing all of their actions. That player is the <em>active player</em>.</li>
            <li>A <strong>round</strong> is every player taking one turn, starting with the First Player and going clockwise.</li>
            <li>A <strong>cycle</strong> is <strong>five rounds</strong> — five turns each.</li>
          </ul>
          <p>Your Command Board has five Command Columns, 001 to 005. Everyone uses the same column in the same round, starting at 001. So the whole table advances through the cycle together, and across five turns each player burns and plays 10 of their 10 cards.</p>
        `
      },
      {
        id: "turn-steps",
        title: "The seven steps, in order",
        tags: "turn sequence order steps reclaim burn play resolve bonus launch discard",
        html: `
          <ol class="steps">
            <li><strong>Reclaim a Command Card</strong> — optional, by discarding a Relic Card.</li>
            <li><strong>Burn a Command Card</strong> face down in the current column.</li>
            <li><strong>Play a Command Card</strong> face up on top of it.</li>
            <li><strong>Perform the Played Card's Actions</strong>, top section to bottom.</li>
            <li><strong>Perform a Bonus Action</strong> from the current column, matching an icon on your card.</li>
            <li><strong>Launch</strong> — only if your Colony Ship is complete.</li>
            <li><strong>All players discard surplus Resources.</strong></li>
          </ol>
          <div class="warn">Step 7 applies to <b>everyone</b>, at the end of <b>every</b> turn — not just the active player. If you lose Influence or gain prisoners on someone else's turn, you may have to discard immediately.</div>
        `
      },
      {
        id: "turn-reclaim",
        title: "1 · Reclaim a Command Card",
        tags: "reclaim relic discard return hand card",
        html: `
          <p>At the start of your turn you may <strong>discard one Relic Card</strong> (active or inactive) to return any one of your Burned or Played Command Cards to your hand. You can play it this turn or later.</p>
          <ul>
            <li>Only one Relic may be discarded this way per turn.</li>
            <li>If you already hold all 10 Command Cards, skip this step.</li>
          </ul>
          <p>This is the most overlooked line on the board. As the endgame closes, buying one key card back is often worth more than any Relic in your hand.</p>
        `
      },
      {
        id: "turn-burn-play",
        title: "2 & 3 · Burn and Play",
        tags: "burn play facedown column slot hand planning",
        html: `
          <p><strong>Burn:</strong> choose a card from your hand and place it <em>face down</em> in the current Command Column, above your Command Board. It does nothing. You may look at your own Burned cards at any time, but never show them.</p>
          <p><strong>Play:</strong> choose a second card from your hand and place it <em>face up</em> directly on top of the Burned card, in the same column.</p>
          <p>Both cards are now locked away until the end of the cycle. With 10 cards and 5 turns you will always have exactly 2 cards left in hand on the final turn — one to burn, one to play. Plan the order of your cards several turns ahead; the burn is a real cost, not a formality.</p>
        `
      },
      {
        id: "turn-resolve",
        title: "4 · Resolve the Played Card",
        tags: "sections actions gear icon top bottom tactic unit unlocked",
        html: `
          <p>A Command Card is divided into <strong>Sections</strong>, each holding one or more <strong>Actions</strong> marked with a gear icon. Work from the top section down; you may skip any action with no effect.</p>
          <p><strong>Tactic cards</strong> (Recruit, Upgrade, Battle, Negotiate): you may perform <strong>one action from each section</strong>, once each.</p>
          <p><strong>Unit cards</strong> (Soldiers, Miners, Speakers, Powermechs, Harvesters, Colony Ship): <strong>every Unlocked Unit of that type</strong> may perform one action from each section.</p>
          <ul>
            <li>If a section has one action, each Unit may perform it, one at a time, in any order you like.</li>
            <li>If a section has two actions, each Unit picks either one — Units do not have to match.</li>
            <li>All of your Units must finish (or decline) the current section before you move to the next.</li>
          </ul>
        `
      },
      {
        id: "turn-bonus",
        title: "5 · Perform a Bonus Action",
        tags: "bonus action icon column colour grey red blue green purple",
        html: `
          <p>After resolving your card, perform <strong>one Bonus Action from the current column</strong>. Its colour must match one of the Bonus Action icons along the bottom of the card you played.</p>
          <p>Every card carries the <span class="k">Grey</span> icon, and the grey section offers four options — pick only one. Columns get steadily more powerful from left to right, so a turn later in the cycle gives you a better bonus for the same card.</p>
        `
      },
      {
        id: "turn-launch-step",
        title: "6 · Launch",
        tags: "launch end of turn complete modules humanity die",
        html: `
          <p>At the end of your turn, if all 6 Modules are built, you may attempt to Launch.</p>
          <ul>
            <li><strong>Nobody left behind</strong> — the Launch succeeds automatically. You win.</li>
            <li><strong>Anyone left behind</strong> — roll the Humanity Die. Meet or beat the number of stranded Units and you launch; fail and you may try again next turn.</li>
          </ul>
          <p>Full detail in <a href="#launching">Launching</a>.</p>
        `
      },
      {
        id: "turn-discard",
        title: "7 · All players discard surplus",
        tags: "discard limits hand size lorium relic captured holding capacity five",
        html: `
          <p>Resource limits are <strong>infinite during a turn</strong> and enforced at the end of every turn. Reduce to:</p>
          <ul>
            <li><strong>Discovery Cards:</strong> hand limit of 5</li>
            <li><strong>Relic Cards:</strong> 5 total, of which at most 2 Active</li>
            <li><strong>Lorium:</strong> your storage capacity (set by Influence)</li>
            <li><strong>Captured Units:</strong> your Holding Capacity (open Holding Cells)</li>
          </ul>
          <p>Remember this hits all players on all turns.</p>
        `
      },
      {
        id: "turn-reset",
        title: "Reset & the First Player Marker",
        tags: "reset cycle end first player marker initiative seize",
        html: `
          <p>After five rounds, every player picks up all Burned and Played Command Cards and returns them to hand. That is the <strong>Reset</strong>, and a new cycle begins.</p>
          <p><strong>First Player Marker:</strong> it only changes hands when someone deliberately takes it — via the Negotiate <em>Initiative</em> action, the dedicated green Bonus Action, or another effect. It may move around several times in a cycle, but it is only ever <em>evaluated at the start of a cycle</em>. Whoever holds it then is First Player for all five rounds of that cycle, even if they lose the marker midway.</p>
          <div class="note"><b>Why it matters.</b> Games rarely run past three cycles, so the marker may change hands only once or twice. Grabbing it just before a cycle ends can mean acting first in the final race to launch.</div>
        `
      }
    ]
  }
];
