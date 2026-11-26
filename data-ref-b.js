window.CYSMIC_SECTIONS = (window.CYSMIC_SECTIONS || []).concat([
  {
    id: "cyber",
    tag: "cyber",
    chip: "Cyber Attack",
    title: "Cyber Attack",
    items: [
      {
        id: "cyb-rules",
        title: "Hacking a Blueprint",
        tags: "cyber attack hack target value adjacent colony ship troop vehicle roll",
        html: `
          <p>The non-violent route to a Blueprint: hack an opponent's Colony Ship and steal the plans. It is harder than trading prisoners, <strong>and it can fail</strong>.</p>
          <p><strong>When you can do it:</strong> by playing <strong>Negotiate</strong> (up to 3 attempts with 3 different Units), by the red Cyber Attack Bonus Action (1 attempt), or by other effects.</p>
          <p><strong>Requirements:</strong></p>
          <ul>
            <li>The Unit must be a <strong>Troop or Vehicle</strong>, not a Colony Ship.</li>
            <li>It must be <strong>Unlocked</strong> and <strong>adjacent to the enemy Colony Ship</strong>.</li>
            <li>You may only gain the Blueprint matching that opponent's colour.</li>
          </ul>
        `
      },
      {
        id: "cyb-procedure",
        title: "Procedure and results",
        tags: "cyber attack procedure roll combat dice target value discovery cards success failure",
        html: `
          <ol class="steps">
            <li>Choose an Unlocked Troop or Vehicle adjacent to an enemy Colony Ship whose Blueprint you lack.</li>
            <li>Find that Blueprint's <strong>Cyber Attack Target Value</strong> — printed in the middle of its slot on your Command Board (e.g. Crew Bridge 1, Warp Drive 6).</li>
            <li>Roll the Unit's Combat Dice, per its Combat value. <strong>Do not roll a Strike Die.</strong></li>
            <li>Starting with you, both players alternate playing Discovery Cards to modify one die at a time, exactly as in a Strike.</li>
            <li>If <strong>any</strong> die equals the Target Value, you succeed and flip that Blueprint Token to Acquired.</li>
          </ol>
          <p>On a failure the same Unit cannot try again during the same action, but may try on a future turn.</p>
          <div class="note"><b>Tip.</b> Vehicles roll more dice. A Powermech's four dice give a strong chance of hitting almost any target value.</div>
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
        tags: "resources lorium discovery relic captured habitat control not resources blueprints",
        html: `
          <p>Exactly five things are Resources:</p>
          <ul>
            <li>Lorium Crystals</li>
            <li>Discovery Cards</li>
            <li>Relic Cards</li>
            <li>Captured Units</li>
            <li>Habitat Control</li>
          </ul>
          <p>They may be spent or traded only when a rule allows it, and if a rule names a type ("pay 2 Lorium") only that type works.</p>
          <div class="warn">Not Resources: Blueprints, constructed Modules, your own Units, and Espionage Cards. These can never be traded or spent.</div>
          <p>All limits are infinite during a turn — then everyone discards at the end of each turn.</p>
        `
      },
      {
        id: "res-lorium",
        title: "Lorium Crystals",
        tags: "lorium mine harvest storage capacity influence tokens supply",
        html: `
          <p>The crystal that pays for everything: constructing Modules and upgrading Troops into Vehicles. One token equals one Lorium, and the supply is effectively infinite.</p>
          <ul>
            <li>Fill the Lorium Track from the bottom up; remove tokens from the top down.</li>
            <li>Your maximum storage is set by your Influence — the first orange line above your cube.</li>
            <li>Losing Influence lowers that capacity, forcing discards at the end of the turn.</li>
          </ul>
        `
      },
      {
        id: "res-discovery",
        title: "Discovery Cards",
        tags: "discovery cards modifier ability reaction reward hand limit five",
        html: `
          <p>Discovery Cards are multi-use: every one can be played for exactly <strong>one</strong> of three things, then it is discarded.</p>
          <ul>
            <li><strong>Combat Die Modifier</strong> — the number in the top corner, applied to a single die in a Strike or Cyber Attack.</li>
            <li><strong>Ability</strong> — grey <em>Action</em> text (during your Play a Discovery Card Bonus Action) or green <em>Reaction</em> text (immediately when its condition is met, even on someone else's turn).</li>
            <li><strong>Rewards</strong> — the icons along the bottom: Habitat control, Bonus Actions, Units, or Lorium/Relics/Discoveries.</li>
          </ul>
          <p><strong>Hand limit 5</strong> at the end of each turn.</p>
          <div class="note"><b>Play the card, not the number.</b> A +1 that you never spend is worth less than a reaction that flips a whole combat.</div>
        `
      },
      {
        id: "res-relic",
        title: "Relic Cards",
        tags: "relic cards activate slots two active five total draw two keep one",
        html: `
          <p>Relics are permanent upgrades to your faction. Gain one by collecting a Relic Token, or through effects: <strong>draw two, keep one</strong>.</p>
          <ul>
            <li><strong>Activate</strong> a Relic by placing it face up in a Relic Slot on your Construction Board. You may activate it the moment you gain it, even on another player's turn.</li>
            <li>Two slots only. If both are full, discard an Active Relic to make room.</li>
            <li>Active Relics cannot be switched off voluntarily.</li>
            <li>End-of-turn limits: <strong>2 Active</strong>, <strong>5 total</strong>.</li>
          </ul>
          <p>Relic Cards are also fuel for Reclaim: discard one to buy a spent Command Card back into your hand.</p>
        `
      },
      {
        id: "res-captured",
        title: "Captured Units",
        tags: "captured prisoners holding cells capacity trade blueprint troops vehicle six",
        html: `
          <p>Defeated enemy Units go into your <strong>Holding Cells</strong> on the left edge of your Construction Board.</p>
          <ul>
            <li><strong>6 Holding Cells</strong>, one beside each Blueprint slot.</li>
            <li>Each holds either <strong>2 Troops</strong> or <strong>1 Vehicle</strong>.</li>
            <li>Each Cell <strong>closes permanently</strong> when its neighbouring Module is constructed.</li>
          </ul>
          <p><strong>Trading:</strong> give <strong>2 Troops or 1 Vehicle</strong> back to their owner to receive that faction's Blueprint. Returning prisoners for a Blueprint <strong>cannot be refused</strong>.</p>
          <p>At the end of a turn, surplus prisoners must be returned to their owners — and if all your cells have closed, you can hold none at all.</p>
        `
      },
      {
        id: "res-habitat-resource",
        title: "Habitat Control as a Resource",
        tags: "habitat control resource trade spend pay influence",
        html: `
          <p>Each Habitat you control counts as <strong>one Resource</strong>, whatever its Influence value. You may trade or spend it only when a rule allows resources to change hands.</p>
          <ul>
            <li><strong>Trading:</strong> both players agree which Habitat changes hands; update flags and Influence immediately.</li>
            <li><strong>Paying:</strong> choose any Habitat you control — no negotiation needed. Remove the flag and drop your Influence.</li>
          </ul>
          <p>Watch the knock-on effect: losing Influence can shrink your Lorium storage mid-turn.</p>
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
        tags: "construction board influence track lorium relic slots holding cells blueprints",
        html: `
          <p>Your whole empire at a glance:</p>
          <ul>
            <li><strong>Planetary Influence Track</strong> — the orange cube; never spent, only moved by Habitat control.</li>
            <li><strong>Lorium Storage Track</strong> — capacity gated by the orange lines above your cube.</li>
            <li><strong>Relic Slots</strong> — two, on the right edge, for Active Relic Cards.</li>
            <li><strong>Holding Cells</strong> — six, on the left, for Captured Units; each closes as its Module is built.</li>
            <li><strong>Blueprint Tokens</strong> — six, showing Missing or Acquired.</li>
          </ul>
        `
      },
      {
        id: "con-blueprints",
        title: "Gaining Blueprints",
        tags: "blueprints missing acquired trade captured cyber attack impossible refuse",
        html: `
          <p>You need all six: Crew Bridge, Control Systems, Colonist Quarters, Power Core, Fuel Cells, Warp Drive. They can be gained in any order, by:</p>
          <ol class="steps">
            <li><strong>Returning Captured Units</strong> — 2 Troops or 1 Vehicle of that faction, to that faction, for its Blueprint. This cannot be refused.</li>
            <li><strong>Cyber Attack</strong> — hack an adjacent enemy Colony Ship and roll its target value.</li>
          </ol>
          <p>When you gain one, flip the token to <strong>Acquired</strong>. You now know how to build that Module.</p>
          <div class="note"><b>Efficiency.</b> Negotiate's <em>Gain Blueprints</em> action lets you make several trades in one action. The grey Bonus Action allows only one.</div>
        `
      },
      {
        id: "con-cost",
        title: "Module construction cost",
        tags: "construction cost lorium influence recall troops overpay exact vehicles",
        html: `
          <p>Each Module costs two things:</p>
          <ul>
            <li><strong>Lorium</strong> — spend tokens from storage to the supply.</li>
            <li><strong>Influence</strong> — paid by <strong>Recalling Unlocked Troops</strong> from the planet, whose combined Cost equals or exceeds the printed value.</li>
          </ul>
          <p><strong>Recall rules:</strong> place the Troops back in your Reserve. Pay exactly if you can; otherwise exceed by as little as possible. Only Troops may be recalled — <strong>Vehicles cannot pay this cost</strong>.</p>
          <p>Example: a cost of 2, with one Miner (3) available, means recalling the Miner and overpaying. With two Soldiers (1+1) or one Speaker (2), you can pay exactly.</p>
        `
      },
      {
        id: "con-methods",
        title: "Manual vs Robotic Construction",
        tags: "manual robotic construction grey bonus colony ship card ignore influence",
        html: `
          <table class="table">
            <tr><th>Method</th><th>How it works</th></tr>
            <tr><td>Manual</td><td>Grey Bonus Action or an effect. Pay Lorium <em>and</em> Recall Troops. <strong>One Module</strong> per action.</td></tr>
            <tr><td>Robotic</td><td>Colony Ship Command Card. Pay <strong>Lorium only</strong>, ignoring Influence. Build <strong>as many as you can afford</strong>.</td></tr>
          </table>
          <p>Robotic Construction is the engine of a fast win: bank Lorium, then build three Modules in one action. Manual Construction exists for players who are rich in Troops but short on Lorium.</p>
        `
      },
      {
        id: "con-placement",
        title: "Placing a Module",
        tags: "placement slot holding cell closes miniature launcher green icon",
        html: `
          <ol class="steps">
            <li>Slide the Blueprint Token to the left of its slot, revealing the green Module Activated icon — this covers the Holding Capacity icon, permanently closing that Holding Cell.</li>
            <li>Clip the Module miniature onto its place on your Launcher.</li>
          </ol>
          <p>Watch the prisoner squeeze: each Module you build costs you a cell, so prisoners must be traded for Blueprints <em>before</em> you run out of room to keep them.</p>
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
        tags: "launch requirements six modules devastated end of turn",
        html: `
          <p>At the <strong>end of your turn</strong>, you may attempt a Launch when:</p>
          <ul>
            <li>all <strong>6 Modules</strong> are constructed, and</li>
            <li>your Colony Ship is <strong>not on a Devastated space</strong>.</li>
          </ul>
          <p>Then: if every Troop and Vehicle of yours is in your Reserve, you launch and <strong>win</strong>. Otherwise, roll the Humanity Die.</p>
        `
      },
      {
        id: "launch-evacuate",
        title: "Evacuate",
        tags: "evacuate colony ship card unlocked units reserve locked captured",
        html: `
          <p>Evacuate is an action on the <strong>Colony Ship Command Card</strong> — available only once the ship is complete.</p>
          <ul>
            <li>Move each Unlocked Unit, one at a time, toward your Colony Ship using normal movement.</li>
            <li>Units may enter the ship's space, and each one that enters immediately returns to your Reserve.</li>
            <li><strong>Locked Units cannot evacuate.</strong> They must be unlocked by ending their Combat first.</li>
            <li><strong>Captured Units cannot evacuate.</strong> They must be rescued or traded back first.</li>
          </ul>
          <div class="warn">If you burn the Colony Ship card, you cannot Evacuate this cycle except through the blue Bonus Action in Column 001. Time the cycle carefully.</div>
        `
      },
      {
        id: "launch-humanity",
        title: "The Humanity Die",
        tags: "humanity die stranded units roll equal higher conscience leave behind",
        html: `
          <p>If you attempt to launch with anyone still out there:</p>
          <ol class="steps">
            <li>Count your Troops and Vehicles that are <strong>not in your Reserve</strong> — on the planet or captured.</li>
            <li>Roll the Humanity Die (D6).</li>
          </ol>
          <p><strong>Roll equal or higher</strong> than the number stranded: your conscience relents, you launch and win.<br>
          <strong>Roll lower:</strong> you hesitate. You cannot launch this turn — play continues and you may try again at the end of your next turn.</p>
          <p>So leaving 1–2 Units is nearly always worth it. Leaving five means you need a 5 or 6.</p>
        `
      },
      {
        id: "launch-end",
        title: "End of the game",
        tags: "end game immediate winner game ends",
        html: `
          <p>The moment a player successfully launches, <strong>the game ends immediately</strong> and that player wins — unless you are using an alternate ending variant.</p>
          <p>Echoes of Humanity is an optional record: if you launched while abandoning Units, note the player, date, faction and the Units lost. Next time that player removes those Units from their Reserve at setup as a handicap, then the debt is paid.</p>
        `
      },
      {
        id: "launch-variants",
        title: "Alternate endings",
        tags: "variants if you build it guilty conscience simultaneous endings equality for all",
        html: `
          <p>Four optional endings, for groups who dislike a final dice roll or a turn-order finish:</p>
          <ul>
            <li><strong>If You Build It, You Will Leave</strong> — completing the sixth Module wins at the end of that turn. No evacuation, no Humanity Die.</li>
            <li><strong>Guilty Conscience</strong> — evacuation is required, but there is no Humanity Die. Complete the ship, get everyone home, win.</li>
            <li><strong>Simultaneous Endings</strong> — when someone launches, everyone else takes one final turn. Multiple successful launches share the victory.</li>
            <li><strong>Equality For All</strong> — everyone finishes the current round, so all players get equal turns. Multiple winners possible.</li>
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
        id: "mode-competitive",
        title: "Competitive (the main game)",
        tags: "competitive 2-6 players main mode recommended learn",
        html: `
          <p>2–6 players, roughly 20 minutes per player. High interaction: you cannot win without taking things from other players, because each of them holds a Blueprint you need.</p>
          <p>This is the mode the rest of this app describes, and the recommended way to learn the game.</p>
        `
      },
      {
        id: "mode-espionage",
        title: "Espionage Expansion",
        tags: "espionage expansion sabotage exploit cards active limit negotiate",
        html: `
          <p>An extra deck of 30 cards that adds depth rather than new mechanics. It was part of the original design and is considered core by many players, but is modular so early games stay simple.</p>
          <ul>
            <li>Shuffle the Espionage deck; mix the Espionage-marked Discovery and Relic cards into their decks.</li>
            <li>Flip your Command Board to the Espionage side and swap in the Espionage <strong>Negotiate</strong> card.</li>
            <li>Each card offers two options: <strong>Sabotage</strong> (a penalty for all opponents) or <strong>Exploit</strong> (a benefit for you). Choose one.</li>
            <li>Active cards are limited across the table: <strong>1</strong> in 2–3 players, <strong>2</strong> in 4–5, <strong>3</strong> at 6. Any one player may only have one active.</li>
          </ul>
          <p>Compatible with Competitive Mode only — not Euro, Solo or Co-op.</p>
        `
      },
      {
        id: "mode-events",
        title: "Planetary Events & Molten Core",
        tags: "planetary events molten core mini expansion discovery cards swingy remove",
        html: `
          <p><strong>Planetary Events</strong> is a 12-card mini-expansion of Discovery Cards that trigger global events. Shuffle them into the Discovery Deck after starting resources are gathered. When drawn, reveal and resolve immediately, then discard and draw a replacement.</p>
          <p><strong>Molten Core</strong> cards are the swingiest effects in the game — 40 Discovery Cards and 6 Relic Cards. They are recommended for the true Cysmic experience and equally recommended to remove for a more balanced, fair game. The designer explicitly flags them as the thing to cut if your group hates chaos.</p>
        `
      },
      {
        id: "mode-euro",
        title: "Euro-Mode",
        tags: "euro mode missions low conflict mission board blueprints market",
        html: `
          <p>For players who want the efficiency puzzle without the knife fight. 2–6 players, Competitive rules with these changes:</p>
          <ul>
            <li>Use only Discovery Cards marked with the Euro icon; lay 5 face up as a market.</li>
            <li>A <strong>Mission Board</strong> and Mission Cards replace combat as the main route to Blueprints — complete objectives to unlock them.</li>
            <li>Captured Units become a last resort rather than the plan.</li>
          </ul>
          <p>Player interaction still exists, but you can deliberately coexist and win on speed. Not compatible with Espionage or Planetary Events.</p>
        `
      },
      {
        id: "mode-solo",
        title: "Solo Mode",
        tags: "solo one player autopponent ai npc modules missions fog of war",
        html: `
          <p>One player against the <strong>Autopponent</strong>, a 1v1 competitive experience driven by card decks instead of a human.</p>
          <ul>
            <li>Blueprints come from <strong>Module Mission objectives</strong> rather than hostage trading.</li>
            <li>NPC factions build their own ships on the same mission logic — beat them or the planet explodes first.</li>
            <li>A form of fog of war means you do not know which opponent is hitting you until their Units appear.</li>
            <li>NPCs ignore resource bookkeeping, keeping maintenance low.</li>
          </ul>
          <p>Also the best way to playtest a faction before bringing it to a competitive table.</p>
        `
      },
      {
        id: "mode-coop",
        title: "Cooperative Mode — Save the Colonists",
        tags: "cooperative co-op save the colonists families casual difficulty colonists flags",
        html: `
          <p>1–6 players working together. A reverse tower defence: get <strong>Colonists</strong> — represented by Control Flags on Habitats — to move toward the Colony Ship before the planet dies.</p>
          <ul>
            <li>Grey Settlement colonists are worth <strong>3</strong>, yellow and orange Outpost colonists <strong>2</strong>, blue/purple/green Camp colonists <strong>1</strong>.</li>
            <li>Colonists <strong>panic</strong> when an adjacent hex collapses: the flag is tipped on its side and they flee away from the ship toward their home Habitat.</li>
            <li>Grey enemy Units spawn adjacent to the Colony Ship based on the chosen difficulty.</li>
            <li>Save enough colonists before a set number of spaces are destroyed, then launch together.</li>
          </ul>
          <p>Built for family game nights and casual groups.</p>
        `
      },
      {
        id: "mode-chess",
        title: "Cysmic Battle Chess",
        tags: "battle chess 1v1 two players chess variant king colony ship",
        html: `
          <p>A 1v1 chess variant played with Cysmic miniatures. When you take a piece, a battle is fought — and possibly a Fracture.</p>
          <p>There is no check or checkmate. You win by <strong>destroying the enemy Colony Ship</strong> (the king) or by <strong>marching your own to the far side of the board</strong>.</p>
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
        id: "gl-terms",
        title: "Key terms A–L",
        tags: "glossary definitions activate active battle dice blueprinted collapse combat space",
        html: `
          <table class="table">
            <tr><td>Activate (Unit)</td><td>Playing a Unit Command Card so all your Unlocked Units of that type perform its actions — or an effect activating a single Unit.</td></tr>
            <tr><td>Active</td><td>A Relic in a Relic Slot, or an Espionage Card in play. Anything else is Inactive.</td></tr>
            <tr><td>Battle Dice</td><td>Your Strike Die plus all Combat Dice in a Strike.</td></tr>
            <tr><td>Blueprinted Module</td><td>A Module you are allowed to build because you hold its Blueprint.</td></tr>
            <tr><td>Collapse</td><td>Destroy a space — usually via a Fracture, sometimes a card effect.</td></tr>
            <tr><td>Combat Space</td><td>A space where two opposing factions each have Units. Everyone there is Locked.</td></tr>
            <tr><td>Defeated</td><td A Unit assigned dice meeting its Health. Usually captured; sometimes destroyed instead.</td></tr>
            <tr><td>Destroyed</td><td>Returned to its owner's Reserve — different from captured.</td></tr>
            <tr><td>Final Combat Die Value</td><td>The value after Shields, Faction Abilities and Discovery modifiers.</td></tr>
            <tr><td>First Strike</td><td>The right to strike first in a Combat. Granted by whoever triggered the resolution.</td></tr>
            <tr><td>Locked</td><td>In a Combat space: cannot act, move, be activated, or use Early Warning.</td></tr>
          </table>
        `
      },
      {
        id: "gl-terms-2",
        title: "Key terms M–Z",
        tags: "glossary neutral opponent reactivate recall relocate rescue reserve resolve strike troop vehicle",
        html: `
          <table class="table">
            <tr><td>Neutral Habitat</td><td>One nobody controls.</td></tr>
            <tr><td>Reactivate</td><td>Resolve a Command Card you already played a second time.</td></tr>
            <tr><td>Recall</td><td>Return your own Troops from the planet to your Reserve to pay a Module's Influence cost.</td></tr>
            <tr><td>Relocate</td><td>Move a Unit by a card effect. Not a Move action. Includes Pick Up, Push and Pull.</td></tr>
            <tr><td>Rescue</td><td>Take your own Unit out of an opponent's Holding Area back to your Reserve.</td></tr>
            <tr><td>Reserve</td><td>Where your Units wait when they are neither on the planet nor captured.</td></tr>
            <tr><td>Strike</td><td>One player's attack in a Combat — never simultaneous.</td></tr>
            <tr><td>Strike Die</td><td>Blue for the Attacker, green for the Defender; rolled with Combat Dice, never in a Cyber Attack.</td></tr>
            <tr><td>Troop</td><td>Soldier, Miner or Speaker. Singular unit.</td></tr>
            <tr><td>Vehicle</td><td>Powermech or Harvester. Never a Troop.</td></tr>
            <tr><td>Your Combat</td><td>Any Combat your own Units are involved in.</td></tr>
          </table>
        `
      }
    ]
  },

  {
    id: "clarifications",
    tag: "clarifications",
    chip: "Clarify",
    title: "Clarifications & Table Rules",
    items: [
      {
        id: "cl-priority",
        title: "Order of priority",
        tags: "priority simultaneous effects order espionage reaction action relic faction active player turn order",
        html: `
          <p>When several effects fire at once and compete, resolve them in this order:</p>
          <ol class="steps">
            <li>Espionage Card</li>
            <li>Reaction Discovery Card</li>
            <li>Action Discovery Card</li>
            <li>Relic Card</li>
            <li>Faction Ability</li>
            <li>Active player</li>
            <li>Turn order</li>
          </ol>
        `
      },
      {
        id: "cl-timing",
        title: "Timing is not negotiable",
        tags: "timing reaction play when stated retcon first strike before dice",
        html: `
          <p>Cysmic is full of cascading effects, and almost every card states <em>exactly</em> when it may be played. You cannot rewind three actions to play the card you forgot.</p>
          <ul>
            <li>A reaction played "before the first strike" must be played <strong>before any dice are rolled</strong> — not after seeing the result.</li>
            <li>Once a player passes on playing Discovery modifiers, that window closes for both players.</li>
            <li>If a mistake is small and immediately fixable, fix it. If it has cascaded, it stands.</li>
          </ul>
          <div class="note"><b>Table rule.</b> Cysmic is self-policing. Ask each other to read abilities aloud. Most rules arguments come from skimming a card, not from a bad rule.</div>
        `
      },
      {
        id: "cl-mistakes",
        title: "Common mistakes",
        tags: "mistakes errors troop type vehicles influence evacuate locked holding cells tremor per unit",
        html: `
          <ul>
            <li><strong>"Troop" vs "Troop type".</strong> One is a single unit; the other is all of your units of that type.</li>
            <li><strong>Vehicles are not Troops.</strong> They cannot pay a Module's Influence cost or be Field Promoted.</li>
            <li><strong>Influence is never spent.</strong> It only moves with Habitat control.</li>
            <li><strong>Tremors are per unit, per action.</strong> Four Powermechs Jumpjet moving = four Tremors.</li>
            <li><strong>Locked Units cannot evacuate, escape, or be activated.</strong> They must be freed first.</li>
            <li><strong>Building a Module closes a Holding Cell.</strong> Trade your prisoners before you run out of room.</li>
            <li><strong>Everyone discards at the end of every turn</strong>, not just the active player.</li>
            <li><strong>Initiating a Combat is not resolving it.</strong> It can sit for several turns.</li>
            <li><strong>The Attacker/Defender status never grants First Strike.</strong></li>
          </ul>
        `
      },
      {
        id: "cl-cascade",
        title: "Cascade of Chaos",
        tags: "cascade chaos combinations effects designer ruling",
        html: `
          <p>The rulebook's official position on weird interactions:</p>
          <blockquote>Any time game effects can be combined with other game effects, the final outcome will be a result of all of those effects, compounded. This applies even when a player manipulates another player's components. If you think it could happen, you are probably right. Play out the scenario and include all possible interactions. Sit back and enjoy the chaos.</blockquote>
          <p>In short: this is that kind of game.</p>
        `
      }
    ]
  }
]);
