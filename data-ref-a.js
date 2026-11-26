window.CYSMIC_SECTIONS = (window.CYSMIC_SECTIONS || []).concat([
  {
    id: "planet",
    tag: "planet",
    chip: "Planet",
    title: "The Planet",
    items: [
      {
        id: "planet-board",
        title: "Board, rings and edge pieces",
        tags: "board rings layers edge pieces globes spaces hex tiles",
        html: `
          <p>The planet is built in two layers: the printed hexagonal spaces underneath and <strong>127 hex tiles</strong> on top. Colony City sits at the centre, surrounded by <strong>six rings</strong>. Fracture Tokens name a ring — and the ring number is also the number of spaces that collapse.</p>
          <p>The <strong>Edge pieces</strong> form a continuous border. They are never part of the planet: Units cannot stand on them, and they do not collapse. They exist to show where each terrain wedge is and to print the Global Movement arrows.</p>
          <p>Both top-layer tiles and the spaces beneath them are simply called <strong>spaces</strong>. Movement ignores which layer a space belongs to.</p>
        `
      },
      {
        id: "planet-terrain",
        title: "Terrain types and features",
        tags: "desert forest rocky savannah tundra wetlands camp outpost settlement explorable lorium tunl lake mountain",
        html: `
          <p>Six <strong>terrain types</strong>: Desert, Forest, Rocky, Savannah, Tundra, Wetlands. Colony City has no terrain type.</p>
          <table class="table">
            <tr><th>Feature</th><th>What it does</th></tr>
            <tr><td>Camp / Outpost / Settlement</td><td>Where Habitats sit — value 1 / 2 / 3</td></tr>
            <tr><td>Colony City</td><td>The central Habitat — value 5</td></tr>
            <tr><td>Explorable</td><td>Miners and Harvesters Scavenge here</td></tr>
            <tr><td>Lorium</td><td>Miners and Harvesters Mine here</td></tr>
            <tr><td>TUNL</td><td>Tactical Underground Network Lattice — all TUNLs are adjacent</td></tr>
            <tr><td>Lake / Mountain</td><td>Impassable</td></tr>
          </table>
        `
      },
      {
        id: "planet-bottom",
        title: "The layer underneath",
        tags: "abyss devastated bottom layer relic tokens core terrain",
        html: `
          <p>Collapsing a space removes its hex tile and reveals what is underneath.</p>
          <ul>
            <li><strong>Abyss</strong> — impassable, like Lakes and Mountains. Nothing can enter it.</li>
            <li><strong>Devastated</strong> — empty ground. Units may enter and cross it, but it yields no Lorium and no Discovery Cards. When it is first revealed, place a <strong>Relic Token</strong> on it.</li>
          </ul>
          <p>Devastated spaces are the only way to get Relic Tokens — and the only way to reach Relic Cards, which grant lasting abilities.</p>
        `
      },
      {
        id: "planet-capacity",
        title: "Space Capacity",
        tags: "space capacity three troops one vehicle two three limit combat factions",
        html: `
          <p>A space may hold, for a single faction:</p>
          <ul>
            <li><strong>up to 3 Troops</strong> in any combination, <em>or</em></li>
            <li><strong>up to 2 Troops and 1 Vehicle</strong> in any combination.</li>
          </ul>
          <p>Space Capacity holds <strong>at all times</strong>. You may pass <em>through</em> a friendly space that is full, but you may not end your move there.</p>
          <p>In a Combat, no more than two factions may occupy the space, and each observes its own capacity — so a maximum of 6 miniatures, 1 Vehicle each.</p>
          <div class="warn">A Colony Ship's capacity is itself alone. It can never share a space, and destroys everything in any space it enters.</div>
        `
      }
    ]
  },

  {
    id: "cysmograph",
    tag: "cysmograph",
    chip: "Cysmograph",
    title: "Tremors, Fractures & Collapse",
    items: [
      {
        id: "cy-tremor",
        title: "Tremors",
        tags: "tremor advance cysmograph stack track fracture zone",
        html: `
          <p>A Tremor is caused by:</p>
          <ul>
            <li>any Command Card action carrying a <strong>Tremor icon</strong> — every single time it is performed,</li>
            <li>certain <strong>Strike Die</strong> results in Combat,</li>
            <li>some Discovery Cards.</li>
          </ul>
          <p><strong>Resolve it</strong> by advancing the Tremor Token stack one position, following the alternating up-and-down arrows toward the Fracture Zone. If it reaches the Fracture Zone, resolve a <strong>Fracture</strong>.</p>
          <p>"Advance the Cysmograph one position" means exactly this — treat it as a Tremor.</p>
        `
      },
      {
        id: "cy-fracture",
        title: "Fractures and the Fracture Bag",
        tags: "fracture bag tokens landscape special false alarm devastated pull two colony city",
        html: `
          <p>The player who triggered the Fracture always draws the token. The bag holds <strong>42 tokens</strong>:</p>
          <ul>
            <li><strong>36 Landscape Tokens</strong> — one side names a terrain type, the other shows a ring / row of collapsing spaces.</li>
            <li><strong>2 False Alarm</strong> — nothing happens, just reset the Cysmograph.</li>
            <li><strong>1 Devastated</strong> — destroy everything on every Devastated space, Relic Tokens included.</li>
            <li><strong>2 Pull 2 More</strong> — discard and draw two more, resolving one at a time.</li>
            <li><strong>1 Colony City</strong> — collapse the central Colony City space.</li>
          </ul>
        `
      },
      {
        id: "cy-resolve-fracture",
        title: "Resolving a Fracture",
        tags: "fracture steps collapse simultaneous reset cysmograph tremor token",
        html: `
          <ol class="steps">
            <li>Draw one Fracture Token and inspect both sides.</li>
            <li>If it is a Landscape Token, collapse all indicated spaces in any order — they count as simultaneous.</li>
            <li>If it is a Special Token, resolve its effect immediately.</li>
            <li>Discard the token back to the box.</li>
            <li><strong>Reset the Cysmograph:</strong> take one Tremor Token out of the stack, place it on the leftmost empty position, then move the remaining stack to the next leftmost empty position.</li>
          </ol>
          <p>That reset is why Fractures accelerate: every one permanently shortens the track, so the next comes sooner.</p>
          <div class="note"><b>Ring = count.</b> A ring-1 token collapses 1 tile next to Colony City. A ring-5 token collapses 5 tiles in that terrain.</div>
        `
      },
      {
        id: "cy-collapse",
        title: "How a space collapses",
        tags: "collapse escape destruction removal relic token steps",
        html: `
          <ol class="steps">
            <li><strong>Escape</strong> — Unlocked Units with Early Warning may flee to an adjacent space. Colony Ships always escape.</li>
            <li><strong>Destruction</strong> — everything else in the space is destroyed and returned to its owner's Reserve.</li>
            <li><strong>Removal</strong> — remove the hex tile and all features (Habitat, Mountain, TUNL) from the board.</li>
            <li><strong>Relic Tokens</strong> — if a Devastated space is revealed, place a Relic Token from the supply.</li>
          </ol>
          <p>Only spaces that still have a hex tile can collapse. Collapses can also be caused directly by card effects — in that case skip the token draw and the Cysmograph movement.</p>
        `
      },
      {
        id: "cy-early-warning",
        title: "Escaping: the Early Warning rules",
        tags: "early warning escape adjacent impassable enemy capacity colony ship locked",
        html: `
          <p>Miners, Harvesters and Colony Ships have Early Warning inherently. Others may gain it.</p>
          <ul>
            <li>The Unit must be <strong>Unlocked</strong> — locked Units die.</li>
            <li>The destination must be adjacent, passable, not collapsing at the same time, and free of any Colony Ship.</li>
            <li><strong>Enemy Units block escape</strong>, except for a Colony Ship.</li>
            <li>Space Capacity must be respected.</li>
            <li>An escaping Unit may bring any or all friendly Units from the same space — but they must all go to the <em>same</em> destination.</li>
            <li>If no legal destination exists, the Unit is destroyed.</li>
            <li>A Colony Ship always escapes: it moves to an adjacent passable space and <strong>destroys everything there</strong>.</li>
          </ul>
          <p>An escaping Unit may pick up a Relic Token in the space it enters.</p>
        `
      }
    ]
  },

  {
    id: "movement",
    tag: "movement",
    chip: "Movement",
    title: "Movement",
    items: [
      {
        id: "mv-adjacency",
        title: "Adjacency",
        tags: "adjacency sides touch global movement arrows tunl layers",
        html: `
          <p>Two spaces are adjacent when any of these is true:</p>
          <ul>
            <li>their sides touch,</li>
            <li>they are Edge spaces sharing the same Global Movement arrow,</li>
            <li>they are both TUNL spaces.</li>
          </ul>
          <p>Layers are irrelevant. Adjacency also governs Evacuation, Early Warning and Fleeing — not just movement.</p>
        `
      },
      {
        id: "mv-restrictions",
        title: "General restrictions",
        tags: "impassable lake mountain abyss capacity enemy through pass",
        html: `
          <ul>
            <li><strong>Impassable terrain:</strong> no Unit may enter or pass through a Lake, Mountain or Abyss.</li>
            <li><strong>Capacity:</strong> you cannot <em>end</em> a move in a space that would exceed Space Capacity, though you may pass through.</li>
            <li><strong>Enemy Units:</strong> you cannot move through a space containing enemy Units.</li>
            <li><strong>Two factions only:</strong> once two opposing factions share a space, no third faction may enter or pass through it.</li>
          </ul>
        `
      },
      {
        id: "mv-colony",
        title: "Colony Ship movement",
        tags: "colony ship move destroy terrain habitat tunl global movement illegal destination",
        html: `
          <p>A Colony Ship may not move into Lakes, Mountains, Abyss, or another Colony Ship. It may use Global Movement arrows but <strong>never TUNLs</strong>.</p>
          <p>When it enters a space it destroys <em>everything</em> there — Units, Habitats, TUNL features, tokens — and the space loses all terrain features. Relic Tokens in its path are destroyed, not collected.</p>
          <p>Troops and Vehicles may move through their own Colony Ship's space but cannot end there, except during Evacuate.</p>
          <div class="note"><b>Rare case.</b> If a Colony Ship must move but has no legal adjacent destination, it moves to the nearest legal space, ignoring illegal spaces on the way.</div>
        `
      },
      {
        id: "mv-global",
        title: "Global Movement",
        tags: "global movement arrows edge sphere wrap around",
        html: `
          <p>The board is a flat disc that behaves like a sphere. Every Edge space carries a coloured Global Movement arrow, and all Edge spaces with the <strong>same arrow</strong> are adjacent.</p>
          <p>Global Movement keeps working even if the original Edge space has collapsed — the arrows are printed on the Edge pieces, which never collapse.</p>
          <p>This is why nobody is ever truly far away. Many players discover an enemy is one move from their Colony Ship far too late.</p>
        `
      },
      {
        id: "mv-tunl",
        title: "T.U.N.L.",
        tags: "tunl tactical underground network lattice cave adjacency troops vehicles",
        html: `
          <p>The <strong>Tactical Underground Network Lattice</strong>: every TUNL space is adjacent to every other TUNL space, across the whole planet.</p>
          <ul>
            <li>A TUNL space also functions normally, stopping or passing as an ordinary space.</li>
            <li>Ending your move there does not put you "in the tunnel" — you occupy the space.</li>
            <li>TUNL spaces still obey Space Capacity.</li>
            <li>Only Troops and Vehicles may use them. Colony Ships cannot.</li>
          </ul>
        `
      },
      {
        id: "mv-jumpjet",
        title: "Jumpjets and Relic pickups",
        tags: "jumpjet powermech ignore obstacles engage tunl relic token collect",
        html: `
          <p><strong>Jumpjets</strong> let a Unit ignore every obstacle while moving — enemy Units, Combat spaces, Lakes, Mountains, Abyss — but it must <em>end</em> in a legal space. Powermechs have them inherently; others can gain them.</p>
          <ul>
            <li>A Unit with Engage may Jumpjet straight into a space with Unlocked enemies to start a Combat.</li>
            <li>Jumpjets may use Global Movement arrows but not TUNLs.</li>
            <li>They cannot pick up Relic Tokens they pass over.</li>
          </ul>
          <p><strong>Relic Tokens:</strong> a Troop or Vehicle entering a Devastated space holding one may collect it — during a move it need not stop, but each Unit collects at most one per Move action. Return the token to the supply, then draw <strong>two Relic Cards and keep one</strong>.</p>
        `
      }
    ]
  },

  {
    id: "combat",
    tag: "combat",
    chip: "Combat",
    title: "Combat",
    items: [
      {
        id: "cb-initiate",
        title: "Initiating a Combat",
        tags: "initiate engage combat marker lock attacker defender two factions",
        html: `
          <p>A Combat is initiated when a Unit with <strong>Engage</strong> — a Soldier or Powermech — enters a non-Combat space containing enemy Units. This usually happens through Move or Recruit/Deploy.</p>
          <p>The player who moved in is the <strong>Attacker</strong>, and places a <strong>Combat Marker</strong> in the back cavity of their initiating miniature. From then on:</p>
          <ul>
            <li>the space is a <strong>Combat Space</strong>,</li>
            <li>all Units in it are <strong>Locked</strong>,</li>
            <li>the marker's owner is the Attacker (this decides the Strike Die later),</li>
            <li>the Combat must be resolved when either side plays the Battle Command Card,</li>
            <li>reinforcements from either faction may still enter, respecting Space Capacity.</li>
          </ul>
          <div class="warn">Initiating is not resolving. A Combat can sit frozen on the board for several turns, pinning both sides' Units in place.</div>
        `
      },
      {
        id: "cb-resolve",
        title: "Resolving a Combat",
        tags: "resolve battle first strike select combat strike flee",
        html: `
          <p>A Combat resolves when a player plays <strong>Battle</strong> (resolving <em>all</em> their Combats, one at a time, in any order), or via a Bonus Action or effect (one Combat only).</p>
          <p>Combats resolve as <strong>alternating Strikes</strong> until one side is eliminated or flees. Strikes are not simultaneous, so <strong>First Strike</strong> decides everything.</p>
          <ol class="steps">
            <li><strong>Select the Combat.</strong></li>
            <li><strong>Determine First Strike</strong> — whoever triggered the resolution gets it. Cards and abilities can steal it. Attacker/Defender status does <em>not</em> grant First Strike.</li>
            <li><strong>Strike or Flee</strong> — the player with First Strike chooses.</li>
          </ol>
        `
      },
      {
        id: "cb-strike",
        title: "Resolving a Strike, step by step",
        tags: "strike steps battle dice roll strike die shields modifiers assign hits capture",
        html: `
          <ol class="steps">
            <li><strong>Collect Battle Dice.</strong> Attacker takes the blue Strike Die, Defender the green. Add red Military and yellow Support dice equal to your Units' Combat values.</li>
            <li><strong>Roll</strong> all of them, applying any rerolls immediately.</li>
            <li><strong>Apply the Strike Die result</strong> — reroll one die of the depicted colour, apply a value modifier, or trigger a Tremor (resolving any Fracture immediately).</li>
            <li><strong>Apply Shields.</strong> The defender lowers one Combat Die by 1 per Speaker. Each Shield hits a different die; no die can be shielded twice.</li>
            <li><strong>Play Discovery Cards as modifiers.</strong> The striker modifies each die, then the defender, alternating. Once the defender passes, nobody may play more. Values may exceed what is printed on the die.</li>
            <li><strong>Assign hits.</strong> Troops die to a single die meeting their Health. Vehicles need <em>two</em> dice meeting both their Health values in the same Strike. Nothing carries over.</li>
            <li><strong>Capture or destroy</strong> — defeated Units normally go to your Holding Area; effects that say "destroy" return them to their owner's Reserve.</li>
            <li><strong>End the Strike</strong> — if only one faction remains, the Combat ends. Otherwise the opponent now chooses Strike or Flee.</li>
          </ol>
        `
      },
      {
        id: "cb-shields",
        title: "Shields and Discovery modifiers",
        tags: "shield speaker minus one discovery card modifiers alternating pass",
        html: `
          <p>Every <strong>Speaker</strong> in the Combat gives the defending side a Shield: −1 to one incoming Combat Die. Shields are applied before Discovery Cards, and each die can only be shielded once.</p>
          <p>Then the striker modifies one die per Discovery Card, the defender responds, and you alternate. <strong>When the defender passes, the window closes for both players.</strong> Values can be pushed above the die's printed face.</p>
          <div class="note"><b>Hold a card back.</b> Passing early is a commitment. Many combats are decided by who has one more modifier in hand.</div>
        `
      },
      {
        id: "cb-flee",
        title: "Fleeing and the Final Strike",
        tags: "flee adjacent final strike no modifiers destroyed cannot flee",
        html: `
          <p>Instead of striking, a player may retreat <strong>all</strong> of their Units together into one adjacent space with no enemy Units and no impassable terrain.</p>
          <ol class="steps">
            <li>Choose a legal adjacent destination.</li>
            <li>The opponent may make a <strong>Final Strike</strong> against the fleeing Units — Combat Dice only, with <em>no modifiers of any kind</em>: no Faction Abilities, Relic Cards, Discovery Cards or other effects.</li>
            <li>Defeated Units are captured; survivors move into the destination.</li>
            <li>Fleeing into a Devastated space with a Relic Token allows a pickup.</li>
          </ol>
          <div class="warn">If there is no legal destination, a Unit cannot flee and must Strike. If it is forced to flee but cannot, every Unit is defeated.</div>
        `
      },
      {
        id: "cb-end",
        title: "Ending a Combat",
        tags: "end combat marker return unlocked remaining combats",
        html: `
          <p>When only one side remains in the space, the Combat ends. Return the Combat Marker to the supply and <strong>all remaining Units become Unlocked</strong>.</p>
          <p>If you were resolving via the Battle Command Card and other Combats remain, pick the next one and start again.</p>
          <p>Colony Ships are never involved in Combat — they cannot be attacked, destroyed, or dragged into a fight.</p>
        `
      }
    ]
  }
]);
