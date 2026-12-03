/* Rules entries condensed from the Cysmic Rulebook v1.0 (October 2025).
   Every entry cites the rulebook page(s) it comes from. "Rulebook tip" and
   "Designer's note" boxes quote advice printed in the rulebook itself. */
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
        page: "05, 36",
        tags: "victory win launch objective humanity die complete modules evacuate",
        html: `
          <p>There are <strong>no victory points</strong>. The first player to successfully <span class="k">Launch</span> their completed Colony Ship is the winner.</p>
          <p>To win you must have a completed Colony Ship with <strong>all 6 Modules</strong> constructed, Evacuate all of your Units to your Reserve, and be able to Launch at the end of your turn.</p>
          <p>If some of your Units are still on the planet or captured by opponents, you may roll the <strong>Humanity Die</strong> to see if your conscience will allow you to leave those Units behind. Doing so has consequences in future games (see Echoes of Humanity).</p>
        `
      },
      {
        id: "complete-objective",
        title: "How do you complete the objective?",
        page: "05",
        tags: "strategy basics soldiers miners speakers colony ship overview blueprints lorium influence",
        html: `
          <ol class="steps">
            <li>Use your <strong>Soldiers and Powermechs</strong> to attack and capture enemy Units. Return them to their Factions for the Blueprints required to build your Colony Ship.</li>
            <li>Use <strong>Miners and Harvesters</strong> to mine Lorium crystals and search for Discoveries across the planet surface. Use the Lorium to build Colony Ship Modules and Upgrade Troops to Vehicles.</li>
            <li>Use <strong>Speakers</strong> to gain Influence over populated areas to increase your Lorium storage and Recruit more Troops.</li>
            <li>Use your <strong>Colony Ship</strong> to construct Modules and Evacuate your Units so you can be the first one to Launch.</li>
          </ol>
        `
      },
      {
        id: "obstacles",
        title: "Obstacles: human vs. human, human vs. nature",
        page: "05",
        tags: "obstacles conflict offense defensive passive planet collapse fracture",
        html: `
          <p><strong>Human vs. Human:</strong> players fight each other for Resources and take each other's Units as prisoners, using Captured Units as leverage to gain Colony Ship Module Blueprints. The rulebook warns: be prepared to go on the offense — defensive measures and passive tactics will typically end in doom.</p>
          <p><strong>Human vs. Nature:</strong> as the planet destabilizes, the landscape collapses around you. The longer you play, the more accelerated the planet's instability becomes. Try to avoid terrain collapses and Fracture events.</p>
        `
      },
      {
        id: "game-length",
        title: "Game length",
        page: "01, 15",
        tags: "length time rounds cycles minutes per player how long",
        html: `
          <p>The box cover lists <strong>1–6 players</strong>, <strong>20 minutes per player</strong>, ages <strong>14+</strong>.</p>
          <div class="note"><b>Designer's note.</b> A typical game lasts around <strong>6–8 rounds</strong> (less than 2 cycles) for 1–3 players, and as many as <strong>9–13 rounds</strong> (2–3 cycles) for 4–6 players.</div>
        `
      }
    ]
  },

  {
    id: "setup",
    tag: "setup",
    chip: "Setup",
    title: "Setup (Competitive Mode)",
    items: [
      {
        id: "setup-board",
        title: "Build the planet",
        page: "10",
        tags: "board setup hexes edge pieces colony city tiles",
        html: `
          <ol class="steps">
            <li>Unfold the Planet Game Board in the center of the table with the hexes side face up.</li>
            <li>Place the <strong>6 Planet Game Board Edge pieces</strong> on top of the board, connected together, each covering the same art as printed on the board.</li>
            <li>Place the <strong>Colony City</strong> hex tile in the center space.</li>
          </ol>
        `
      },
      {
        id: "setup-terrain",
        title: "Lay the terrain hex tiles",
        page: "10",
        tags: "terrain stacks wetlands tundra savannah rocky forest desert 21 tiles ring placement 126",
        html: `
          <p>Separate the remaining <strong>126 terrain hex tiles</strong> into 6 stacks of 21, by the terrain type printed on their backs: <span class="k">Wetlands</span> <span class="k">Tundra</span> <span class="k">Savannah</span> <span class="k">Rocky</span> <span class="k">Forest</span> <span class="k">Desert</span>.</p>
          <ol class="steps">
            <li>Shuffle each stack of 21 face down.</li>
            <li>Per stack, randomly place <strong>6 tiles face up</strong> in the 6 edge spaces that match that terrain type on the planet edges.</li>
            <li>Moving inward, randomly place <strong>5</strong> more against the prior tiles. Continue placing 1 less tile in each row until you place the final tile against the Colony City tile.</li>
            <li>Do the same for all 6 terrain types until all 126 tiles are placed face up.</li>
          </ol>
        `
      },
      {
        id: "setup-mountains-habitats",
        title: "Mountains and Habitats",
        page: "10",
        tags: "mountains habitat camp outpost settlement colony city value 1 2 3 5 buildings pipes 18 37",
        html: `
          <p><strong>18 Mountain miniatures:</strong> each terrain type has a dominant terrain color. Find the 3 mountains sharing that color and place them on the 3 Mountain hex tiles in that terrain. Repeat for all 6 terrain types.</p>
          <p><strong>37 Habitat miniatures:</strong> each terrain type has <strong>3 Camps, 2 Outposts and 1 Settlement</strong> — place each on its matching space. Place the <strong>1 Colony City</strong> Habitat on the Colony City space in the center.</p>
          <p>A Habitat's value and type can be identified by its height and the number of pipes on the structure. The shortest building with 1 pipe is the Camp (value 1).</p>
        `
      },
      {
        id: "setup-cysmograph",
        title: "Cysmograph and Fracture Bag",
        page: "10",
        tags: "cysmograph tremor tokens track fracture zone player count stack bag 42",
        html: `
          <p>Place the Cysmograph Board against the edge of the Planet Game Board for easy reach.</p>
          <p>Place <strong>one Tremor Token on each numbered space higher than the current player count</strong>. Then stack the remaining Tremor Tokens together on the space matching the player count.</p>
          <div class="note"><b>Example — 4 players.</b> One Tremor Token on the 6 space, one on the 5 space, and the 6 remaining tokens in a single stack on the 4 space.</div>
          <p>Place all <strong>42 Fracture Tokens</strong> inside the Fracture Bag and place the bag near the Cysmograph Board.</p>
        `
      },
      {
        id: "setup-decks",
        title: "Decks and supplies",
        page: "11",
        tags: "discovery relic cards deck 111 54 molten core espionage lorium tokens dice markers supply",
        html: `
          <ul>
            <li><strong>Discovery Cards:</strong> shuffle all 111 Discovery Cards to form the face-down Discovery Deck. For your first game you may remove the 40 cards with the Molten Core symbol, but it is recommended to play with them. This includes the 12 Planetary Event Discovery Cards. Remove the 6 cards with the Espionage symbol unless using the Espionage Expansion.</li>
            <li><strong>Relic Cards:</strong> shuffle all 54 Relic Cards to form the face-down Relic Deck. For your first game you may remove the 6 Molten Core cards, but it is recommended to play with them. Remove the 1 Espionage card unless playing with the Espionage Expansion.</li>
            <li><strong>Within reach of all players:</strong> Relic Tokens, Lorium Tokens, Combat Markers, Support Combat Dice, Military Combat Dice, Attacker Strike Dice, Defender Strike Dice, and the Humanity Die.</li>
          </ul>
          <p class="fine">The component list on page 06 shows "Discovery Cards (x99)"; the setup step on page 11 says 111. Both are quoted as printed.</p>
        `
      },
      {
        id: "setup-player",
        title: "What each player takes",
        page: "12",
        tags: "components command board construction board blueprint tokens influence cube miniatures control flags player aid",
        html: `
          <ul>
            <li>1 <strong>Command Board</strong> (Competitive/Euro-Mode side) and 1 <strong>Construction Board</strong></li>
            <li><strong>10 Command Cards</strong> (remove the Espionage Negotiate card)</li>
            <li><strong>6 Blueprint Tokens</strong> (1 of each color), 1 <strong>orange Influence Cube</strong>, 1 Competitive Player Aid</li>
            <li>Miniatures in your player color: 1 Colony Ship Launcher, 6 Colony Ship Modules, <strong>10 Soldiers</strong>, <strong>6 Miners</strong>, <strong>5 Speakers</strong>, <strong>2 Powermechs</strong>, <strong>2 Harvesters</strong>, <strong>7 Control Flags</strong></li>
          </ul>
          <div class="note"><b>Designer's note.</b> Leave room above your Command Board to place Command Cards along the top of the board during play.</div>
          <p>Place the orange Influence Cube on the <strong>1</strong> space at the bottom of the Influence Track (your Faction then sets your Starting Influence).</p>
        `
      },
      {
        id: "setup-blueprints",
        title: "Set your Blueprint Tokens",
        page: "12",
        tags: "blueprint missing acquired token colours red x construction board module activated",
        html: `
          <p>Place the Blueprint Tokens with the <span class="k">Missing</span> side (Red X) face up in each slot matching their name and color, on the <strong>right side</strong> of the slot (covering the green Module Activated icon). Then:</p>
          <ul>
            <li>Flip the token matching <strong>your player color</strong> to its <span class="k">Acquired</span> side.</li>
            <li>Flip the tokens matching player colors <strong>not in play</strong> to their Acquired side.</li>
          </ul>
          <p>When set up correctly, each player sees a Red X on each Blueprint Token whose color matches an opposing player color in the game.</p>
          <div class="note"><b>Example.</b> In a 4-player game with blue, grey, yellow and purple in play, every player shows their own color plus orange and green as Acquired.</div>
        `
      },
      {
        id: "setup-faction",
        title: "Select your Faction",
        page: "12",
        tags: "faction draft cards abilities difficulty starting influence resources units minimum player count",
        html: `
          <ol class="steps">
            <li>Return Faction Cards with the Espionage symbol (upper right) to the box.</li>
            <li>Return Faction Cards requiring a minimum player count higher than the current number of players.</li>
            <li>From those remaining, give each player <strong>3 Faction Cards</strong>. Each player selects one and returns the other two.</li>
            <li>Each player follows the unique setup on the front of their Faction Card: <strong>Starting Influence</strong> (set your cube to that value), <strong>Starting Resources</strong> (Lorium, Discovery Cards, Relic Cards as indicated; Habitats — see placement), <strong>Starting Units</strong> (the three Troop types, by quantity).</li>
          </ol>
          <div class="note"><b>Designer's note.</b> For your first game you may ignore Faction Abilities depending on your comfort level. Once familiar, use the Abilities on the back. Be mindful of the Faction Difficulty.</div>
          <p>If playing with Planetary Event Discovery Cards, return any drawn during setup to the deck and draw replacements, then reshuffle.</p>
        `
      },
      {
        id: "setup-placement",
        title: "Place your Faction on the planet",
        page: "12",
        tags: "starting terrain launcher deploy units adjacent habitat lakes mountains inner spaces",
        html: `
          <p>Place your Colony Ship Launcher and Starting Units in spaces that are <strong>not Lakes or Mountains</strong>.</p>
          <ol class="steps">
            <li>Select one of the 6 terrain types not chosen by another player (typically closest to your seat, but you may choose any).</li>
            <li>Place your <strong>Colony Ship Launcher</strong> in one of the inner 6 spaces within that terrain.</li>
            <li>If your Faction lists a Habitat as a Starting Resource, place a Control Flag on a Habitat of that type anywhere within your starting terrain and increase your Influence by its value.</li>
            <li>Place <strong>up to 3 starting Units</strong> in each space adjacent to your Launcher. You may also place up to 3 Units in the same space as a Habitat with your Control Flag.</li>
          </ol>
        `
      },
      {
        id: "setup-first-player",
        title: "First Player",
        page: "12",
        tags: "first player token launch button",
        html: `
          <p>Give the First Player Token (the Launch Button) to the player who is <strong>most like their Faction character</strong> (e.g., profession, personality, appearance, name).</p>
        `
      },
      {
        id: "setup-variant",
        title: "2/3-player variant setup",
        page: "13, 34",
        tags: "variant two three player blueprints longer interactive",
        html: `
          <p>For a longer, more interactive game at smaller player counts:</p>
          <ul>
            <li><strong>3 players:</strong> each player may start with their own color Blueprint and <strong>one</strong> additional Blueprint Token Acquired side up.</li>
            <li><strong>2 players:</strong> each player may start with their own color Blueprint and <strong>one (or two)</strong> additional Blueprint Tokens Acquired side up.</li>
          </ul>
          <p>Each player obtains each Blueprint from their opponents using normal methods but will need to gain a Blueprint from each opponent more than once. When a player can gain more than one Blueprint from a single Faction:</p>
          <ul>
            <li>Each time you trade Captured Units with that Faction, you may choose only one of those Blueprints.</li>
            <li>Each time you Cyber Attack that Faction, you gain only one Blueprint that matches ANY of your Combat Die results.</li>
          </ul>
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
        title: "Turns, rounds and cycles",
        page: "14, 15",
        tags: "cycle round turn reset five 5 columns structure active player",
        html: `
          <ul>
            <li>A <strong>turn</strong> is when a player performs all of their Actions. The player taking their turn is the <em>active player</em>.</li>
            <li>A <strong>round</strong> consists of each player performing one turn. The First Player goes first, then clockwise.</li>
            <li>A <strong>cycle</strong> consists of <strong>five rounds</strong>. Players take five turns during a single cycle.</li>
          </ul>
          <p>Your Command Board has five Command Columns, numbered 001 to 005. Your first turn uses Column 001, progressing to 005. The same Command Column is current for all players during a round.</p>
          <p>Each turn you Burn one card and Play one card. After three turns you have used 6 of your 10 cards; on your fifth and final turn of the cycle you have only 2 left — one must be Burned and the other Played.</p>
        `
      },
      {
        id: "turn-steps",
        title: "The seven steps, in order",
        page: "16, 60",
        tags: "turn sequence order steps reclaim burn play resolve bonus launch discard",
        html: `
          <ol class="steps">
            <li><strong>Reclaim a Command Card</strong> (optional)</li>
            <li><strong>Burn a Command Card</strong></li>
            <li><strong>Play a Command Card</strong></li>
            <li><strong>Perform Command Card Actions</strong></li>
            <li><strong>Perform a Bonus Action</strong></li>
            <li><strong>Launch</strong> (requires completed Colony Ship)</li>
            <li><strong>All Players Discard Surplus Resources</strong></li>
          </ol>
        `
      },
      {
        id: "turn-reclaim",
        title: "1 · Reclaim a Command Card",
        page: "15, 16",
        tags: "reclaim relic discard return hand card",
        html: `
          <p>At the start of your turn, you may discard <strong>one</strong> of your active or inactive <strong>Relic Cards</strong> to return one of your Burned or Played Command Cards to your hand. You may Burn or Play that card this turn or on any later turn.</p>
          <ul>
            <li>You cannot discard more than one Relic Card during this step.</li>
            <li>If you already have 10 Command Cards in your hand, skip this step.</li>
          </ul>
          <p>The rulebook calls this "an often-overlooked option available to all players at the start of their turns."</p>
        `
      },
      {
        id: "turn-burn-play",
        title: "2 & 3 · Burn and Play",
        page: "14, 16",
        tags: "burn play facedown column slot hand planning",
        html: `
          <p><strong>Burn:</strong> select one Command Card from your hand and place it <em>face down</em> in the current Command Column, in the Command Card Slot above your Command Board. It has no effect. You cannot show your Burned cards to any opponent; you may look at your own at any time.</p>
          <p><strong>Play:</strong> select one Command Card from your hand and place it <em>face up</em> on top of the card you just Burned, in the same Column.</p>
          <div class="note"><b>Designer's note.</b> Burned and Played cards are not available for future turns once placed in a Command Card Slot. Planning ahead is essential.</div>
        `
      },
      {
        id: "turn-resolve",
        title: "4 · Perform Command Card Actions",
        page: "16",
        tags: "sections actions gear icon top bottom tactic unit unlocked resolve skip tremor",
        html: `
          <p>A Command Card is divided into <strong>Sections</strong>, each with one or more Actions marked with a gear icon. In general, you may perform one Action from each Section, top to bottom. This is called <em>resolving</em> your Command Card.</p>
          <p><strong>Tactic Command Card</strong> (Recruit, Upgrade, Battle, Negotiate):</p>
          <ul>
            <li>Start with the topmost Section and proceed downward.</li>
            <li>You may perform one Action from each Section.</li>
            <li>You may choose to not perform any or all of the Actions.</li>
          </ul>
          <p><strong>Unit Command Card</strong> (Soldiers, Miners, Speakers, Powermechs, Harvesters, Colony Ship):</p>
          <ul>
            <li>Each of your <strong>Unlocked</strong> Units of the card's type may perform one Action from each Section.</li>
            <li>One Action in a Section: each Unit may perform it, one at a time, in any order you choose.</li>
            <li>Two Actions in a Section: each Unit may perform either one, regardless of what the others chose.</li>
            <li>Each Unit performing an Action with a Tremor icon triggers a separate Tremor.</li>
            <li>Units may skip a Section. All of your Unlocked Units of that type must perform — or decline — an Action from the current Section before you proceed to the next.</li>
          </ul>
        `
      },
      {
        id: "turn-bonus",
        title: "5 · Perform a Bonus Action",
        page: "15, 17",
        tags: "bonus action icon column colour grey 29 six options",
        html: `
          <p>After resolving your Played Command Card, you may perform <strong>one Bonus Action from the current Command Column</strong>. Its icon must match one of the Bonus Action Icons on the bottom of your Played Command Card.</p>
          <ul>
            <li>Your Command Board has <strong>29 unique Bonus Actions</strong>. Each Column has 6 options: 5 uniquely-colored Bonus Actions and one Grey section containing 4 Bonus Actions repeated in all 5 Columns.</li>
            <li>Every Command Card includes the Grey Bonus Action Icon. If you select Grey, you must choose only <strong>one</strong> of the four options.</li>
            <li>Bonus Actions become gradually more powerful from left to right across the board.</li>
          </ul>
          <p>See the <a href="#sec-bonus">Bonus Action reference</a>.</p>
        `
      },
      {
        id: "turn-launch-step",
        title: "6 · Launch",
        page: "17",
        tags: "launch end of turn complete modules humanity die",
        html: `
          <p>At the end of your turn, if your Colony Ship is completed (all 6 Modules constructed), you may attempt to Launch:</p>
          <ul>
            <li>If none of your Units are being left behind, the Launch automatically succeeds, and you win.</li>
            <li>If any are being left behind, you may roll the Humanity Die. If you succeed, you win. Otherwise you may try again on future turns.</li>
          </ul>
          <p>See <a href="#sec-launching">Launching</a>.</p>
        `
      },
      {
        id: "turn-discard",
        title: "7 · All players discard surplus",
        page: "17",
        tags: "discard limits hand size lorium relic captured holding capacity five",
        html: `
          <p>All Resource limits are infinite during any player's turn, but at the end of <strong>each</strong> player's turn, <strong>all</strong> players must discard what they cannot store or hold:</p>
          <ul>
            <li><strong>Discovery Cards:</strong> down to your hand limit of 5.</li>
            <li><strong>Relic Cards:</strong> down to your total limit of 5 (at most 2 Active).</li>
            <li><strong>Lorium:</strong> down to your storage capacity.</li>
            <li><strong>Captured Units:</strong> down to your Holding Capacity.</li>
          </ul>
          <div class="note"><b>Designer's note.</b> You may need to discard surplus at the end of an opponent's turn if you lose Influence, gain cards, gain Lorium, or gain Captured Units that you cannot hold.</div>
        `
      },
      {
        id: "turn-reset",
        title: "Reset",
        page: "17",
        tags: "reset cycle end return cards hand",
        html: `
          <p>The current cycle ends when 5 rounds are over (every player has had 5 turns). All players then <strong>Reset</strong>: pick up all Burned and Played Command Cards and return them to your hand, so each player has all 10 again. A new cycle begins.</p>
          <p>A Reset is the only action that happens outside of a player's turn.</p>
        `
      },
      {
        id: "turn-first-player",
        title: "First Player Marker",
        page: "15, 17",
        tags: "first player marker initiative seize launch button cycle",
        html: `
          <p>Possession of the First Player Marker does not change unless another player deliberately seizes it — via the <strong>Initiative</strong> action on the Negotiate Command Card, the dedicated <strong>Green Bonus Action</strong>, or another game effect. Its new owner immediately places it in front of them.</p>
          <p>It may change owners several times during a cycle, but it is only <strong>evaluated at the start of a new cycle</strong>: whoever possesses it then becomes First Player, and stays First Player for all five rounds of that cycle even if they lose the marker.</p>
          <div class="note"><b>Rulebook note.</b> Because games don't usually last longer than three cycles, the First Player might only change once or twice. The marker could be crucial to claim at the right time, so you can act before your opponents as the game nears its conclusion.</div>
        `
      }
    ]
  }
];
