window.CYSMIC_SECTIONS = (window.CYSMIC_SECTIONS || []).concat([
  {
    id: "cyber",
    tag: "cyber",
    chip: "Cyber Attack",
    title: "Cyber Attack",
    items: [
      {
        id: "cyb-rules",
        title: "When and who can Cyber Attack",
        page: "31",
        tags: "cyber attack hack target value adjacent colony ship troop vehicle negotiate red bonus",
        html: `
          <p>A less confrontational (and more difficult) way to gain a Blueprint: hack an opponent's Colony Ship. A Cyber Attack can only gain the Blueprint matching the targeted player's color, and unlike trading Captured Units, it can fail.</p>
          <p><strong>You can Cyber Attack when you:</strong> play the Negotiate Command Card, use the Cyber Attack Red Bonus Action, or perform certain game effects.</p>
          <p><strong>Requirements:</strong></p>
          <ul>
            <li>Only Troops and Vehicles can Cyber Attack.</li>
            <li>The Unit must be Unlocked and adjacent to an enemy Colony Ship.</li>
            <li>Each Faction's Blueprint has a Cyber Attack Target Value, shown in that Faction's color Blueprint Slot (e.g., Crew Bridge = 1, Warp Drive = 6).</li>
          </ul>
        `
      },
      {
        id: "cyb-procedure",
        title: "Procedure and results",
        page: "31",
        tags: "cyber attack procedure roll combat dice target value discovery cards success failure",
        html: `
          <ol class="steps">
            <li>Choose one Unlocked Troop or Vehicle adjacent to an enemy Colony Ship whose Blueprint you do not yet possess.</li>
            <li>Find the Target Value of the Blueprint matching that enemy Faction's color.</li>
            <li>Roll the Unit's Combat Die or Dice (per its Combat Attribute). <strong>Do not roll a Strike Die.</strong></li>
            <li>Starting with the Cyber Attacker, both players may play Discovery Cards to modify a single Combat Die at a time, alternating (exactly as in a Strike). With multiple Dice, each player may modify each Die. Once the player being attacked passes, no more cards may be played.</li>
            <li>If at least one Combat Die <strong>equals</strong> the Target Value, the Cyber Attack succeeds.</li>
          </ol>
          <p><strong>Success:</strong> gain that Faction's Blueprint; flip its token to Acquired. <strong>Failure:</strong> the same Unit cannot attempt more than one Cyber Attack during the same Action, but may try again on a future turn.</p>
          <div class="note"><b>Example.</b> Negotiate allows up to 3 attempts with 3 different Units. A Powermech rolls 4 Military Combat Dice, giving four chances to match the Target Value.</div>
        `
      }
    ]
  },

  {
    id: "resources",
    tag: "resources",
    chip: "Resources",
    title: "Resources",
    items: [
      {
        id: "res-what",
        title: "What counts as a Resource",
        page: "32",
        tags: "resources lorium discovery relic captured habitat control not resources blueprints espionage",
        html: `
          <p>The Resources are: <strong>Lorium Crystals, Discovery Cards, Relic Cards, Captured Units, Habitat Control.</strong></p>
          <p>Resources may be traded or spent when rules allow. If a rule specifies a Resource type (e.g., "Pay 2 Lorium"), only that type may be used.</p>
          <div class="warn"><b>Not Resources:</b> Blueprints, constructed Modules, the Units belonging to you, and Espionage Cards. These cannot be traded or spent.</div>
          <p>All Resource limits and storage capacities are infinite during any player's turn, but all players discard their own excess at the end of each turn.</p>
        `
      },
      {
        id: "res-lorium",
        title: "Lorium Crystals",
        page: "32",
        tags: "lorium mine harvest storage capacity influence tokens supply",
        html: `
          <p>Each Lorium Token equals one Lorium. The supply is considered infinite (use substitutes if it runs out).</p>
          <ul>
            <li><strong>Gaining:</strong> most often through Miner or Harvester actions, taken from the supply.</li>
            <li><strong>Spending:</strong> required to construct Colony Ship Modules and Vehicles; returned to the supply.</li>
            <li><strong>Storage:</strong> fill your Lorium Track from the bottom up; remove spent Lorium from the top down. At the end of each player's turn, discard Lorium above your storage limit.</li>
            <li>Your Influence sets capacity: the first orange line above your Influence Cube marks your maximum. Losing Influence into a lower section lowers capacity.</li>
          </ul>
        `
      },
      {
        id: "res-discovery",
        title: "Discovery Cards",
        page: "32",
        tags: "discovery cards modifier ability action reaction reward hand limit five",
        html: `
          <p>Discovery Cards can be played for <strong>one</strong> of three options, then discarded face up beside the deck:</p>
          <ul>
            <li><strong>Combat Die Modifier</strong> (number in the upper right corner): modify one Die during Combat or a Cyber Attack.</li>
            <li><strong>Card Ability:</strong> <em>Action</em> (grey) — play during your Play a Discovery Card Grey Bonus Action; <em>Reaction</em> (green) — play immediately when its condition is met, even on another player's turn.</li>
            <li><strong>Rewards</strong> (icons on the bottom): gain them during your Play a Discovery Card Grey Bonus Action.</li>
          </ul>
          <p><strong>Rewards:</strong> "AND" — take both. "OR" — take one side. Bonus Actions — perform one Bonus Action in ANY Column matching the printed icon(s). Items — gain the shown Lorium, Relic Cards or Discovery Cards. Habitats — take control of ANY neutral or enemy-controlled Habitat of the depicted value. Units — Deploy the Unit(s) shown at no cost to your Deploy Locations.</p>
          <p>Draw from the top of the deck when gained; reshuffle the discard pile if the deck is empty. <strong>Hand limit: 5</strong> at the end of each turn.</p>
        `
      },
      {
        id: "res-relic",
        title: "Relic Cards",
        page: "33",
        tags: "relic cards activate slots two active five total draw two keep one",
        html: `
          <p>Relic Cards provide persistent abilities. If the deck is empty, reshuffle the discard pile.</p>
          <ul>
            <li><strong>Gaining:</strong> when picking up a Relic Token, or when an effect says to gain a Relic Card: draw two, keep one, discard the other.</li>
            <li><strong>Activating:</strong> you may Activate a Relic from your hand at any time during your turn, or immediately upon gaining it (even on another player's turn), by placing it face up in an available Relic Slot. If both slots are full, you may discard one of your Active Relics to make way.</li>
            <li>Relics in slots are Active; their effects cannot be voluntarily switched off. Relics in your hand are Inactive.</li>
            <li><strong>Limits</strong> at the end of each turn: 5 Relic Cards total, of which at most 2 Active.</li>
          </ul>
        `
      },
      {
        id: "res-captured",
        title: "Captured Units",
        page: "33, 34",
        tags: "captured prisoners holding cells capacity trade blueprint troops vehicle six rescue steal",
        html: `
          <p>When you defeat an opponent's Troop or Vehicle in Combat (or by effects), place it in one of your <strong>Holding Cells</strong> without a Constructed Module, on the left edge of your Construction Board.</p>
          <ul>
            <li><strong>6 Holding Cells</strong>; each holds up to 2 Troops or exactly 1 Vehicle.</li>
            <li>Holding Cells next to constructed Modules close permanently.</li>
            <li>You may rearrange Captured Units between your cells at any time; any color may go in any open cell.</li>
            <li><strong>Trading:</strong> exchange 2 Troops or 1 Vehicle to their owner for that opponent's Blueprint. Traded Units return to their owner's Reserve.</li>
            <li><strong>Rescued</strong> Units return to their owner's Reserve. <strong>Stolen</strong> Units go to the new captor's Holding Area.</li>
            <li>During any turn your Holding Capacity is infinite. At the end of each turn, return your choice of surplus Units to their owners' Reserves. If all your cells are closed, discard all Captured Units at the end of each turn.</li>
          </ul>
        `
      },
      {
        id: "res-habitat-resource",
        title: "Habitat Control as a Resource",
        page: "33",
        tags: "habitat control resource trade spend pay influence",
        html: `
          <p>Control over a single Habitat counts as one Resource regardless of its Influence value. It may be traded or spent only when an Action or effect allows Resources to be traded or spent.</p>
          <ul>
            <li><strong>Trading:</strong> both players agree which Habitat is exchanged; update Control Flags and Influence immediately.</li>
            <li><strong>Paying:</strong> choose any Habitat you control (no negotiation). Remove your flag and update Influence immediately. This may decrease your Lorium storage capacity.</li>
          </ul>
        `
      }
    ]
  },

  {
    id: "construction",
    tag: "construction",
    chip: "Building",
    title: "Construction Board & Modules",
    items: [
      {
        id: "con-board",
        title: "The Construction Board",
        page: "09, 34",
        tags: "construction board influence track lorium relic slots holding cells blueprints",
        html: `
          <p>Tracks your Faction's core resources (other than Discovery Cards):</p>
          <ul>
            <li><strong>Planetary Influence Track</strong> — starts at your Faction's Starting Influence.</li>
            <li><strong>Lorium Storage Track</strong> — place tokens from the bottom-most empty space; capacity set by Influence (any amount at 21+).</li>
            <li><strong>Relic Card Slots</strong> — two, on the right edge.</li>
            <li><strong>Captured Unit capacity</strong> — each Blueprint Slot doubles as a Holding Cell until its Module is constructed.</li>
            <li><strong>Blueprint Tokens</strong> — in their 6 matching slots, showing Acquired or Missing.</li>
          </ul>
        `
      },
      {
        id: "con-blueprints",
        title: "Gaining Blueprints",
        page: "34",
        tags: "blueprints missing acquired trade captured cyber attack refuse",
        html: `
          <p>You must possess all 6 Blueprints to fully construct your Colony Ship. Gain the Missing ones in any order:</p>
          <ol class="steps">
            <li><strong>Return Captured Units:</strong> return 2 captured Troops or 1 captured Vehicle to a Faction for their color Blueprint. The Units must belong to that Faction. This cannot be refused. Trading one Faction's Units to another Faction may be done during Resource Trading or via other effects.</li>
            <li><strong>Cyber Attack:</strong> hack an enemy Colony Ship's database. Each Blueprint's Target Value is shown in the middle of its Blueprint Slot.</li>
          </ol>
          <p>When you gain a Blueprint, flip its token to the Acquired side. You now know how to construct that Module.</p>
        `
      },
      {
        id: "con-cost",
        title: "Module construction cost",
        page: "35",
        tags: "construction cost lorium influence recall troops overpay exact vehicles",
        html: `
          <p>A Module can be constructed only if you possess its Blueprint and can pay its Construction Cost (shown at the bottom of its Blueprint Slot):</p>
          <ul>
            <li><strong>Lorium cost</strong> — paid from your Lorium Storage.</li>
            <li><strong>Influence cost</strong> — paid by <strong>Recalling</strong> Unlocked Troops from the planet to your Reserve, whose combined Cost equals (or, if necessary, exceeds) it.</li>
          </ul>
          <p><strong>Recall rules:</strong> Recall only as many Troops as necessary. If you can pay exactly, you must. Otherwise exceed the cost by as little as possible. Only Troops may be Recalled — Vehicles cannot pay for Module construction.</p>
          <div class="note"><b>Example.</b> Influence cost 2, with only an Unlocked Soldier (1) and Miner (3): Recall the Miner and overpay. With two Soldiers (1+1) and a Speaker (2), Recall either the two Soldiers or the Speaker.</div>
        `
      },
      {
        id: "con-methods",
        title: "Manual vs Robotic Construction",
        page: "35",
        tags: "manual robotic construction grey bonus colony ship card ignore influence",
        html: `
          <p>Modules whose Blueprints you possess are <strong>Blueprinted Modules</strong>. Construct them in any order.</p>
          <table class="table">
            <tr><th>Method</th><th>How</th></tr>
            <tr><td>Manual</td><td>The Manually Construct One Module Grey Bonus Action, or game effects. Spend Lorium <em>and</em> Recall Troops for the Influence cost. One Module per action unless stated.</td></tr>
            <tr><td>Robotic</td><td>The Robotic Construction action on the Colony Ship Command Card, or other effects. Spend <strong>Lorium only</strong> (ignore Influence cost). As many Modules as you can afford unless stated.</td></tr>
          </table>
        `
      },
      {
        id: "con-placement",
        title: "Placing a Module",
        page: "35",
        tags: "placement slot holding cell closes miniature launcher green icon",
        html: `
          <ol class="steps">
            <li>Slide its Blueprint Token to the left side of its slot, revealing the green Module Activated icon (and covering the Holding Capacity icon, which closes a Holding Cell).</li>
            <li>Place the Module miniature into its slot on your Launcher.</li>
          </ol>
          <p>When Holding Cells close, you may be forced to discard surplus Captured Units at the end of your turn. When all 6 Modules are constructed, you may attempt to Launch.</p>
        `
      }
    ]
  },

  {
    id: "launching",
    tag: "launching",
    chip: "Launch",
    title: "Launching & Winning",
    items: [
      {
        id: "launch-requirements",
        title: "Launch requirements",
        page: "36",
        tags: "launch requirements six modules devastated end of turn",
        html: `
          <p>At the end of your turn, you may attempt to Launch if:</p>
          <ul>
            <li>your Colony Ship has all 6 Modules constructed, and</li>
            <li>your Colony Ship is NOT on a Devastated space.</li>
          </ul>
          <p><strong>Automatic success:</strong> if all of your Troops and Vehicles are already in your Reserve. <strong>Otherwise</strong> you may attempt a Humanity Die roll.</p>
        `
      },
      {
        id: "launch-evacuate",
        title: "Evacuate",
        page: "36",
        tags: "evacuate colony ship card unlocked units reserve locked captured",
        html: `
          <p>The Colony Ship Command Card includes an Evacuate action. You can only perform it when you have a completed Colony Ship.</p>
          <ul>
            <li>Move each of your Unlocked Units, one at a time, toward your Colony Ship using normal Movement rules.</li>
            <li>Units may enter the Colony Ship space; return each one that enters to your Reserve, as if it boarded the Ship.</li>
            <li><strong>Locked Units and Units held captive cannot be Evacuated.</strong> Locked Units must be Unlocked to Move; Captured Units must be returned or rescued first.</li>
          </ul>
          <p>The rulebook notes that timing your Evacuation is crucial to a successful Launch.</p>
        `
      },
      {
        id: "launch-humanity",
        title: "The Humanity Die",
        page: "36",
        tags: "humanity die stranded units roll equal higher conscience leave behind faces",
        html: `
          <ol class="steps">
            <li>Count your Troops and Vehicles that are not in your Reserve (on the planet or captured).</li>
            <li>Roll the Humanity Die (6-sided).</li>
          </ol>
          <p><strong>Success:</strong> if your roll is equal to or higher than the number of stranded Units, you Launch successfully. <strong>Fail:</strong> if lower, you cannot Launch this turn; play continues and you may try again at the end of your next turn.</p>
          <p>The die's faces, as pictured: cannot leave any Units behind · leave up to 1 · up to 2 · up to 3 · up to 4 · any number of Units behind.</p>
        `
      },
      {
        id: "launch-end",
        title: "End of the game & Echoes of Humanity",
        page: "36",
        tags: "end game immediate winner echoes of humanity scoresheet handicap",
        html: `
          <p>The moment a player successfully Launches, the game ends immediately (unless using an Alternate Ending variant).</p>
          <p><strong>Optional — Echoes of Humanity:</strong> if a player Launches while leaving Units behind, record on the scoresheet the Player Name, Date, Faction played, and the quantity and type of Units abandoned. In that player's next game, remove those Units from their Reserve during setup. After the penalty is served, win or lose, check the Debt is Paid box.</p>
          <div class="note"><b>Designer's note.</b> This optional handicap helps balance groups where one player frequently dominates. Its use may be disregarded at the group's discretion.</div>
        `
      },
      {
        id: "launch-variants",
        title: "Alternate endings",
        page: "37",
        tags: "variants if you build it guilty conscience simultaneous endings equality for all",
        html: `
          <ul>
            <li><strong>Guilty Conscience</strong> (Evacuation required, no Humanity Die): complete your ship and evacuate all your Units; then Launch and win immediately. Players may agree beforehand to ignore Captured Units and only require Evacuation of all the player's Units from the board.</li>
            <li><strong>If You Build It, You Will Leave</strong> (no Evacuation, no Humanity Die): the first player to complete their Colony Ship wins, launching at the end of the turn they construct their last Module.</li>
            <li><strong>Simultaneous Endings</strong>: when any player Launches, each other player takes one final turn in order. Everyone who Launches during these turns shares victory.</li>
            <li><strong>Equality for All</strong>: when any player Launches, all others finish the current round so everyone has equal turns. Additional players who Launch also win.</li>
          </ul>
        `
      }
    ]
  },

  {
    id: "modes",
    tag: "modes",
    chip: "Modes",
    title: "Game Modes & Expansions",
    items: [
      {
        id: "mode-overview",
        title: "Modes and icons",
        page: "05",
        tags: "competitive modes icons molten core euro solo espionage planetary events",
        html: `
          <p><strong>Competitive Mode</strong> (2–6 players) is the main design and the recommended way to learn the game.</p>
          <ul>
            <li><strong>Espionage</strong> icon: add these components when playing the Espionage Expansion.</li>
            <li><strong>Euro</strong> icon: use only these components in Euro-Mode.</li>
            <li><strong>Solo</strong> icon: use only these components in Solo Mode.</li>
            <li><strong>Molten Core</strong> icon: remove these for a more balanced and fair game; add them to Competitive Mode for more intense gameplay.</li>
            <li><strong>Planetary Events</strong> icon: add these cards to Competitive Mode for random events.</li>
          </ul>
        `
      },
      {
        id: "mode-events",
        title: "Planetary Events Mini-Expansion",
        page: "33",
        tags: "planetary events mini expansion discovery cards twelve global",
        html: `
          <p>Compatible with Competitive Mode only. 12 new Discovery Cards that trigger global events, marked with the Planetary Events icon.</p>
          <ul>
            <li><strong>To include them:</strong> during setup, after players have gathered Starting Resources, shuffle the 12 cards into the Discovery Deck.</li>
            <li><strong>To play them:</strong> when you gain a Discovery Card and draw a Planetary Event, immediately reveal and resolve it, making any choices required. Then discard it and draw a replacement.</li>
          </ul>
        `
      },
      {
        id: "mode-espionage",
        title: "Espionage Expansion",
        page: "38",
        tags: "espionage expansion sabotage exploit cards active limit negotiate infiltrate",
        html: `
          <p>Part of the original Competitive design, modularized to help players learn. It introduces no new mechanics — only more depth and interaction via an extra deck. Recommended after your first full playthrough. Compatible with Competitive Mode, Molten Core and Planetary Events; not compatible with Euro-Mode, Solo Mode or Co-Op Mode.</p>
          <p><strong>Setup:</strong> shuffle the Espionage Deck; shuffle Espionage-icon Discovery and Relic Cards into their decks; include Espionage Faction Cards; flip Command Boards to the Espionage side; replace Negotiate with the Espionage Negotiate card.</p>
          <p><strong>Each card has two Options:</strong> <em>Sabotage</em> (a penalty on all opponents) or <em>Exploit</em> (a benefit to the owner). Each says whether it resolves immediately ("Immediately: Then Discard") or persists ("While this option is in play").</p>
          <p><strong>Activation limits</strong> across all players: 1 active card at 2–3 players, 2 at 4–5, 3 at 6. A single player may only have one active at a time.</p>
          <ol class="steps">
            <li>Check capacity: if you already have one, discard it. If you don't but the limit is reached, discard any Espionage Card in play from its owner.</li>
            <li>Draw the top card; read both Options aloud.</li>
            <li>Choose one Option and announce it. If immediate, perform it and discard.</li>
            <li>Otherwise slide the card under your Command Board showing only the chosen Option (Sabotage faces opponents; Exploit faces you).</li>
          </ol>
        `
      },
      {
        id: "mode-euro",
        title: "Euro-Mode — \"Make Missions, Not War!\"",
        page: "39",
        tags: "euro mode missions low conflict mission board blueprints market immunity weapons free",
        html: `
          <p>Competitive rules with changes, focusing on combos and efficiency and gaining Blueprints by completing Missions. Not recommended with Planetary Events or Molten Core; not compatible with Espionage.</p>
          <p><strong>Setup changes:</strong> Discovery and Relic decks use only Euro-icon cards; lay out a Discovery Market of 5 and a Relic Market of 3. Place the Mission Board; shuffle the 24 Mission Cards and place 1 in each Mission Slot beside the 6 Blueprints (12 unused return to the box). Each player gets 6 Mission Accomplished Cubes. All Blueprint Tokens start Missing.</p>
          <p><strong>Missions:</strong> each Blueprint is flanked by two Mission Cards. Complete one to Claim it: place a cube in the recess, advance the Cysmograph if a Tremor icon is there, and flip that Blueprint to Acquired. Multiple players may claim the same Mission; you cannot claim one whose Blueprint you have; you may claim several per turn; you may only claim on the turn you meet the conditions.</p>
          <p><strong>Limited Engagement:</strong> until you gain your own color Blueprint, no Combat can be initiated between you and opponents, you're immune to harmful effects from opponents, and your Units may move through (not end in) enemy spaces. Opponents can still take the First Player Marker, and Colony Ship movement still destroys everything in its destination.</p>
          <p><strong>Weapons Free:</strong> when you gain your own color Blueprint, standard Competitive interaction resumes for you and your Blueprint becomes available to opponents.</p>
          <p><strong>Markets:</strong> when gaining Discovery Cards, select from the market and/or the deck, then refill to 5. When gaining a Relic Card, take one from the market or deck (do not draw two and keep one), then refill to 3.</p>
        `
      },
      {
        id: "mode-solo-setup",
        title: "Solo Mode — setup",
        page: "40, 41",
        tags: "solo one player autopponent setup icor sage strike subroutine difficulty",
        html: `
          <p>1 Human vs. the <strong>Autopponent</strong>, based on Competitive rules. Not compatible with Planetary Events or Espionage. The Human always starts as First Player.</p>
          <p><strong>Autopponent components:</strong> 2 Faction Cards (ICOR, SAGE — pick one), 6 Autopponent Command Cards, 26 Strike Cards (used instead of Battle Dice and the Humanity Die), 26 Subroutine Cards.</p>
          <ul>
            <li>Discovery and Relic decks: Solo-icon cards only.</li>
            <li>Human uses the Solo Command Board and Solo Player Aid, choosing a Faction with 2+ Minimum Player Count and no Espionage icon.</li>
            <li>Autopponent takes 6 Command Cards, a Construction Board, 6 Blueprint Tokens, an Influence Cube and a full set of miniatures; it starts in the terrain to the right or left of the Human's. Starting Units go adjacent to its Launcher in the order Soldier → Speaker → Miner → Soldier → Soldier → Miner → repeat, starting nearest the board edge, clockwise.</li>
            <li>Shuffle the Autopponent Command Cards (Bonus Action side up), the Strike Deck and the Subroutine Deck.</li>
          </ul>
          <p><strong>Difficulty</strong> (Blueprint Tokens all start Acquired; each side flips the other's color to Missing): <strong>Hard</strong> — Autopponent misses 1; <strong>Medium</strong> — flip 1 more random token on the Autopponent's board; <strong>Easy</strong> — 2 more. Start on Hard. The <em>Solo Variation</em>: each side misses three Blueprints.</p>
        `
      },
      {
        id: "mode-solo-turns",
        title: "Solo Mode — Autopponent turns",
        page: "42, 43",
        tags: "solo autopponent turn command card stack bonus actions reset launching icon subroutine",
        html: `
          <p>The Human's turn is as in Competitive Mode, except you cannot perform Resource Trading.</p>
          <ol class="steps">
            <li>Draw an Autopponent Command Card and place it face up on the <strong>Command Card Stack</strong>, staggered so earlier Bonus Action Icons stay visible. If its Bonus Action Icon is already in the Stack, put it on the bottom and draw the next.</li>
            <li>Perform its Actions top to bottom; each must be performed if possible. For two-section cards, try the top section only; if impossible, the bottom only.</li>
            <li>Perform the Bonus Action matching the top card's icon, then one more per icon visible in the Stack, top to bottom, from the list on the back of the card now on top of the deck. Two Bonus Actions on each list carry a Tremor.</li>
            <li>Both players discard surplus. The Autopponent never has Discovery or Relic Cards.</li>
          </ol>
          <p><strong>Reset:</strong> after the 5th round, reshuffle all 6 Autopponent Command Cards.</p>
          <p><strong>Completed Colony Ship:</strong> only perform Command Cards / Bonus Action lists with the Launching icon; only Subroutine 003 is attempted.</p>
          <p><strong>Subroutine Cards:</strong> drawn as a Bonus Action or when an Autopponent Unit collects a Relic Token. Try 001, then 002, then 003 (must be performable in full); trigger a Tremor after one with a Tremor icon.</p>
        `
      },
      {
        id: "mode-solo-combat",
        title: "Solo Mode — Combat, Cyber Attack, Launch",
        page: "43, 44, 45",
        tags: "solo autopponent combat strike cards targeting hierarchy shield flee cyber attack humanity check",
        html: `
          <ul>
            <li>The Autopponent always has First Strike; Strikes come in pairs (Autopponent then Human). Autopponent Units have no Shield. It never Flees.</li>
            <li><strong>Autopponent Strike:</strong> draw 1 Strike Card per Autopponent Troop and 3 per Vehicle. Two cards with matching Vehicle images defeat that Vehicle if present; other cards target Troops by the Targeting Hierarchy (Soldier → Speaker → Miner). Keep the cards for the Human Strike.</li>
            <li><strong>Human Strike:</strong> roll and apply the Strike Die; the Autopponent applies the largest negative modifier from its Strike Cards to your highest Die, repeating once per card; each Human Shield cancels one card's modifier; then play up to one Discovery Card per Die.</li>
            <li><strong>Human Flee:</strong> discard the Strike Cards, draw 1 per Autopponent Unit for a Final Strike.</li>
            <li><strong>Cyber Attack vs. Autopponent:</strong> draw 1 Strike Card per Die rolled and apply them before Discovery Cards. The Autopponent never Cyber Attacks.</li>
            <li><strong>Launch:</strong> it always attempts at end of turn with a completed ship. If Units remain out, count them (Humanity Value) and draw a Strike Card: if the upper-left number is ≥ the value, it Launches and wins.</li>
          </ul>
        `
      },
      {
        id: "mode-solo-priorities",
        title: "Solo Mode — Autopponent priorities",
        page: "46",
        tags: "solo autopponent priorities targeting hierarchy recruit deploy upgrade construct destruction survival",
        html: `
          <p>Follow the Priority Order in the action or below; any unclear choice is Player Choice.</p>
          <ul>
            <li><strong>General Rule of Destruction:</strong> it always performs the most negative result for the Human.</li>
            <li><strong>General Rule of Survival:</strong> when it must harm its own Units, it chooses the least negative result.</li>
            <li><strong>Targeting Hierarchy</strong> (Powermech → Harvester → Soldiers → Speakers → Miners): rescuing its Units, downgrading Human Vehicles, capturing Human Units. <strong>Reverse</strong> (Miners first): trading Captured Human Units, destroying its own Units.</li>
            <li><strong>Recruit</strong> in the sequence Soldier → Speaker → Miner → Soldier → Soldier → Miner, looping until Influence is used. <strong>Deploy</strong> one per space: adjacent to its ship from the edge clockwise, then its Habitats high to low.</li>
            <li><strong>Upgrade:</strong> Standard Upgrades only, Unlocked Miner → Locked/Unlocked Soldier, looping.</li>
            <li><strong>Construct:</strong> always Robotic; the most expensive Module it can afford.</li>
          </ul>
        `
      },
      {
        id: "mode-coop",
        title: "Cooperative Mode — \"Countdown: Save the Colonists!\"",
        page: "47, 48",
        tags: "cooperative co-op countdown save the colonists families casual difficulty colonists flags victory failure",
        html: `
          <p>Players work together to rescue as many Colonists as possible, complete the Colony Ship, evacuate all Units, and Launch before the planet destroys itself. Standalone: not compatible with any expansion or other mode.</p>
          <p><strong>Setup:</strong> Competitive steps 1–8 (no Colony City Habitat), then set up the Countdown Board with all 6 Blueprints Acquired; Yellow cube (Rescued) on 00, Green (Endangered) on 60, Red (Collapsed Spaces) by difficulty: 80 All is Lost, 90 Hard, 100 Medium, 110 Easy, 120 All is Won. Place Control Flags as Colonists: Grey on each Settlement (6), Orange on each Outpost (12), Yellow on each Camp (18). Colony Ship Launcher in Colony City.</p>
          <p><strong>Players:</strong> each takes 6 Co-Op Command Cards and spends up to 10 Influence on shared Units (Soldier 1, Speaker 2, Miner 3, Harvester 4, Powermech 8), placed adjacent to the Colony Ship and/or in Settlement spaces.</p>
          <p><strong>Victory:</strong> no Colonists or Units on the planet and the Colony Ship completed. <strong>Failure:</strong> the Red cube passes the Green cube.</p>
        `
      },
      {
        id: "mode-coop-rules",
        title: "Co-op — key differences & Colonists",
        page: "48, 49, 50",
        tags: "co-op differences colonists sheltered calm panicked grey orange yellow values lorium recruiting",
        html: `
          <ul>
            <li>One shared set of Units; every Command Card is a Unit card; no Combat, Captured Units, Factions, Discovery/Relic Cards or Relic Tokens; Units never Locked.</li>
            <li>Only the Colony Ship has Early Warning. Modules only via Robotic Construction. No Humanity Die (all Units must be Evacuated).</li>
            <li><strong>Colonists</strong> (Control Flags): Grey = 3 (Settlements), Orange = 2 (Outposts), Yellow = 1 (Camps). 36 Colonists, total value 60.</li>
            <li><strong>Sheltered</strong> (on a Habitat) → Speakers Convince them out to <strong>Calm</strong>. Calm Colonists become <strong>Panicked</strong> when an adjacent space Collapses. Soldiers Calm Panicked Colonists; Powermechs carry them.</li>
            <li>Colonists move 1 space in the Colonist Phase; no TUNLs or Global Movement; entering the Colony Ship's space rescues them.</li>
            <li><strong>Lorium</strong> is kept on Lorium spaces (max 3 each): Miners produce 1, Harvesters 3.</li>
            <li><strong>Recruiting:</strong> each rescued Colonist allows one Troop if that card was Played: Grey → Miner, Orange → Speaker, Yellow → Soldier.</li>
          </ul>
        `
      },
      {
        id: "mode-coop-phases",
        title: "Co-op — the four phases",
        page: "51, 52",
        tags: "co-op phases player colonist planet launch redirect fracture false alarm run we are leaving",
        html: `
          <ol class="steps">
            <li><strong>Player Phase:</strong> discuss openly; everyone simultaneously Burns one card and Plays one. Then each player takes a turn (any order): resolve the Played card, then one Bonus Action from the back of your Burned card matching an icon on your Played card.</li>
            <li><strong>Colonist Phase:</strong> by terrain, clockwise, ring 1 outward: Calm Colonists move toward the Colony Ship; Panicked ones move away toward the edge or take Shelter in an empty Habitat of their type.</li>
            <li><strong>Planet Phase:</strong> each player in clockwise order performs one Tremor (skip anyone who chose False Alarm). <em>Redirect Fracture</em>: if Harvesters was Played, a Fracture Token may be redrawn once per Harvester on the planet (not if it would Collapse a Harvester's space).</li>
            <li><strong>Launch Phase:</strong> if no Colonists or Units remain on the planet and all 6 Modules are built, and the ship is not on a Devastated space, everyone wins.</li>
          </ol>
          <p><strong>Bonus Actions:</strong> Run (an extra Colonist Phase), False Alarm, We Are Leaving (evacuate one Unit type, even before completion), Reactivate (your Played card again).</p>
        `
      },
      {
        id: "mode-chess",
        title: "Cysmic Battle Chess",
        page: "53",
        tags: "battle chess 1v1 two players chess variant king colony ship",
        html: `
          <p>2 players, about 20 minutes, on the back of the Planet Game Board. Standard chess movement; no check or checkmate. Win by defeating the enemy Colony Ship in Battle or reaching the opposite side with yours.</p>
          <p><strong>Pieces:</strong> King = Colony Ship, Queen = Powermech, Rooks = Harvesters, Bishops = Speakers, Knights = Miners, Pawns = Soldiers. Each player draws 3 Discovery Cards (Planetary Events removed). The lightest player color goes first.</p>
          <p><strong>Battle</strong> (when moving onto an enemy): Attacker places their Control Flag on the origin space and rolls 1 red Combat Die + blue Strike Die; Defender rolls 1 yellow + green Strike Die. Alternate playing Discovery Cards (modifier only) until both pass. Highest total wins; Defenders win ties.</p>
          <ul>
            <li>Attacker wins: capture per chess rules; Defender draws a Discovery Card.</li>
            <li>Defender wins: attacking Unit returns to the flagged space; Attacker draws a Discovery Card.</li>
            <li>Both roll the Tremor symbol on a red Abyss space: both Units are defeated and each player draws.</li>
          </ul>
        `
      }
    ]
  },

  {
    id: "glossary",
    tag: "glossary",
    chip: "Glossary",
    title: "Glossary",
    items: [
      {
        id: "gl-a-f",
        title: "Terms A–F",
        page: "58",
        tags: "glossary definitions ability action activate active any battle dice before modifiers blueprinted bonus collapse column combat dice modifier space unit completed current defeated destroyed edge enemy existing event final first strike",
        html: `
          <table class="table">
            <tr><td>Ability (Unit)</td><td>Engage, Shield and Early Warning.</td></tr>
            <tr><td>Activate (Relic)</td><td>Placing a Relic Card in your Relic Slot.</td></tr>
            <tr><td>Activate (Unit)</td><td>Playing a Unit card Activates each of your Unlocked Units of that type; some effects Activate a single Unit.</td></tr>
            <tr><td>Active (Player)</td><td>The player whose turn it is.</td></tr>
            <tr><td>ANY</td><td>An action, Combat, token or miniature that does not have to belong to the active player.</td></tr>
            <tr><td>Battle Dice</td><td>Your Strike Die plus your Combat Dice.</td></tr>
            <tr><td>Before Modifiers</td><td>After rolling, before Shields, Combat Die Modifiers or Faction Abilities.</td></tr>
            <tr><td>Blueprinted Module</td><td>A Module you may construct because you hold its Blueprint.</td></tr>
            <tr><td>Collapse</td><td>Destroying a space, via a Fracture or another effect.</td></tr>
            <tr><td>Combat Dice</td><td>Red (Military) and Yellow (Support) dice rolled in a Strike or Cyber Attack.</td></tr>
            <tr><td>Combat Die Modifier</td><td>The number on a Discovery Card's upper right corner.</td></tr>
            <tr><td>Combat Space</td><td>A space where two opposing Factions each have Units. Units there are Locked.</td></tr>
            <tr><td>Combat Unit</td><td>Soldiers and Powermechs.</td></tr>
            <tr><td>Completed (Colony Ship)</td><td>All 6 Modules constructed.</td></tr>
            <tr><td>Current (Card / Column)</td><td>The card you Played this turn / the Column you Burn and Play into this turn.</td></tr>
            <tr><td>Defeated</td><td>Assigned Combat Dice meeting its Health value(s). Usually captured; some effects destroy instead.</td></tr>
            <tr><td>Destroyed</td><td>Returned to its owner's Reserve.</td></tr>
            <tr><td>Edge Space</td><td>A space on the board's edge; each has a Global Movement Arrow.</td></tr>
            <tr><td>Enemy</td><td>Any Unit that does not belong to you; a Habitat controlled by an opponent.</td></tr>
            <tr><td>Existing Combat</td><td>Initiated but not yet resolved.</td></tr>
            <tr><td>Final Combat Die Value</td><td>After Shields, Faction Abilities and/or Combat Die Modifiers.</td></tr>
            <tr><td>First Strike</td><td>The right to attack first in a Combat.</td></tr>
          </table>
        `
      },
      {
        id: "gl-i-z",
        title: "Terms I–Z",
        page: "58",
        tags: "glossary inactive initiate locked natural neutral non-combat opponent option owner pick up pull push reaction reactivate recall relocate reset rescue reserve resolve return rewards strike troop unlocked vehicle without being fired upon your combat",
        html: `
          <table class="table">
            <tr><td>Inactive (Relic)</td><td>A Relic Card in your hand.</td></tr>
            <tr><td>Initiate a Combat</td><td>A Unit with Engage enters a non-Combat space with enemy Units; resolved later.</td></tr>
            <tr><td>Locked</td><td>Units in Combat Spaces; cannot be Activated or use Early Warning.</td></tr>
            <tr><td>Natural</td><td>The value printed on a die.</td></tr>
            <tr><td>Neutral (Habitat)</td><td>Not controlled by any player.</td></tr>
            <tr><td>Option (Espionage)</td><td>Exploit or Sabotage; you choose one.</td></tr>
            <tr><td>Reaction</td><td>A green Discovery Card's effect, played when its condition is met.</td></tr>
            <tr><td>Reactivate</td><td>Perform all Actions on a Played Command Card again.</td></tr>
            <tr><td>Recall</td><td>Return your Troops from the planet to your Reserve to pay a Module's Influence cost.</td></tr>
            <tr><td>Relocate (Pick Up, Pull, Push)</td><td>Move a Unit from one space to another by a game effect. Not a Move action.</td></tr>
            <tr><td>Reset</td><td>After 5 rounds, return all Burned and Played Command Cards to hand.</td></tr>
            <tr><td>Rescue</td><td>Take your Unit from an opponent's Holding Area to your Reserve.</td></tr>
            <tr><td>Reserve</td><td>Where your Units are when not on the planet nor captive.</td></tr>
            <tr><td>Resolve (Combat)</td><td>Exchange Strikes until only one side has Units left.</td></tr>
            <tr><td>Strike</td><td>A single attack (roll of the Battle Dice). One player at a time.</td></tr>
            <tr><td>Strike Die</td><td>Attacker blue, Defender green. Never rolled in a Cyber Attack.</td></tr>
            <tr><td>Troop / Vehicle</td><td>Miner, Soldier, Speaker / Harvester, Powermech.</td></tr>
            <tr><td>Unlocked</td><td>Units on the planet not in a Combat Space.</td></tr>
            <tr><td>Without Being Fired Upon</td><td>Fleeing with no Final Strike from the opponent.</td></tr>
            <tr><td>Your Combat</td><td>A Combat in which your Units are involved.</td></tr>
          </table>
        `
      }
    ]
  },

  {
    id: "clarifications",
    tag: "clarifications",
    chip: "Clarify",
    title: "Clarifications",
    items: [
      {
        id: "cl-priority",
        title: "Order of priority",
        page: "59",
        tags: "priority simultaneous effects order espionage reaction action relic faction active player turn order",
        html: `
          <p>If multiple game effects occur simultaneously, or compete for precedence, resolve them in order:</p>
          <ol class="steps">
            <li>Espionage Card</li>
            <li>Reaction Discovery Card</li>
            <li>Action Discovery Card</li>
            <li>Relic Card</li>
            <li>Faction Ability</li>
            <li>Active Player</li>
            <li>Turn Order</li>
          </ol>
        `
      },
      {
        id: "cl-cascade",
        title: "Cascade of Chaos",
        page: "59",
        tags: "cascade chaos combinations effects designer ruling",
        html: `
          <blockquote>Any time game effects can be combined with other game effects, the final outcome will be a result of all of those effects, compounded. This applies even when a player manipulates another player's components. If you think it could happen, you are probably right. Play out the scenario and include all possible interactions from players as they arise. Sit back and enjoy the chaos. Yes, it's that kind of game!</blockquote>
        `
      },
      {
        id: "cl-discovery",
        title: "Discovery Card clarifications",
        page: "59",
        tags: "alien cluster bomb fierce winds hostage kidnapping long jump manipulated override super cross-training ultimate sacrifice aiming bonus bonus colorblind dual wield fire everything heavy metal life flight sniper targeting veto",
        html: `
          <p><strong>Actions</strong></p>
          <ul>
            <li><strong>Alien Cluster Bomb:</strong> your Powermech may target its own space.</li>
            <li><strong>Fierce Winds:</strong> the Troops may be Locked or Unlocked. They are all destroyed.</li>
            <li><strong>Hostage Kidnapping:</strong> you cannot steal your own Troop. Place the stolen enemy Troop in your Holding Area.</li>
            <li><strong>Long Jump:</strong> cannot initiate a Combat.</li>
            <li><strong>Manipulated:</strong> the enemy Soldier performs a Move you control, ending in a legal space containing at least one Unit not of the Soldier's Faction.</li>
            <li><strong>Override:</strong> the enemy Powermech performs a Move (or Jumpjet Move) you control, ending in a legal space with at least one Unit not of its Faction.</li>
            <li><strong>Super Cross-Training:</strong> does not require your Speakers.</li>
            <li><strong>Ultimate Sacrifice:</strong> if you cannot give each opponent 1 Troop, you cannot construct the Module.</li>
          </ul>
          <p><strong>Reactions</strong></p>
          <ul>
            <li><strong>Aiming, Sniper, Targeting:</strong> you do not need to be involved in the Combat.</li>
            <li><strong>Bonus Bonus:</strong> the additional Bonus Action may be the same as your first.</li>
            <li><strong>Colorblind:</strong> e.g., with Blue, Green and Grey icons, perform up to three Bonus Actions (one of each). Extra icons from effects count too.</li>
            <li><strong>Dual Wield, Fire Everything:</strong> affect the first Strike you make in a Combat, even if your opponent has First Strike.</li>
            <li><strong>Heavy Metal:</strong> applies to each Strike of the whole Combat, whether or not a Powermech is in the Strike.</li>
            <li><strong>Life Flight:</strong> cannot affect your Colony Ship (it cannot be Deployed).</li>
            <li><strong>Veto Discovery:</strong> cannot veto a card played as a Combat Die Modifier; can veto another Veto Discovery.</li>
          </ul>
        `
      },
      {
        id: "cl-relic",
        title: "Relic Card clarifications",
        page: "59",
        tags: "deeper exploration delayed feedback pre-strike sleight of hand relic",
        html: `
          <ul>
            <li><strong>Deeper Exploration:</strong> one additional Discovery Card regardless of how many Miners Explore.</li>
            <li><strong>Delayed Feedback:</strong> e.g., Recruit last turn and Upgrade this turn: your Bonus Action can be Blue, Yellow, Green, Purple or Grey. Next turn after Harvesters: Red, Blue, Yellow or Grey. No effect on your first turn of a new cycle.</li>
            <li><strong>Pre-Strike:</strong> the Red Combat Die result cannot be modified or rerolled. Assign it to defeat an enemy Troop if possible, then proceed to First Strike.</li>
            <li><strong>Sleight of Hand:</strong> perform your chosen Bonus Action and the "free" Play a Discovery Card in either order, both after resolving your Command Card. Your chosen Bonus Action may also be Play a Discovery Card.</li>
          </ul>
        `
      },
      {
        id: "cl-faction",
        title: "Faction Card clarifications",
        page: "59",
        tags: "fractured mind cognitive overload confused recover fur-mageddon fetch moving mao tons quakesurfing rhodes to ruin cyberlink overclocking ingram corporation reverse engineering tricksters celebrity status those behind the wall now you see me",
        html: `
          <ul>
            <li><strong>Fractured Mind, Cognitive Overload:</strong> a Confused Troop stays inert until it recovers. It counts for Space Capacity; Combat is initiated when an enemy Combat Unit enters its space; it can be hit, defeated and captured (no Shield, no Combat Dice); destroyed if its space Collapses (no Early Warning). Neither Locked nor Unlocked, so most effects cannot target it.</li>
            <li><strong>Recover:</strong> when an opponent Plays a Troop Unit card, their Confused Troops of that type recover and may be Activated immediately; likewise when they must Activate a single Troop of that type.</li>
            <li><strong>Fur-Mageddon, Fetch Option 2:</strong> the Red Combat Die is added to every Strike of yours in the Combat; spend the hex tiles before First Strike. Only during your turn.</li>
            <li><strong>Moving Mao Tons, Quakesurfing:</strong> your Units need not Move to the same space. A Powermech may Jumpjet Move without a Tremor.</li>
            <li><strong>Rhodes to Ruin, Cyberlink:</strong> Activate the extra Troop/Vehicle any time while resolving your Played card, before your Bonus Action. <strong>Overclocking:</strong> extra Lorium once per space.</li>
            <li><strong>The Ingram Corporation, Reverse Engineering:</strong> each Speaker can only Reverse Engineer before or after its Move.</li>
            <li><strong>The Tricksters, Celebrity Status:</strong> e.g., Burned Recruit and Played Upgrade: Bonus Action can be Blue, Yellow, Green, Purple or Grey.</li>
            <li><strong>Those Behind the Wall, Now You See Me:</strong> the "decoy" Faction inherits First Strike and Attacker/Defender status from you; the Combat is resolved immediately even though it no longer involves your Units.</li>
          </ul>
        `
      },
      {
        id: "cl-espionage-solo",
        title: "Espionage & Solo clarifications",
        page: "59",
        tags: "espionage e08 e13 e27 e30 s01 s11 s23 solo destroy relic gain lorium steal",
        html: `
          <p><strong>Espionage Cards</strong></p>
          <ul>
            <li><strong>E08:</strong> +1 Lorium per Miner. <strong>E13:</strong> does not apply to a Discovery Card played as a Reaction (or as a Combat Die Modifier). <strong>E27:</strong> +1 Lorium regardless of how many enemy Units perform the Action. <strong>E30:</strong> you need not be involved in the Combats.</li>
            <li><strong>S01:</strong> each of their Jumpjet Moves still triggers a Tremor. <strong>S11:</strong> the enemy Unit(s) each Move under your control; an enemy Powermech may Jumpjet (with a Tremor). <strong>S23:</strong> does not require your Soldiers.</li>
          </ul>
          <p><strong>Solo Mode</strong></p>
          <ul>
            <li><strong>Destroy one of the Human's Active Relic Cards:</strong> the Human chooses which, if necessary.</li>
            <li><strong>Gain 2 Lorium; 1 from Human and up to 2 from Supply:</strong> steals 1 from the Human if possible, then takes the rest from the supply to total 2.</li>
            <li><strong>Steal 1/2/3 Lorium from the Human and gain 2/1/0 from the supply:</strong> cannot be performed if the Human lacks enough Lorium to steal.</li>
          </ul>
        `
      }
    ]
  }
]);
