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
        tags: "command cards tactic unit overview recruit upgrade battle negotiate",
        html: `
          <p>Everyone has the same ten Command Cards in hand at the start of the game.</p>
          <table class="table">
            <tr><th>Tactic</th><th>Purpose</th></tr>
            <tr><td>Recruit</td><td>Bring new Troops onto the planet</td></tr>
            <tr><td>Upgrade</td><td>Turn Troops into Vehicles</td></tr>
            <tr><td>Battle</td><td>Resolve your Combats, with First Strike</td></tr>
            <tr><td>Negotiate</td><td>Trade for Blueprints, hack, trade, take initiative</td></tr>
          </table>
          <table class="table">
            <tr><th>Unit</th><th>Commands every Unlocked Unit of that type</th></tr>
            <tr><td>Soldiers</td><td>Combat Troop</td></tr>
            <tr><td>Miners</td><td>Resource Troop</td></tr>
            <tr><td>Speakers</td><td>Influence Troop</td></tr>
            <tr><td>Powermechs</td><td>Combat Vehicle</td></tr>
            <tr><td>Harvesters</td><td>Resource Vehicle</td></tr>
            <tr><td>Colony Ship</td><td>Mobile Base</td></tr>
          </table>
        `
      },
      {
        id: "cc-tremor",
        title: "Tremor icons on actions",
        tags: "tremor icon cysmograph advance jumpjet harvest dropship mandatory stabilise",
        html: `
          <p>Some actions carry a <strong>Tremor icon</strong>. Every single time that action is performed, advance the Cysmograph one position. If the stack reaches the Fracture Zone, resolve a Fracture.</p>
          <p>Watch the per-unit wording: a Tremor is triggered <strong>per Unit per action</strong>. Four Powermechs all Jumpjet moving means four Tremors. Two Harvesters Harvesting means two Tremors.</p>
          <p>Actions that commonly carry Tremors: Powermech Jumpjet Move, Harvester Harvest, Dropship Upgrade, and the Colony Ship's mandatory Stabilize.</p>
        `
      },
      {
        id: "cc-recruit",
        title: "Recruit",
        tags: "recruit deploy motivate influence troops reserve",
        html: `
          <p><strong>Recruit:</strong> take Troops from your Reserve whose total Cost is equal to or less than your current Influence. At 21+ Influence your recruitment is effectively unlimited.</p>
          <p><strong>Deploy:</strong> place them in spaces with a Habitat you control, or spaces adjacent to your Colony Ship (including via Global Movement arrows). Recruiting and Deploying are one action — that is why Deploy has no gear icon.</p>
          <div class="note"><b>Tip.</b> Choose all the Troops you want before placing any of them, so you never lose track of what is left to deploy.</div>
          <p><strong>Motivate:</strong> immediately Activate one of the Troops you just deployed, resolving its own Unit Command Card.</p>
        `
      },
      {
        id: "cc-upgrade",
        title: "Upgrade",
        tags: "upgrade vehicle lorium dropship startup powermech harvester",
        html: `
          <p><strong>Standard Upgrade:</strong> replace an Unlocked Troop in one of your Deploy Locations with its Vehicle equivalent, paying Lorium equal to the Vehicle's cost.</p>
          <p><strong>Dropship Upgrade:</strong> upgrade an Unlocked Troop <em>anywhere</em> on the planet for <strong>1 extra Lorium</strong> per Vehicle. Each Vehicle placed this way triggers a Tremor.</p>
          <p><strong>Startup:</strong> Activate one of the Vehicles you just upgraded, resolving its own card — and any Tremors it triggers.</p>
          <p>Soldier → Powermech, Miner → Harvester. Upgrading Miners early is almost always profitable: Harvesters generate far more Lorium and Discovery Cards.</p>
        `
      },
      {
        id: "cc-battle",
        title: "Battle",
        tags: "battle resolve combats first strike press luck chicken",
        html: `
          <p>Playing Battle forces you to <strong>resolve all of your Combats</strong>, one at a time in any order, and gives you <strong>First Strike</strong> in each.</p>
          <p>This is a game of chicken. Play it too early and you leave yourself open; play it too late and an opponent takes First Strike on a fight you needed to win.</p>
          <div class="note"><b>Standard sequence.</b> Recruit to deploy your Soldiers, play Soldiers to open as many Combats as possible, then play Battle next turn to resolve them all before anyone can react.</div>
        `
      },
      {
        id: "cc-negotiate",
        title: "Negotiate",
        tags: "negotiate blueprints initiative infiltrate cyber attack resource trading captured",
        html: `
          <ul>
            <li><strong>Initiative:</strong> take the First Player Marker for the next cycle.</li>
            <li><strong>Infiltrate:</strong> gain an Espionage Card (Espionage Expansion only).</li>
            <li><strong>Cyber Attack:</strong> hack an adjacent enemy Colony Ship to steal its Blueprint.</li>
            <li><strong>Resource Trading:</strong> exchange Lorium, Relic Cards, Discovery Cards, Habitat control and Captured Units. Not Blueprints, Modules or your own Units.</li>
            <li><strong>Gain Blueprints:</strong> trade Captured Units back to their owners for Blueprints — <em>as many times as you can</em> with this one action.</li>
          </ul>
          <p>This is the most efficient Blueprint action in the game. The grey Bonus Action version lets you make only one exchange; Negotiate lets you empty your holding cells in a single turn.</p>
        `
      },
      {
        id: "cc-soldiers",
        title: "Soldiers & Powermechs",
        tags: "soldiers powermechs move jumpjet neutralise engage combat capture",
        html: `
          <p><strong>Move / Jumpjet:</strong> if a Unit ends its move in a space with enemy Units, a Combat is <em>initiated</em> — not resolved. Locking a single Soldier into an enemy stack can cost that player precious actions to free their Units.</p>
          <p>Powermechs inherently have <strong>Jumpjets</strong>: they ignore terrain, enemies and Combat spaces while moving, but must end in a legal space. Each Powermech triggers a <strong>Tremor every time</strong> it Jumpjet moves.</p>
          <p><strong>Neutralize:</strong> each Unlocked Soldier sharing a space with an enemy-controlled Habitat may remove that Control Flag — but does not claim it.</p>
          <div class="note"><b>Tip.</b> Jumpjet a Powermech next to an enemy Colony Ship. Four Combat Dice gives a strong chance of a successful Cyber Attack.</div>
        `
      },
      {
        id: "cc-miners",
        title: "Miners & Harvesters",
        tags: "miners harvesters mine explore harvest scavenge lorium discovery cards",
        html: `
          <p><strong>Mine / Explore</strong> (Miners) and <strong>Harvest / Scavenge</strong> (Harvesters) generate Lorium and Discovery Cards depending on the terrain and features they occupy. Multiple Resource Units can work the same space, respecting Space Capacity.</p>
          <p>Each Harvester triggers a <strong>Tremor every time</strong> it Harvests.</p>
          <div class="note"><b>Tip.</b> Upgrade Miners to Harvesters in the early turns to out-produce the table before anyone has built a war machine.</div>
        `
      },
      {
        id: "cc-speakers",
        title: "Speakers",
        tags: "speakers persuade field promote influence habitat control flag",
        html: `
          <p><strong>Persuade:</strong> for each Speaker in a space with a Habitat, place your Control Flag on it and raise your Influence by that Habitat's value.</p>
          <p><strong>Field Promote:</strong> swap an Unlocked Troop for a different Troop type from your Reserve. Speakers do not need to be in the same space as the target, and newly promoted Speakers do not activate this turn.</p>
          <div class="note"><b>Tip.</b> Deploy Soldiers, then Field Promote them into Miners to save Influence on the Recruit action.</div>
        `
      },
      {
        id: "cc-colony-ship",
        title: "Colony Ship",
        tags: "colony ship stabilise move robotic construction evacuate mandatory",
        html: `
          <p><strong>Stabilize — mandatory.</strong> When you play this card you must stabilise: move to an adjacent space and collapse the space you left, then trigger a Tremor.</p>
          <p><strong>Move:</strong> move to an adjacent space and destroy everything there. No Tremor.</p>
          <p><strong>Robotic Construction:</strong> build any number of Modules you can afford, paying <em>Lorium only</em> — no Influence cost.</p>
          <p><strong>Evacuate:</strong> only possible once the ship is complete. Move Unlocked Units into the ship's space; each one that enters returns to your Reserve as if boarding.</p>
          <div class="warn">Evacuate exists on this card and nowhere else. If you burn it, you cannot evacuate this cycle except through the blue Bonus Action in Column 001.</div>
        `
      },
      {
        id: "cc-which",
        title: "Which card should I play?",
        tags: "cheat sheet quick reference units tactics summary",
        html: `
          <table class="table">
            <tr><th>Card</th><th>Reach for it when…</th></tr>
            <tr><td>Soldiers</td><td>You want to open Combats and pin enemies down</td></tr>
            <tr><td>Miners</td><td>You need Lorium or Discovery Cards</td></tr>
            <tr><td>Speakers</td><td>You need Influence, recruits or a Troop swap</td></tr>
            <tr><td>Powermechs</td><td>You need to reach a fight or a Colony Ship quickly</td></tr>
            <tr><td>Harvesters</td><td>You want a big resource turn — mind the Tremors</td></tr>
            <tr><td>Colony Ship</td><td>You are ready to build Modules or Evacuate</td></tr>
            <tr><td>Recruit</td><td>Your Reserve is full and you need bodies on the board</td></tr>
            <tr><td>Upgrade</td><td>You have Troops worth converting into Vehicles</td></tr>
            <tr><td>Battle</td><td>Your Combats are set up and you want First Strike</td></tr>
            <tr><td>Negotiate</td><td>Your holding cells are full of prisoners</td></tr>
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
        tags: "bonus action icons columns colours grey five 29",
        html: `
          <p>Your Command Board holds <strong>29 unique Bonus Actions</strong> across five columns. Each column has five coloured actions plus one grey section holding four shared options. Actions get stronger from left to right.</p>
          <p>Each turn you perform <strong>one</strong> Bonus Action from the <strong>current column</strong>, whose colour matches one of the icons on the card you played. If you use the grey icon, choose one of its four options.</p>
          <p>You resolve it <em>after</em> your Command Card's actions.</p>
        `
      },
      {
        id: "ba-grey",
        title: "Grey — available in every column",
        tags: "grey play discovery card gain discovery blueprint manually construct",
        html: `
          <ul>
            <li><strong>Play a Discovery Card</strong> — use its Action text, or take its Rewards.</li>
            <li><strong>Gain a Discovery Card</strong> — draw the top card.</li>
            <li><strong>Gain a Blueprint by trading Captured Units</strong> — one exchange only, and the opponent cannot refuse.</li>
            <li><strong>Manually Construct a Module</strong> — pay Lorium and Recall Troops, one Module only.</li>
          </ul>
          <p>The grey options are the "less efficient" versions of things the coloured columns and Command Cards do better. They exist so that you are never completely stuck.</p>
        `
      },
      {
        id: "ba-col1",
        title: "Column 001",
        tags: "column one resolve combat first strike unit command card two discovery deploy troop lorium",
        html: `
          <ul>
            <li><strong>Resolve one of your Combats, gaining First Strike.</strong> Cheaper than playing Battle when you only have one fight to finish.</li>
            <li><strong>Perform an action of a Unit Command Card still in your hand.</strong> All your Unlocked Units of that type may perform the chosen action — and trigger separate Tremors where relevant.</li>
            <li><strong>Gain 2 Discovery Cards.</strong></li>
            <li><strong>Deploy 1 Troop</strong> of any type from your Reserve, ignoring its Influence cost.</li>
            <li><strong>Gain 2 Lorium.</strong></li>
          </ul>
        `
      },
      {
        id: "ba-col2",
        title: "Column 002",
        tags: "column two destroy troop flee deploy two rescue store lorium relic slot",
        html: `
          <ul>
            <li><strong>Destroy one enemy Troop</strong> in one of your Combats — it returns to its owner's Reserve. You do <em>not</em> capture it.</li>
            <li><strong>Flee a Combat without being fired upon</strong> — no Final Strike.</li>
            <li><strong>Deploy 2 Troops</strong> of any types, ignoring Influence cost.</li>
            <li><strong>Rescue one of your captured Troops</strong> (not a Vehicle) back to your Reserve.</li>
            <li><strong>Store 3 Lorium in an empty Relic Slot.</strong> Those tokens cannot be lost to any effect, do not count against storage, and can be spent or moved back freely.</li>
          </ul>
        `
      },
      {
        id: "ba-col3",
        title: "Column 003",
        tags: "column three capture troop played card field promote move three units relic card",
        html: `
          <ul>
            <li><strong>Capture one enemy Troop</strong> in one of your Combats. One of the best and most overlooked actions on the board.</li>
            <li><strong>Perform an action of a previously played Unit Command Card</strong> that is face up in your play area.</li>
            <li><strong>Field Promote one of your Troops</strong> — Locked <em>or</em> Unlocked. Turning a Locked Miner into a Soldier mid-fight can flip a battle someone thought was won. No Speaker required.</li>
            <li><strong>Move 3 of your Unlocked Units</strong> — a normal Move each, ideal for opening Combats without the Soldiers card.</li>
            <li><strong>Gain a Relic Card</strong> — draw two, keep one, and you may activate it immediately.</li>
          </ul>
        `
      },
      {
        id: "ba-col4",
        title: "Column 004",
        tags: "column four cyber attack reactivate tactic colony city steal troop destroy relic",
        html: `
          <ul>
            <li><strong>Perform a Cyber Attack</strong> — one attempt only.</li>
            <li><strong>Reactivate a previously played Tactic Command Card</strong>, with no bonus action. Effectively a second turn from Recruit, Upgrade, Battle or Negotiate. One of the strongest actions in the game.</li>
            <li><strong>Pay one Resource to take control of Colony City.</strong> Swapping a Camp for Colony City is a net +4 Influence.</li>
            <li><strong>Steal a captured enemy Troop</strong> from an opponent's Holding Area (a Troop, not a Vehicle).</li>
            <li><strong>Destroy an Active Relic</strong> — make an opponent discard it.</li>
          </ul>
        `
      },
      {
        id: "ba-col5",
        title: "Column 005",
        tags: "column five resolve any combat no captures reactivate unit upgrade exchange first player lorium miners",
        html: `
          <ul>
            <li><strong>Resolve ANY Combat; the Attacker gains First Strike; no captures.</strong> You do not need to be involved. All defeated Units are destroyed rather than captured.</li>
            <li><strong>Reactivate a previously played Unit Command Card</strong>, with no bonus action.</li>
            <li><strong>Upgrade one of your Troops</strong>, Locked or Unlocked — one only. Standard cost in a Deploy Location, otherwise Dropship (+1 Lorium and a Tremor).</li>
            <li><strong>Exchange one Resource for the First Player Marker.</strong> The current holder cannot refuse.</li>
            <li><strong>Gain Lorium from your Unlocked Miners and Harvesters</strong> — but Lorium only, no Discovery Cards. Each Harvest still triggers its Tremor.</li>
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
        title: "What counts as what",
        tags: "troops vehicles mobile base soldier miner speaker powermech harvester colony ship types",
        html: `
          <table class="table">
            <tr><th>Category</th><th>Units</th></tr>
            <tr><td>Troops</td><td>Soldier (combat), Miner (resource), Speaker (influence)</td></tr>
            <tr><td>Vehicles</td><td>Powermech (combat), Harvester (resource)</td></tr>
            <tr><td>Mobile Base</td><td>Colony Ship — neither Troop nor Vehicle</td></tr>
          </table>
          <p>This distinction decides almost everything. A rule that says "Troop" hits one unit; a rule that says <strong>"Troop type"</strong> means <em>all</em> of your units of that type. Vehicles are never Troops and cannot pay a Module's Influence cost.</p>
          <div class="note"><b>Tip.</b> The Colony Ship is immune to anything that targets Troops or Vehicles, cannot be destroyed, and always occupies a space alone — destroying everything else in it.</div>
        `
      },
      {
        id: "unit-attributes",
        title: "The four attributes",
        tags: "cost movement health combat attribute dice military support",
        html: `
          <ul>
            <li><strong>Cost</strong> — for a Troop, Influence to Recruit it. For a Vehicle, Lorium to Upgrade a Troop into it.</li>
            <li><strong>Movement</strong> — the maximum number of spaces it may move in one action, from 0 up to that value.</li>
            <li><strong>Health</strong> — the Combat Die value that must be met or exceeded to defeat it. Some Units print two numbers (e.g. 6+4): both must be met by two different dice in the <em>same</em> Strike.</li>
            <li><strong>Combat</strong> — how many red <strong>Military</strong> and yellow <strong>Support</strong> dice it adds to your Battle Dice.</li>
          </ul>
          <p>Values are printed on each Unit Command Card and repeated in the reference strip at the bottom of your Command Board.</p>
        `
      },
      {
        id: "unit-abilities",
        title: "Engage, Shield, Early Warning",
        tags: "engage shield early warning abilities speakers miners harvesters colony ship",
        html: `
          <p><strong>Engage</strong> — Soldiers and Powermechs may move into a space holding enemy Units to initiate a Combat. This is the <em>only</em> way to start a Combat.</p>
          <p><strong>Shield</strong> — Speakers reduce damage: each Speaker in a Combat lets the defender lower one incoming Combat Die by 1.</p>
          <p><strong>Early Warning</strong> — Miners, Harvesters and Colony Ships can escape a collapsing space. A Unit can never gain the same ability twice.</p>
          <div class="warn">Early Warning is disabled while a Unit is <b>Locked</b> in Combat. A Miner trapped mid-battle dies with the hex.</div>
        `
      },
      {
        id: "unit-locked",
        title: "Locked vs Unlocked",
        tags: "locked unlocked combat disabled activate early warning",
        html: `
          <p>When a Unit with Engage enters a space containing enemy Units, a Combat begins and <strong>every Unit in that space becomes Locked</strong>. Any other Unit that later enters that space — whether it has Engage or not — is Locked too.</p>
          <p>A Locked Unit:</p>
          <ul>
            <li>cannot Move or perform any actions on its Command Card,</li>
            <li>cannot be targeted by "Activate an Unlocked Unit" effects,</li>
            <li>cannot use Early Warning.</li>
          </ul>
          <p>A Unit becomes <strong>Unlocked</strong> the moment no enemy Units remain in its space. Colony Ships are always Unlocked.</p>
        `
      },
      {
        id: "unit-activate",
        title: "Activate & Reactivate",
        tags: "activate reactivate single unit command card effect",
        html: `
          <p><strong>Activate a Unit:</strong> when an effect tells you to activate an Unlocked Unit, resolve that Unit's own Command Card for that one Unit — one action from each section, top to bottom, skipping what you like. Locked Units cannot be activated.</p>
          <p><strong>Reactivate a Command Card:</strong> choose a card already face up in one of your Command Card Slots and resolve it again as though freshly played. Note whether the effect specifies a <em>Tactic</em> or <em>Unit</em> card.</p>
        `
      },
      {
        id: "unit-recruit",
        title: "Recruit & Deploy",
        tags: "recruit deploy influence reserve deploy locations capacity engage relic token",
        html: `
          <p>Choose Troops from your Reserve totalling no more than your Influence, then deploy them to your <strong>Deploy Locations</strong>:</p>
          <ul>
            <li>any space with a Habitat you control,</li>
            <li>any space adjacent to your Colony Ship (including via Global Movement arrows),</li>
            <li>any space granted by a card or effect.</li>
          </ul>
          <p>You may split them across several locations. You cannot deploy into Lakes, Mountains or Abyss, into a Colony Ship's space, or beyond Space Capacity.</p>
          <p>Deploying a Unit with Engage into a space with Unlocked enemies immediately starts a Combat. Deploying into an existing friendly Combat locks the new Unit. If the destination holds a Relic Token, pick it up straight away.</p>
        `
      },
      {
        id: "unit-promote",
        title: "Field Promote",
        tags: "field promote swap troop type reserve cross training speakers",
        html: `
          <p>Swap an Unlocked Troop on the planet for a <strong>different Troop type from your Reserve</strong>, returning the replaced Troop to your Reserve.</p>
          <ul>
            <li>One Troop per use of the action — but each activated Speaker may do it.</li>
            <li>You must physically have the replacement in your Reserve.</li>
            <li>Influence and Cost are ignored.</li>
            <li>Locked Troops cannot be promoted, unless a specific effect allows it.</li>
          </ul>
          <p>Field Promote is the cheapest way to fix a bad deployment — or to turn a harmless Miner into a Soldier the moment a fight finds it.</p>
        `
      },
      {
        id: "unit-upgrade",
        title: "Upgrade to Vehicles",
        tags: "upgrade lorium dropship powermech harvester reserve space capacity",
        html: `
          <p>Soldiers upgrade to <strong>Powermechs</strong>; Miners upgrade to <strong>Harvesters</strong>. Pay the Vehicle's Lorium cost and swap the miniature for one from your Reserve.</p>
          <ul>
            <li>In a Deploy Location: normal cost.</li>
            <li>Anywhere else: <strong>+1 Lorium</strong> for the dropship, and a Tremor if an action says so.</li>
          </ul>
          <p>The upgrade cannot exceed Space Capacity, and Locked Units cannot be upgraded unless an effect permits it.</p>
        `
      },
      {
        id: "unit-reserve",
        title: "The Reserve",
        tags: "reserve captured on planet locations units",
        html: `
          <p>Each of your Units is always in exactly one of three places:</p>
          <ul>
            <li><strong>On the planet</strong> — a miniature on the board.</li>
            <li><strong>Captured</strong> — in an opponent's Holding Area.</li>
            <li><strong>In your Reserve</strong> — in your play area, thematically aboard your ship or inside your controlled Habitats.</li>
          </ul>
          <p>You cannot Launch while Units are on the planet or captured — unless you are willing to leave them, and roll for it.</p>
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
        tags: "influence recruit storage unlimited 21 cube never spent",
        html: `
          <p>Influence is the population's faith in your leadership. It is tracked with the orange cube on your Construction Board.</p>
          <div class="warn">Influence is <b>never spent</b>. It is a value, not a currency. It only rises and falls with Habitat control.</div>
          <p>It sets two things:</p>
          <ul>
            <li><strong>Recruitment power</strong> — the total Cost of Troops you may Recruit at once.</li>
            <li><strong>Lorium storage</strong> — how much Lorium you can hold.</li>
          </ul>
          <p>At <strong>21 or more</strong> your Influence becomes effectively unlimited: recruit anything, store any amount, until you drop back below 21.</p>
        `
      },
      {
        id: "inf-habitats",
        title: "Habitat values",
        tags: "camp outpost settlement colony city values 1 2 3 5 habitat types",
        html: `
          <table class="table">
            <tr><th>Habitat</th><th>Influence</th></tr>
            <tr><td>Camp</td><td>1</td></tr>
            <tr><td>Outpost</td><td>2</td></tr>
            <tr><td>Settlement</td><td>3</td></tr>
            <tr><td>Colony City</td><td>5</td></tr>
          </table>
          <p>Only one faction controls a Habitat at a time; uncontrolled Habitats are neutral. Your Influence always equals your Starting Influence plus the total value of Habitats you control.</p>
        `
      },
      {
        id: "inf-gain-lose",
        title: "Gaining and losing Habitats",
        tags: "control flag gain lose take influence adjust flag",
        html: `
          <ul>
            <li><strong>Gain:</strong> place a Control Flag on the Habitat and move your cube up by its value.</li>
            <li><strong>Lose:</strong> remove your flag and move your cube down by its value.</li>
            <li><strong>Take one from a rival:</strong> they remove their flag and drop immediately; you add yours and rise.</li>
          </ul>
          <p>Your Influence can never fall below the Starting Influence printed on your Faction Card.</p>
        `
      },
      {
        id: "inf-flags",
        title: "Seven flags, seven Habitats",
        tags: "control flags seven limit eighth remove resource",
        html: `
          <p>Each faction has <strong>7 Control Flags</strong> and may therefore control at most <strong>7 Habitats</strong>. If you would gain an eighth, you must first remove one of your existing flags and adjust Influence for both.</p>
          <p>Habitat control is a <strong>Resource</strong>: it may be spent or traded whenever a rule allows resources to change hands, and one Habitat always counts as one Resource regardless of its value.</p>
        `
      },
      {
        id: "inf-storage",
        title: "Lorium storage thresholds",
        tags: "lorium storage track orange lines capacity 5 7 11 discard",
        html: `
          <p>The Lorium Track on your Construction Board is gated by orange lines. The first line above your Influence Cube is your maximum storage.</p>
          <ul>
            <li>The first section holds <strong>5 Lorium</strong>.</li>
            <li>At <strong>7 Influence</strong> the next threshold opens 3 more spaces.</li>
            <li>At <strong>11 Influence</strong> it opens 2 more, and so on.</li>
          </ul>
          <p>Lose Influence and the section closes — you must discard down to the new limit at the end of that turn. At 21+ Influence, store as much as you like.</p>
        `
      }
    ]
  }
]);
