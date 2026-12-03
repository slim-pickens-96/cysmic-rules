window.CYSMIC_SECTIONS = (window.CYSMIC_SECTIONS || []).concat([
  {
    id: "command",
    tag: "command",
    chip: "Command Cards",
    title: "Command Cards",
    items: [
      {
        id: "cc-overview",
        title: "Ten cards, two kinds",
        page: "14, 16",
        tags: "command cards tactic unit overview recruit upgrade battle negotiate anatomy",
        html: `
          <p>Each player has the same set of 10 Command Cards; all 10 start in your hand. There are two types:</p>
          <ul>
            <li><strong>Tactic</strong> (4): Recruit, Upgrade, Battle, Negotiate — your political and engineering maneuvers, each focused on a single purpose.</li>
            <li><strong>Unit</strong> (6): Soldiers, Miners, Speakers, Powermechs, Harvesters, Colony Ship — each lets you command all of your Units of that type at once. Their Actions are usually described as performed by your Units.</li>
          </ul>
          <p>A card shows its Name, Type, Unit Attributes, Unit Ability icons, Sections, Command Card Actions (gear icons), Tremor icons, and the Bonus Action Icons along the bottom.</p>
        `
      },
      {
        id: "cc-tremor",
        title: "Tremor icons on actions",
        page: "16, 24",
        tags: "tremor icon cysmograph advance jumpjet harvest dropship stabilize each time",
        html: `
          <p>Some Actions have a <strong>Tremor icon</strong> next to them. When you (or one of your Units) perform the Action, you must also perform a Tremor, which may cause a Fracture.</p>
          <p>A Tremor icon is triggered <strong>each time</strong> the action is performed, and <strong>each Unit</strong> performing an Action with a Tremor icon triggers a separate Tremor.</p>
          <p>The rulebook's Command Card Reference names these Tremors: each Harvester each time it Harvests; each Powermech each time it Jumpjet Moves; each Vehicle placed by Dropship Upgrade; and the Colony Ship after completing Stabilize.</p>
        `
      },
      {
        id: "cc-speakers",
        title: "Speakers (Influence Troop)",
        page: "54",
        tags: "speakers persuade field promote influence habitat control flag",
        html: `
          <p>Play to increase Influence, boosting Recruiting power and Lorium storage.</p>
          <p><strong>Persuade:</strong> for each Speaker in a space with a Habitat, place your Control Flag and increase Influence by that Habitat's value.</p>
          <p><strong>Field Promote:</strong> convert Unlocked Troops into other Troop types (you must have the Troop types in your Reserve). Speakers do not have to be in the same space as the target Unit; new Speakers do not activate this turn.</p>
          <div class="note"><b>Rulebook tip.</b> Deploy Soldiers, then promote them into Miners to save Influence during the Recruit action.</div>
        `
      },
      {
        id: "cc-miners",
        title: "Miners & Harvesters (Resource Units)",
        page: "54",
        tags: "miners harvesters mine explore harvest scavenge lorium discovery cards tremor",
        html: `
          <p>Play to generate Lorium and Discovery Cards.</p>
          <p><strong>Mine / Explore</strong> and <strong>Harvest / Scavenge:</strong> gain varying amounts of Lorium and Discovery Cards based on location. Multiple Resource Units may be in the same space, all generating Resources, but must still respect Space Capacity.</p>
          <p>Perform a <strong>Tremor for EACH Harvester EACH time</strong> they perform the Harvest action.</p>
          <div class="note"><b>Rulebook tip.</b> Upgrading Miners into Harvesters is always a profitable action. Upgrade in early turns to generate large amounts of Lorium and Discovery Cards before other players.</div>
          <p class="fine">The exact Lorium and Discovery amounts are printed on the Miners and Harvesters Command Cards, not in the rulebook text.</p>
        `
      },
      {
        id: "cc-soldiers",
        title: "Soldiers & Powermechs (Combat Units)",
        page: "54",
        tags: "soldiers powermechs move jumpjet neutralize engage combat capture tremor",
        html: `
          <p>Play to initiate Combat and capture enemy Units. Captured Units can be traded for Blueprints.</p>
          <p><strong>Move / Jumpjet:</strong> if ending in a space with an enemy Unit, Combat is <em>initiated</em> (not resolved). Locking enemy Units in Combat with a single Soldier can cost an opponent precious actions to resolve the Combat to Unlock their Units — and that's only if they win. Perform a <strong>Tremor for EACH Powermech EACH time</strong> they Jumpjet Move.</p>
          <p><strong>Neutralize:</strong> each Unlocked Soldier in a space with an enemy-controlled Habitat may remove the Control Flag (but does not claim it).</p>
          <div class="note"><b>Rulebook tip.</b> Use Powermech Jumpjets to land next to an enemy Colony Ship. Rolling 4 Combat Dice provides a good chance of a successful Cyber Attack.</div>
        `
      },
      {
        id: "cc-colony-ship",
        title: "Colony Ship (Mobile Base)",
        page: "54",
        tags: "colony ship stabilize move robotic construction evacuate mandatory crush",
        html: `
          <p>Play to build Modules, evacuate Units, or crush nearby enemies.</p>
          <p><strong>Stabilize — MANDATORY</strong> when you play this card. Move to an adjacent space and collapse the original. Destroy all Units/Habitats/tokens in the new space. Perform a Tremor after completing Stabilize.</p>
          <p><strong>Move:</strong> move into an adjacent space, destroying everything in the destination. No Tremor.</p>
          <p><strong>Robotic Construction:</strong> construct any number of Modules you can afford, with no Influence cost.</p>
          <p><strong>Evacuate:</strong> if your Colony Ship is complete, move Units to your Colony Ship space to prepare for Launch; when a Unit enters the space, place it in your Reserve. The rulebook notes this is the only place in the game where Evacuate exists.</p>
          <div class="note"><b>Rulebook tip.</b> Use the Blue Bonus Action in Command Column 001 to perform Robotic Construction or Evacuate without needing to play the Colony Ship Command Card.</div>
        `
      },
      {
        id: "cc-recruit",
        title: "Recruit",
        page: "55",
        tags: "recruit deploy motivate influence troops reserve",
        html: `
          <p>Play to bring new Units onto the board. Recruit and Deploy are two parts of the same action — which is why there is no gear icon next to Deploy.</p>
          <p><strong>Recruit:</strong> take Troops from your Reserve totaling equal to or less than your current Influence value. It's best to collect all the Units you want before Deploying any of them.</p>
          <p><strong>Deploy:</strong> place them in spaces with your controlled Habitats or spaces adjacent to your Colony Ship. Deploying Troops with Engage into spaces with enemies initiates a Combat, and your Units become the Attackers. Troops with or without Engage may Deploy into your existing Combats in valid Deploy Locations. Respect Space Capacity.</p>
          <p><strong>Motivate:</strong> Activate one of the Deployed Troops as if you played the Command Card for that Unit Type.</p>
          <div class="note"><b>Rulebook tip.</b> Play Recruit in one of the first three Command Columns to be able to Recruit again the same cycle by using the Reactivate Tactic Card Bonus Action in Command Column 004.</div>
        `
      },
      {
        id: "cc-upgrade",
        title: "Upgrade",
        page: "55",
        tags: "upgrade vehicle lorium dropship startup powermech harvester tremor",
        html: `
          <p>Play to transform Troops into Vehicles. Upgrade as many as you can afford and as Space Capacity allows.</p>
          <p><strong>Standard Upgrade:</strong> replace Unlocked Troops with their Vehicle equivalents at Deploy Locations. Pay Lorium to the supply based on the Vehicle cost.</p>
          <p><strong>Dropship Upgrade:</strong> upgrade an Unlocked Troop anywhere on the Planet Game Board for 1 additional Lorium per Vehicle. Perform a <strong>Tremor for EACH Vehicle</strong> placed this way.</p>
          <p><strong>Startup:</strong> Activate one of the Upgraded Vehicles as if you played the Command Card for that Unit Type. Don't forget Tremors from the Vehicle's Activation (a Powermech Jumpjet Move or a Harvester Harvest).</p>
          <div class="note"><b>Rulebook tip.</b> Play Recruit and Upgrade on consecutive turns to quickly Upgrade recently deployed Troops in your Deploy Locations and avoid Dropship Upgrade costs.</div>
        `
      },
      {
        id: "cc-battle",
        title: "Battle",
        page: "55",
        tags: "battle resolve combats first strike press luck chicken",
        html: `
          <p>Play to resolve Combats with <strong>First Strike</strong>. Playing it forces you to resolve <strong>all</strong> your Combats, one at a time, in any order.</p>
          <p>The rulebook calls it "a press-your-luck game of chicken": too early leaves you open to others initiating and resolving Combats when you can't easily react; too late leaves you vulnerable to First Strikes.</p>
          <div class="note"><b>Rulebook tip.</b> Play Recruit to Deploy all of your Soldiers. Then play your Soldiers card to start as many Combats as possible. Then play Battle as your next Command Card to resolve all of them before other players can react.</div>
        `
      },
      {
        id: "cc-negotiate",
        title: "Negotiate",
        page: "55",
        tags: "negotiate blueprints initiative infiltrate cyber attack resource trading captured gain",
        html: `
          <p>Play to gain Blueprints by trading Captured Units back to their owners, and more:</p>
          <ul>
            <li><strong>Initiative:</strong> take the First Player Marker for next cycle.</li>
            <li><strong>Infiltrate:</strong> gain an Espionage Card (Espionage Expansion only).</li>
            <li><strong>Cyber Attack:</strong> up to 3 attempts (see Cyber Attack).</li>
            <li><strong>Resource Trading:</strong> exchange Lorium, Relic Cards, Discovery Cards, Habitat Control and Captured Units. No Blueprints, Modules, or your own Units.</li>
            <li><strong>Gain Blueprints:</strong> exchange Captured Units from multiple Factions for their Blueprints as many times as you can with this one action. This saves actions over the Grey Bonus Action, which allows only one exchange.</li>
          </ul>
          <div class="note"><b>Rulebook tip.</b> Remember to Cyber Attack with Vehicles to increase your chances at success.</div>
        `
      },
      {
        id: "cc-which",
        title: "Which card should I play?",
        page: "60",
        tags: "cheat sheet quick reference units tactics summary back cover",
        html: `
          <p>From the back-cover reference:</p>
          <table class="table">
            <tr><th>Card</th><th>Does</th></tr>
            <tr><td>Soldiers</td><td>Start Combats</td></tr>
            <tr><td>Miners</td><td>Gain Lorium and Discovery Cards</td></tr>
            <tr><td>Speakers</td><td>Gain Influence • Change Troops</td></tr>
            <tr><td>Powermechs</td><td>Start Combats</td></tr>
            <tr><td>Harvesters</td><td>Gain Lorium and Discovery Cards</td></tr>
            <tr><td>Colony Ship</td><td>Build Modules (Spend Lorium) • Evacuate Units</td></tr>
            <tr><td>Recruit</td><td>Gain Troops (Based on Influence)</td></tr>
            <tr><td>Upgrade</td><td>Gain Vehicles (Spend Lorium)</td></tr>
            <tr><td>Battle</td><td>Gain Captured Units (Resolve Battles)</td></tr>
            <tr><td>Negotiate</td><td>Gain Blueprints (Trade Captured Units)</td></tr>
          </table>
        `
      }
    ]
  },

  {
    id: "bonus",
    tag: "bonus",
    chip: "Bonus Actions",
    title: "Bonus Actions",
    items: [
      {
        id: "ba-how",
        title: "How Bonus Actions work",
        page: "15, 17",
        tags: "bonus action icons columns colours grey five 29",
        html: `
          <p>After resolving your Played Command Card, you may perform <strong>one</strong> Bonus Action from the <strong>current Command Column</strong>, matching one of the Bonus Action Icons on the bottom of your Played card. If you select Grey, choose only one of its four options.</p>
          <p>The rulebook's Bonus Action Reference (pages 56–57) explains the more nuanced ones, listed below by Column. Colors are only given here where the rulebook text names them; the rest are shown on your Command Board.</p>
        `
      },
      {
        id: "ba-grey",
        title: "Grey — in every Column",
        page: "56",
        tags: "grey play discovery card gain discovery blueprint manually construct",
        html: `
          <ul>
            <li><strong>Play a Discovery Card:</strong> perform the action text of an Action Discovery Card OR gain the Rewards on the bottom of an Action or Reaction Discovery Card. If the Reward is a Bonus Action Icon, you are effectively using a Grey Bonus Action to perform a Bonus Action of another color anywhere on the Command Board.</li>
            <li><strong>Gain a Discovery Card:</strong> draw one from the top of the deck.</li>
            <li><strong>Gain a Blueprint by trading Captured Units to an opponent:</strong> only ONE Blueprint. Opponents cannot refuse. (Less efficient than Gain Blueprints on the Negotiate card.)</li>
            <li><strong>Pay Lorium and Recall Troops to Manually Construct a Module:</strong> only ONE Module. (Less efficient than Robotic Construction on the Colony Ship card.)</li>
          </ul>
        `
      },
      {
        id: "ba-col1",
        title: "Command Column 001",
        page: "56",
        tags: "column one 001 resolve combat first strike unit command card hand two discovery deploy troop lorium blue",
        html: `
          <ul>
            <li><strong>Resolve one of your Combats. Gain First Strike.</strong> Less efficient than the Battle card, but avoids playing it when you have a single Combat.</li>
            <li><strong>Perform an Action of a Unit Command Card in your hand</strong> (the Blue Bonus Action, per page 54): choose one Action on one of your Unit cards still in hand. All of your Unlocked Units of that type may perform it. Each Unit performing a Tremor Action triggers a separate Tremor.</li>
            <li><strong>Gain 2 Discovery Cards.</strong></li>
            <li><strong>Deploy 1 Troop of any type</strong> from your Reserve, ignoring its Influence cost.</li>
            <li><strong>Gain 2 Lorium.</strong></li>
          </ul>
        `
      },
      {
        id: "ba-col2",
        title: "Command Column 002",
        page: "56",
        tags: "column two 002 destroy troop flee deploy two rescue store lorium relic slot",
        html: `
          <ul>
            <li><strong>Destroy one enemy Troop in one of your Combats:</strong> it goes to its owner's Reserve. You do not capture it.</li>
            <li><strong>Flee a Combat without being fired upon:</strong> all your Units in one of your Combats Flee; the opponent does not get a Final Strike.</li>
            <li><strong>Deploy 2 Troops of any types</strong> from your Reserve, ignoring Influence cost.</li>
            <li><strong>Rescue one of your captured Troops</strong> (NOT a Vehicle) back to your Reserve.</li>
            <li><strong>Store 3 Lorium in an empty Relic Slot. These cannot be lost:</strong> transfer up to 3 Lorium to an empty Relic Slot (if neither is empty, you may discard an active Relic Card). They are immune to effects that make you lose Lorium, may be freely spent or moved back to your track, cannot be replenished except by this Bonus Action again, and do not count towards your storage limit.</li>
          </ul>
        `
      },
      {
        id: "ba-col3",
        title: "Command Column 003",
        page: "56, 57",
        tags: "column three 003 capture troop red played card field promote move three units relic card",
        html: `
          <ul>
            <li><strong>Capture one enemy Troop in one of your Combats</strong> (the Red Bonus Action in Column 3, per page 56): place it in your Holding Area. The rulebook calls it one of the most useful and most overlooked Bonus Actions.</li>
            <li><strong>Perform an Action of a previously played Unit Command Card:</strong> any action from a face-up Unit card in your play area; works like the Blue Bonus Action in Column 001.</li>
            <li><strong>Field Promote one of your Locked or Unlocked Troops:</strong> Speakers are not needed. Useful for turning a Miner or Speaker already Locked in Combat into a Soldier.</li>
            <li><strong>Move 3 of your Unlocked Units:</strong> a normal Move action with up to 3 different Units — e.g., to initiate Combats without playing the Soldiers or Powermechs card.</li>
            <li><strong>Gain a Relic Card:</strong> draw two, keep one. You may immediately activate it.</li>
          </ul>
        `
      },
      {
        id: "ba-col4",
        title: "Command Column 004",
        page: "57",
        tags: "column four 004 cyber attack red reactivate tactic colony city steal troop destroy relic",
        html: `
          <ul>
            <li><strong>Perform a Cyber Attack</strong> (the Cyber Attack Red Bonus Action, per page 31): only ONE attempt. (Negotiate allows up to 3.)</li>
            <li><strong>Reactivate a previously played Tactic Command Card. No Bonus:</strong> completely re-play any one of your face-up Tactic cards except the card you played this turn. Do not perform the Bonus Actions under it. Tactic cards only.</li>
            <li><strong>Pay one Resource to gain control of Colony City:</strong> giving up a Camp to take Colony City is a net gain of 4 Influence. You do not pay the Resource to Colony City's current controller.</li>
            <li><strong>Steal a captured enemy Troop from an opponent:</strong> take one enemy Troop (not a Vehicle, and not your own) from an opponent's Holding Area into yours.</li>
            <li><strong>Destroy an Active Relic:</strong> make an opponent discard one of their Active Relic Cards.</li>
          </ul>
        `
      },
      {
        id: "ba-col5",
        title: "Command Column 005",
        page: "57",
        tags: "column five 005 resolve any combat no captures reactivate unit upgrade exchange first player green lorium miners",
        html: `
          <ul>
            <li><strong>Resolve ANY combat. Attacker gains First Strike. No Captures:</strong> any Combat on the planet, even if you are not a combatant. All defeated Units are destroyed instead of captured.</li>
            <li><strong>Reactivate a previously played Unit Command Card. No Bonus:</strong> re-play any face-up Unit card except the one played this turn. Unit cards only.</li>
            <li><strong>Pay to Upgrade one of your Locked or Unlocked Troops:</strong> one Troop only. Standard Upgrade if it is in a Deploy Location, otherwise Dropship Upgrade (extra Lorium and a Tremor).</li>
            <li><strong>Exchange one Resource for the First Player Marker:</strong> take it from its owner and give them one of your Resources (your choice). They cannot refuse.</li>
            <li><strong>Gain Lorium from your Unlocked Miners and Harvesters:</strong> each on a Lorium space may Mine/Harvest, and Harvesters on an Explorable space may Scavenge, but you only gain Lorium (not Discovery Cards). Each Harvester that Harvests triggers a separate Tremor.</li>
          </ul>
        `
      }
    ]
  },

  {
    id: "units",
    tag: "units",
    chip: "Units",
    title: "Units",
    items: [
      {
        id: "unit-categories",
        title: "Troops, Vehicles and the Mobile Base",
        page: "18",
        tags: "troops vehicles mobile base soldier miner speaker powermech harvester colony ship types roles",
        html: `
          <table class="table">
            <tr><th>Category</th><th>Units</th></tr>
            <tr><td>Troops</td><td>Speaker (Influence), Miner (Resource), Soldier (Combat)</td></tr>
            <tr><td>Vehicles</td><td>Harvester (Resource), Powermech (Combat)</td></tr>
            <tr><td>Mobile Base</td><td>Colony Ship</td></tr>
          </table>
          <p>Per player: 10 Soldiers, 6 Miners, 5 Speakers, 2 Powermechs, 2 Harvesters, 1 Colony Ship. Miners upgrade to Harvesters; Soldiers upgrade to Powermechs.</p>
          <p>Your <strong>Colony Ship</strong> is a Mobile Base, not a Troop or Vehicle. It cannot be destroyed. It is treated as a Unit for movement but is immune to effects that specify Troops or Vehicles. It always occupies a space alone, and the space it occupies loses all terrain features including Habitats, TUNLs, Lorium, etc.</p>
          <p><strong>Roles:</strong> Soldiers/Powermechs initiate Combat and capture enemy Units. Miners/Harvesters collect Lorium and Discovery Cards. Speakers gain control of Habitats and change roles of other Troops. The Colony Ship is your base; complete its Modules to Launch and win.</p>
        `
      },
      {
        id: "unit-attributes",
        title: "The four attributes",
        page: "18",
        tags: "cost movement health combat attribute dice military support red yellow",
        html: `
          <ul>
            <li><strong>Cost</strong> — for a Troop, the Influence cost to Recruit it. For a Vehicle, the Lorium cost to Upgrade a Troop into it.</li>
            <li><strong>Movement</strong> — the maximum spaces it can move in one Move action, from zero up to that value.</li>
            <li><strong>Health</strong> — the value a Combat Die result must meet or exceed to defeat it. With two numbers (e.g., 6+4), both must be met or exceeded by two different Combat Die results in the same Strike.</li>
            <li><strong>Combat</strong> — the number of red (Military) and yellow (Support) Combat Dice it contributes to your Battle Dice.</li>
          </ul>
          <p>Values are printed at the top of each Unit Command Card and in the Reference Area at the bottom of your Command Board.</p>
          <p class="fine">Values that appear in the rulebook's worked examples (pages 29–31, 35): Soldier Health 4, 1 red die, Influence Cost 1; Speaker Health 3, 1 yellow die, Cost 2; Miner Cost 3; Harvester Health 5+3, 3 yellow dice; Powermech Health 6+4, 4 red dice. Check your cards for the rest.</p>
        `
      },
      {
        id: "unit-abilities",
        title: "Engage, Shield, Early Warning",
        page: "19",
        tags: "engage shield early warning abilities speakers miners harvesters colony ship",
        html: `
          <p>Each Unit Type has an inherent Ability. Units may gain more via game effects, but a Unit cannot gain an Ability it already has.</p>
          <ul>
            <li><strong>Engage</strong> — Combat Units (Soldiers and Powermechs) may enter a space containing enemy Units to initiate a Combat. This is your only means of initiating Combat.</li>
            <li><strong>Shield</strong> — Speakers can reduce damage against themselves or friendly Units in Combat.</li>
            <li><strong>Early Warning</strong> — Miners, Harvesters and Colony Ships can avoid being destroyed by escaping from a Collapsing space. Disabled for Locked Units.</li>
          </ul>
        `
      },
      {
        id: "unit-locked",
        title: "Locked vs Unlocked",
        page: "19",
        tags: "locked unlocked combat disabled activate early warning",
        html: `
          <p>When a Unit with Engage enters a space with an enemy Unit, a Combat is initiated and <strong>all Units in that space are Locked</strong>. Other Units (with or without Engage) entering a space with an existing Combat also become Locked.</p>
          <ul>
            <li>Locked Units cannot perform any Actions such as Move or any other Actions on their Command Cards.</li>
            <li>Effects that say "Activate an Unlocked Unit" cannot target a Locked Unit.</li>
            <li>Locked Units cannot use Early Warning.</li>
          </ul>
          <p>A Locked Unit becomes Unlocked when there are no enemy Units present in its space. All Units not in Combat are Unlocked. Colony Ships are always Unlocked.</p>
        `
      },
      {
        id: "unit-activate",
        title: "Activate & Reactivate",
        page: "18, 19",
        tags: "activate reactivate single unit command card effect",
        html: `
          <p><strong>Activate a Unit:</strong> perform the same steps as if you played that Unit's Command Card, using only that Unit.</p>
          <ol class="steps">
            <li>Choose an Unlocked Unit that meets the effect's requirements.</li>
            <li>Perform one Action from each Section, top to bottom, using only that Unit — even if you have not Played the card.</li>
            <li>You may skip Actions as normal. Tremor icons trigger Tremors as normal.</li>
            <li>Locked Units cannot be Activated.</li>
          </ol>
          <p><strong>Reactivate a Command Card:</strong> choose a Played Command Card in one of your Command Card Slots that meets the effect's requirements, and perform one Action from each Section as if you had just played it. Skips and Tremors work as normal; Locked Units still cannot be Activated.</p>
        `
      },
      {
        id: "unit-recruit",
        title: "Recruit & Deploy",
        page: "20",
        tags: "recruit deploy influence reserve deploy locations capacity engage relic token 21",
        html: `
          <ol class="steps">
            <li><strong>Choose Troops:</strong> select one or more Troops (Soldier, Miner, Speaker) from your Reserve with a total Cost equal to or less than your current Influence. At 21+ Influence you may ignore Influence Cost and Recruit any number. With no Troops in your Reserve, you cannot Recruit.</li>
            <li><strong>Deploy them:</strong> all recruited Troops must immediately be Deployed into your Deploy Locations — any space with a Habitat you control, any space granted by a game effect, or any space adjacent to your Colony Ship (including via Global Movement Arrows).</li>
          </ol>
          <p><strong>Deployment clarifications:</strong></p>
          <ul>
            <li>Cannot Deploy into impassable spaces (Lake, Mountain, Abyss) or into a space containing a Colony Ship.</li>
            <li>Cannot exceed Space Capacity.</li>
            <li>May Deploy a Unit with Engage into a Deploy Location containing Unlocked enemy Units (immediately initiates a Combat).</li>
            <li>May Deploy a Unit with or without Engage into a Deploy Location with an existing Combat involving friendly Units (it becomes Locked).</li>
            <li>You may split your Troops among multiple Deploy Locations.</li>
            <li>If the Deploy Location contains a Relic Token, immediately pick it up.</li>
          </ul>
        `
      },
      {
        id: "unit-promote",
        title: "Field Promote",
        page: "20",
        tags: "field promote swap troop type reserve cross training speakers",
        html: `
          <ol class="steps">
            <li>Select one Unlocked Troop (Soldier, Miner, Speaker) on the planet.</li>
            <li>Replace it with a Troop of a different type from your Reserve.</li>
            <li>Return the replaced Troop to your Reserve.</li>
          </ol>
          <ul>
            <li>Only one Troop each time the action is performed (each Activated Speaker may perform it).</li>
            <li>You must have the replacement Troop in your Reserve.</li>
            <li>Your Influence and the Unit's Cost are ignored.</li>
            <li>Locked Units cannot be Field Promoted (unless allowed by a specific game effect).</li>
          </ul>
        `
      },
      {
        id: "unit-upgrade",
        title: "Upgrade to Vehicles",
        page: "20",
        tags: "upgrade lorium dropship powermech harvester reserve space capacity",
        html: `
          <p>Soldier → Powermech, Miner → Harvester, paying the Vehicle's Lorium Cost.</p>
          <ol class="steps">
            <li>Select an Unlocked Soldier or Miner on the planet.</li>
            <li>Pay the Vehicle's Lorium Cost. If the Troop is not in one of your Deploy Locations, pay <strong>1 additional Lorium</strong> to "bring the Vehicle to them by Dropship."</li>
            <li>Replace the Troop with the Vehicle from your Reserve, and return the Troop to your Reserve.</li>
          </ol>
          <ul>
            <li>You must have the Vehicle in your Reserve and pay the full Lorium cost.</li>
            <li>The Upgrade cannot exceed Space Capacity.</li>
            <li>Locked Units cannot be Upgraded (unless allowed by a specific game effect).</li>
          </ul>
        `
      },
      {
        id: "unit-reserve",
        title: "Where your Units can be",
        page: "18",
        tags: "reserve captured on planet locations units",
        html: `
          <p>Your Units may be in one of three locations: <strong>on the Planet Board</strong>, <strong>captured by opponents</strong>, or in your <strong>Reserve</strong>. Your Reserve is where Units are kept until called upon, on the table in your player area — thematically inside your Colony Ship or your controlled Habitats.</p>
        `
      }
    ]
  },

  {
    id: "influence",
    tag: "influence",
    chip: "Influence",
    title: "Influence & Habitats",
    items: [
      {
        id: "inf-what",
        title: "What Influence does",
        page: "21, 34",
        tags: "influence recruit storage unlimited 21 cube never spent",
        html: `
          <p>Influence represents the population's support of your Faction leader, tracked with your Influence Cube on your Construction Board.</p>
          <div class="warn">Influence is <b>never spent</b>. It is not a currency and cannot be saved. It only increases or decreases when you gain or lose control of a Habitat.</div>
          <ul>
            <li><strong>Recruiting Troops:</strong> the maximum you can Recruit at once.</li>
            <li><strong>Lorium Storage:</strong> the maximum Lorium you can hold.</li>
          </ul>
          <p>At <strong>21 or more</strong> Influence it becomes unlimited (∞): Recruit any number of Troops and store any amount of Lorium. If you later drop below 21, move your cube down again.</p>
        `
      },
      {
        id: "inf-habitats",
        title: "Habitat values",
        page: "21",
        tags: "camp outpost settlement colony city values 1 2 3 5 habitat types",
        html: `
          <table class="table">
            <tr><th>Habitat</th><th>Influence</th></tr>
            <tr><td>Camp</td><td>1</td></tr>
            <tr><td>Outpost</td><td>2</td></tr>
            <tr><td>Settlement</td><td>3</td></tr>
            <tr><td>Colony City</td><td>5</td></tr>
          </table>
          <p>Your current Influence is always equal to your Starting Influence plus the total value of the Habitats you control.</p>
        `
      },
      {
        id: "inf-gain-lose",
        title: "Gaining and losing Habitats",
        page: "21",
        tags: "control flag gain lose take influence adjust neutral",
        html: `
          <p>Only one Faction may control a Habitat at a time. Neutral Habitats are uncontrolled.</p>
          <ul>
            <li><strong>Gain:</strong> place one of your Control Flags on the Habitat and move your Influence Cube up by its value.</li>
            <li><strong>Lose:</strong> remove your Control Flag and move your cube down by its value.</li>
            <li><strong>Take one from another Faction:</strong> they immediately lose control, and both players adjust Influence.</li>
          </ul>
          <p>Your Influence can never fall below the Starting Influence on your Faction Card.</p>
        `
      },
      {
        id: "inf-flags",
        title: "Control Flags (7 per Faction)",
        page: "21",
        tags: "control flags seven limit eighth remove resource",
        html: `
          <p>Each Faction has <strong>7 Control Flags</strong> and may control at most 7 Habitats. If you would gain an 8th, you must remove your choice of one of your existing Flags and place it on the new one, adjusting Influence accordingly.</p>
          <p>Control of a Habitat is a Resource. It may only be spent or traded when an Action or effect explicitly allows the exchange of Resources.</p>
        `
      },
      {
        id: "inf-storage",
        title: "Lorium storage thresholds",
        page: "21, 32",
        tags: "lorium storage track orange lines capacity 5 7 8 11 discard threshold",
        html: `
          <p>The orange lines across the Influence Track mark Lorium storage thresholds; they don't affect the cube's position. The first orange line above your Influence Cube marks your maximum Lorium storage.</p>
          <ul>
            <li>The first storage section holds <strong>5 Lorium</strong>.</li>
            <li>At <strong>7 Influence</strong> the cube crosses the second threshold, opening <strong>3</strong> more spaces (at 7 Influence you can hold up to 8 Lorium).</li>
            <li>At <strong>11 Influence</strong> it crosses the third threshold, opening <strong>2</strong> more. And so on.</li>
          </ul>
          <p>If the cube falls below a line, the section above it closes. You may be forced to discard excess Lorium at the end of the active turn.</p>
        `
      }
    ]
  }
]);
