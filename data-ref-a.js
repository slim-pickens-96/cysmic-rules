window.CYSMIC_SECTIONS = (window.CYSMIC_SECTIONS || []).concat([
  {
    id: "planet",
    tag: "planet",
    chip: "Planet",
    title: "The Planet",
    items: [
      {
        id: "planet-board",
        title: "Board, layers, rings and Edge Pieces",
        page: "22",
        tags: "board rings layers edge pieces sphere spaces hex tiles",
        html: `
          <p>Although the board is a flat circle, gameplay takes place on a spherical planet. There is no true "edge": Units can always continue moving across the surface following the Global Movement Arrows.</p>
          <p>The board has two layers: the <strong>bottom layer</strong> of hexagonal spaces printed on the board, and the <strong>top layer</strong> of 127 hex tiles. Colony City lies at the center, surrounded by <strong>six rings</strong> of hex tiles, used when resolving Fractures to determine which tiles Collapse.</p>
          <p><strong>Edge Pieces</strong> form a continuous border. They only serve as reference (terrain wedges and Global Movement Arrows). They are never part of the planet surface, cannot be occupied by Units, and are not affected by Collapsing spaces.</p>
        `
      },
      {
        id: "planet-spaces",
        title: "Spaces",
        page: "22",
        tags: "spaces hex tile layer units habitat relic mountain",
        html: `
          <p>Both hex tiles (top layer) and hexagonal spaces (bottom layer) are called <strong>spaces</strong>.</p>
          <ul>
            <li>Units on the Planet Game Board are always in a space.</li>
            <li>Movement between spaces ignores whether they are on the top or bottom layer.</li>
            <li>A space may contain Units and/or a Habitat miniature, a Relic Token, or a Mountain miniature.</li>
          </ul>
        `
      },
      {
        id: "planet-terrain",
        title: "Terrain types and features",
        page: "22",
        tags: "desert forest rocky savannah tundra wetlands camp outpost settlement explorable lorium tunl lake mountain features",
        html: `
          <p>Each top-layer space has a terrain type and a feature. <strong>Terrain types:</strong> Desert, Forest, Rocky, Savannah, Tundra, Wetlands. Colony City has no terrain type; its feature is "Colony City."</p>
          <table class="table">
            <tr><th>Feature</th><th>Function</th></tr>
            <tr><td>Camp, Outpost, Settlement, Colony City</td><td>Locations for Habitats</td></tr>
            <tr><td>Explorable, Lorium</td><td>Resource gathering by Miners/Harvesters</td></tr>
            <tr><td>TUNL</td><td>Units may move between TUNL spaces</td></tr>
            <tr><td>Lake, Mountain</td><td>Impassable</td></tr>
          </table>
        `
      },
      {
        id: "planet-bottom",
        title: "Core terrain (bottom layer)",
        page: "22",
        tags: "abyss devastated bottom layer relic tokens core terrain",
        html: `
          <p>When a Collapse removes a hex tile, the bottom layer is revealed:</p>
          <ul>
            <li><strong>Abyss</strong> — impassable, like Lakes and Mountains.</li>
            <li><strong>Devastated</strong> — empty terrain. Units may enter and move through it, but it does not yield Lorium or Discovery Cards. When a Devastated space is first revealed, take a <strong>Relic Token</strong> from the supply and place it on the space.</li>
          </ul>
        `
      },
      {
        id: "planet-capacity",
        title: "Space Capacity",
        page: "23",
        tags: "space capacity three troops one vehicle two three limit combat factions six",
        html: `
          <p>Each space may contain, belonging to a single Faction:</p>
          <ul>
            <li><strong>up to 3 Troops</strong> in any combination (Speaker / Soldier / Miner), or</li>
            <li><strong>up to 2 Troops and 1 Vehicle</strong> (Powermech / Harvester) in any combination.</li>
          </ul>
          <p>If a Combat is initiated in a space, no more than two opposing Factions may have Units in it. Each Faction observes Space Capacity: up to 3 Units per Faction, no more than 1 Vehicle per Faction.</p>
          <div class="warn"><b>Space Capacity must be observed at all times.</b> Lake, Mountain and Abyss spaces cannot contain Units at any time. A Colony Ship's capacity is itself alone: it can never share its space with any other Unit, miniature or token, and when it enters a space, everything else there is destroyed.</div>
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
        id: "cy-board",
        title: "The Cysmograph Board",
        page: "24",
        tags: "cysmograph board track positions fracture zone accelerate",
        html: `
          <p>The Cysmograph represents the planet's instability: a track of numbered positions (6 down to 2), 2 empty positions, and a <strong>Fracture Zone</strong>.</p>
          <p>Tremors move the Tremor Token stack to the right along the track. When the stack reaches the Fracture Zone, a Fracture occurs. Over time, additional Tremor Tokens are permanently added to the track, causing Fractures to happen more frequently.</p>
        `
      },
      {
        id: "cy-tremor",
        title: "Tremors",
        page: "24",
        tags: "tremor advance cysmograph stack track fracture zone strike die",
        html: `
          <p>A Tremor is triggered by:</p>
          <ul>
            <li>Command Card Actions with a Tremor icon (each time the Action is performed),</li>
            <li>Strike Die results during Combat,</li>
            <li>some Discovery Cards.</li>
          </ul>
          <p><strong>Resolving a Tremor:</strong> advance the Tremor Token stack one position following the arrows on the track (they alternate up and down as the stack moves right). If the stack reaches the Fracture Zone, resolve a Fracture.</p>
          <p>"Advance the Cysmograph one position" is treated exactly like a Tremor.</p>
        `
      },
      {
        id: "cy-fracture",
        title: "Fracture Tokens",
        page: "24",
        tags: "fracture bag tokens landscape special false alarm devastated pull two more colony city 42 36",
        html: `
          <p>The player who triggered the Fracture always draws the Fracture Token. There are <strong>42</strong> tokens in the Fracture Bag:</p>
          <ul>
            <li><strong>36 Landscape Tokens</strong> — one side shows a terrain type; the other shows a row of collapsing spaces (distance from the center).</li>
            <li><strong>False Alarm (x2)</strong> — nothing happens; just reset the Cysmograph.</li>
            <li><strong>Devastated (x1)</strong> — destroy everything, including Relic Tokens, on all Devastated spaces as if they were Collapsing (no hex tiles to remove). Unlocked Units with Early Warning may escape to non-Devastated spaces.</li>
            <li><strong>Pull 2 More Tokens (x2)</strong> — discard this token and draw two more, resolving one at a time.</li>
            <li><strong>Colony City (x1)</strong> — Collapse the central Colony City space.</li>
          </ul>
        `
      },
      {
        id: "cy-resolve-fracture",
        title: "Resolving a Fracture",
        page: "24, 25",
        tags: "fracture steps collapse simultaneous reset cysmograph tremor token ring",
        html: `
          <ol class="steps">
            <li>Draw one Fracture Token from the bag and inspect both sides.</li>
            <li>If it is a Landscape Token, Collapse all indicated spaces in any order. Collapsing spaces are considered simultaneous.</li>
            <li>If it is a Special Token, resolve its effect immediately.</li>
            <li>Discard the token and return it to the game box.</li>
            <li><strong>Reset the Cysmograph:</strong> take one Tremor Token from the stack and place it on the leftmost empty position, then move the stack to the next leftmost empty position. This accelerates future Fractures.</li>
            <li>Place a Relic Token from the supply on each newly revealed Devastated space.</li>
          </ol>
          <div class="note"><b>Rings.</b> The planet is divided into 6 rings radiating from Colony City. The ring value is the number of spaces affected: a ring 1 Collapse removes 1 hex tile adjacent to Colony City; a ring 5 Collapse removes 5 hex tiles in that terrain.</div>
        `
      },
      {
        id: "cy-collapse",
        title: "Collapse",
        page: "25",
        tags: "collapse escape destruction removal relic token steps stabilize",
        html: `
          <p>Spaces usually Collapse during a Fracture, but may also Collapse via game effects (such as the Colony Ship's Stabilize action). When told to "Collapse a space," resolve it as below without drawing a Fracture Token or moving the Tremor stack. Only spaces with hex tiles can Collapse.</p>
          <ol class="steps">
            <li><strong>Escape:</strong> Unlocked Units with Early Warning may attempt escape. Colony Ships always escape.</li>
            <li><strong>Destruction:</strong> destroy everything remaining in the space. Return destroyed Units to their owners' Reserves.</li>
            <li><strong>Removal:</strong> remove the hex tile and any features (Habitat, Mountain, etc.) to the game box.</li>
            <li><strong>Relic Tokens:</strong> if a Devastated space is revealed, place a Relic Token from the supply on it.</li>
          </ol>
        `
      },
      {
        id: "cy-early-warning",
        title: "Early Warning: escape rules",
        page: "25",
        tags: "early warning escape adjacent impassable enemy capacity colony ship locked",
        html: `
          <p>Miners, Harvesters and Colony Ships always have Early Warning. Other Units may gain it through game effects or Faction Abilities. It works <strong>only if the Unit is Unlocked</strong> (Colony Ships are always Unlocked).</p>
          <ul>
            <li>The destination must be adjacent, not collapsing at the same time, not impassable (Lake, Mountain, Abyss), and not contain a Colony Ship.</li>
            <li>Enemy Units block escape, unless the escaping Unit is a Colony Ship.</li>
            <li>Space Capacity must be respected.</li>
            <li>Escaping Units may bring any/all friendly Units from the same space, but all must escape to the same space.</li>
            <li>If no valid destination exists, the Unit cannot escape and is destroyed.</li>
            <li>Colony Ships always escape: they move to an adjacent passable space and destroy everything in that space.</li>
            <li>If entering a space with a Relic Token, an escaping Unit may pick it up.</li>
          </ul>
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
        title: "Moving and adjacency",
        page: "26, 27",
        tags: "adjacency sides touch global movement arrows tunl layers move action",
        html: `
          <p>The maximum spaces a Unit can Move in one action equals its Movement Attribute; it may Move from 0 up to that limit.</p>
          <p>Two spaces are adjacent if at least one is true:</p>
          <ul>
            <li>their sides touch,</li>
            <li>they are Edge spaces with matching Global Movement Arrows,</li>
            <li>they are TUNL spaces.</li>
          </ul>
          <p>Adjacency ignores which layer the spaces are on. It also matters for Evacuation, Early Warning and Fleeing, among other mechanics.</p>
        `
      },
      {
        id: "mv-restrictions",
        title: "General restrictions",
        page: "26",
        tags: "impassable lake mountain abyss capacity enemy through pass",
        html: `
          <ul>
            <li><strong>Impassable terrain:</strong> no Unit may Move into or through Lake, Mountain, or Abyss spaces.</li>
            <li><strong>Space Capacity:</strong> a Unit cannot end its Move in a space if that would exceed Space Capacity. It may pass through temporarily.</li>
            <li><strong>Enemy Units:</strong> a Unit cannot Move through a space containing enemy Units.</li>
          </ul>
        `
      },
      {
        id: "mv-troops",
        title: "Troop & Vehicle movement",
        page: "26",
        tags: "troop vehicle movement colony ship friendly enemy combat engage two factions locked",
        html: `
          <ul>
            <li>Troops/Vehicles may Move through a space with their own Colony Ship but cannot end their Move there (exception: Evacuate).</li>
            <li>Troops/Vehicles cannot Move into or through a space containing an enemy Colony Ship.</li>
            <li>They may Move through a space at Space Capacity with friendly Unlocked Units, but may not end their Move there.</li>
            <li>They may Move into a Combat space already containing friendly Units, if Space Capacity allows. Entering Units become Locked.</li>
            <li>Units with Engage may Move into a space with Unlocked enemy Troops or Vehicles. This initiates a Combat; all Units there become Locked.</li>
            <li>Units without Engage cannot Move into or through a space containing only enemy Units.</li>
            <li>Once two opposing Factions are in the same space, no other Faction may enter or pass through it.</li>
            <li>A Locked Unit cannot Move. Units become Unlocked when no enemy Units remain in their space.</li>
          </ul>
        `
      },
      {
        id: "mv-colony",
        title: "Colony Ship movement",
        page: "26, 27",
        tags: "colony ship move destroy terrain habitat tunl global movement illegal destination relic",
        html: `
          <ul>
            <li>A Colony Ship cannot Move into Lakes, Mountains, Abyss spaces, or a space containing another Colony Ship.</li>
            <li>It may use Global Movement Arrows but cannot use TUNLs.</li>
            <li>When it enters a space, it destroys everything there including all terrain features (Habitats, TUNLs, etc.).</li>
            <li>Colony Ships cannot collect Relic Tokens; if one enters a space with a Relic Token, the token is destroyed.</li>
          </ul>
          <div class="note"><b>Note.</b> In the unlikely event a Colony Ship must Move but has no legal adjacent destination, it must Move to the nearest legal space, ignoring illegal spaces along the way.</div>
        `
      },
      {
        id: "mv-global",
        title: "Global Movement",
        page: "26",
        tags: "global movement arrows edge sphere wrap around",
        html: `
          <p>The board represents a sphere. Each Edge space is marked with a Global Movement Arrow, and Edge spaces are adjacent to all other Edge spaces with the same arrow pattern and color.</p>
          <ul>
            <li>Units may Move directly between Edge spaces with matching Global Movement Arrows.</li>
            <li>Global Movement Arrows remain functional even if their original Edge space Collapses.</li>
          </ul>
          <div class="note"><b>Designer's note.</b> Think of the board as a globe where movement "wraps around," so all players are equally close to one another. Global Movement often makes enemies much closer than they may appear.</div>
        `
      },
      {
        id: "mv-tunl",
        title: "T.U.N.L. (Tactical Underground Network Lattice)",
        page: "27",
        tags: "tunl tactical underground network lattice adjacency troops vehicles",
        html: `
          <ul>
            <li>All TUNL spaces are adjacent to each other.</li>
            <li>A TUNL space functions as a normal space to stop on or Move through if not using its TUNL feature.</li>
            <li>A Unit ending its Move in a TUNL space occupies it normally and is never "in the TUNL."</li>
            <li>TUNL spaces still obey Space Capacity.</li>
            <li>Only Troops and Vehicles may use TUNLs. Colony Ships cannot.</li>
          </ul>
        `
      },
      {
        id: "mv-jumpjet",
        title: "Jumpjet Movement",
        page: "27",
        tags: "jumpjet powermech ignore obstacles engage tunl relic token",
        html: `
          <p>Powermechs inherently have Jumpjets; other Units may gain them via a game effect. Jumpjets let Units ignore all obstacles while Moving (enemy Units, Combat Spaces, Lakes, Mountains, Abyss).</p>
          <ul>
            <li>The Unit must end its Move in a legal space.</li>
            <li>Units with Engage may initiate a Combat by landing in a space containing Unlocked enemy Units.</li>
            <li>Jumpjet Moves may use Global Movement Arrows but not TUNLs.</li>
            <li>Units performing a Jumpjet Move cannot pick up Relic Tokens in spaces they pass over.</li>
          </ul>
        `
      },
      {
        id: "mv-relic",
        title: "Collecting Relic Tokens",
        page: "27",
        tags: "relic token collect devastated draw two keep one move deploy place",
        html: `
          <p>If a Troop or Vehicle enters a Devastated space containing a Relic Token (by Move, Deploy, or Place), it may pick up the token.</p>
          <ul>
            <li>During a Move, the Unit does not need to stop and may continue Moving.</li>
            <li>Each Unit can collect only one Relic Token per Move action.</li>
            <li>Units using Jumpjet Move cannot pick up tokens they pass over.</li>
            <li>Colony Ships cannot collect Relic Tokens; the token is destroyed if a Colony Ship enters its space.</li>
          </ul>
          <p>When collected, return the Relic Token to the supply (players never keep Relic Tokens). Then draw <strong>two Relic Cards, keep one</strong>, and discard the other.</p>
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
        id: "cb-basics",
        title: "What a Combat is",
        page: "28",
        tags: "combat space two factions colony ship locked capture",
        html: `
          <p>Combat is a skirmish between Units from two Factions. Any space containing Units from two different Factions is a Combat Space. Each Combat is separate and always involves exactly two Factions (no third party can join). Its main purpose is to capture enemy Units.</p>
          <p>Only Troops and Vehicles participate. Colony Ships are never involved. All Units in a Combat Space are involved (none can "sit out") and are Locked.</p>
          <p>Combat occurs in two distinct steps: <strong>initiating</strong> a Combat, and <strong>resolving</strong> it, often several turns later.</p>
        `
      },
      {
        id: "cb-initiate",
        title: "Initiating a Combat",
        page: "28",
        tags: "initiate engage combat marker lock attacker defender",
        html: `
          <p>A Combat is initiated when a Unit with <strong>Engage</strong> (Soldiers or Powermechs) enters a non-Combat space containing enemy Units — usually via Move or Recruit/Deploy, but also by game effects.</p>
          <p>The player whose Unit initiated the Combat is the <strong>Attacker</strong>; the other is the <strong>Defender</strong>. The Attacker places a <strong>Combat Marker</strong> into their initiating Unit's back cavity. The marker signifies:</p>
          <ul>
            <li>This space is now a Combat Space.</li>
            <li>All Units in it are Locked (cannot Move, perform Actions, or use Early Warning).</li>
            <li>The side with the marker is the Attacker (important for Strike Dice).</li>
            <li>The Combat must be resolved when either the Attacker or Defender plays their Battle Command Card.</li>
            <li>Units from either Faction may join by entering the space, respecting Space Capacity.</li>
          </ul>
          <p>Only one marker is needed per Combat. The supply is considered unlimited.</p>
        `
      },
      {
        id: "cb-resolve",
        title: "Resolving a Combat",
        page: "28",
        tags: "resolve battle first strike select combat strike flee",
        html: `
          <p>A Combat is resolved when a player plays their Battle Command Card (forcing them to resolve all their Combats), or via a Bonus Action or game effect that resolves a single Combat. Resolution is alternating Strikes until one side is eliminated or Flees.</p>
          <ol class="steps">
            <li><strong>Select a Combat.</strong> Via Battle card: resolve all your Combats, one at a time, in any order. Via Bonus Action/effect: only one.</li>
            <li><strong>Determine First Strike.</strong> The player who triggered resolution gains First Strike. Certain cards or abilities may steal it. <strong>Attacker/Defender status does NOT determine First Strike.</strong></li>
            <li><strong>Strike or Flee.</strong> The player with First Strike decides. If unable to defeat the opponent (e.g., one Soldier vs. a Powermech), they must Flee.</li>
          </ol>
        `
      },
      {
        id: "cb-strike",
        title: "A Strike, step by step",
        page: "28, 29",
        tags: "strike steps battle dice roll strike die shields modifiers assign hits capture",
        html: `
          <ol class="steps">
            <li><strong>Collect Battle Dice.</strong> Attacker gains the blue Strike Die; Defender the green. Gather yellow and red Combat Dice equal to the Combat Attributes of your Units in the Combat.</li>
            <li><strong>Roll</strong> all Battle Dice. Apply any rerolls immediately.</li>
            <li><strong>Apply the Strike Die result:</strong> Reroll (one Combat Die of the depicted color), Value Modifier (add it to a Combat Die), or Tremor (trigger a Tremor; resolve any Fracture immediately).</li>
            <li><strong>Apply Shields.</strong> The non-striking player may decrease Combat Die values by −1 per Unit with Shield. Each Shield on a different Die; no Die affected by more than one Shield.</li>
            <li><strong>Play Discovery Cards as Combat Die Modifiers.</strong> The striking player may play 1 per Combat Die; then the non-striking player may do the same on any Die; alternate. When the non-striking player passes, no more may be played by either player. Modified values may exceed the printed values.</li>
            <li><strong>Assign Hits.</strong> Troops are defeated by one Die equal to or exceeding their Health. Vehicles are defeated by two Dice meeting their two Health values in a single Strike. Excess values or Dice do not carry over.</li>
            <li><strong>Capture or Destroy.</strong> Defeated Units are Captured into the striking player's Holding Area. Some effects destroy instead (return to owner's Reserve).</li>
            <li><strong>End of Strike.</strong> If only one Faction remains, Combat ends. Otherwise the other player chooses Strike or Flee.</li>
          </ol>
        `
      },
      {
        id: "cb-flee",
        title: "Fleeing and the Final Strike",
        page: "29",
        tags: "flee adjacent final strike no modifiers cannot flee",
        html: `
          <p>Instead of Striking, a player may retreat <strong>all</strong> of their Units together into an adjacent space with no enemy Units that is not impassable.</p>
          <ol class="steps">
            <li>Select the adjacent destination.</li>
            <li>The opponent may perform a <strong>Final Strike</strong> (only ever against Fleeing Units). The striking player rolls their Strike Die and the Units' Combat Dice and applies results to the fleeing Units. No modifiers of any kind — including Faction Abilities, Relic Cards, Discovery Cards, or other effects.</li>
            <li>Defeated Units are captured. Survivors move into the destination.</li>
            <li>Fleeing Units entering a Devastated space with a Relic Token may pick it up.</li>
          </ol>
          <div class="warn">If no valid destination exists, Units cannot Flee and must Strike. If they must Flee but cannot, all of the Units are defeated.</div>
        `
      },
      {
        id: "cb-end",
        title: "End of Combat",
        page: "29",
        tags: "end combat marker return unlocked remaining combats",
        html: `
          <p>Combat ends when only one side remains in the space, through Strikes or Fleeing:</p>
          <ul>
            <li>Return the Combat Marker to the supply.</li>
            <li>All remaining Units become Unlocked.</li>
            <li>If resolving via the Battle Command Card and other Combats remain, select another Combat to resolve.</li>
          </ul>
          <p>Typically, once you have an opponent's Blueprint, you no longer need to engage in Combat with them.</p>
        `
      },
      {
        id: "cb-example",
        title: "Worked example (pages 29–30)",
        page: "29, 30",
        tags: "example combat scenario orange blue shield discovery powermech soldier harvester speaker",
        html: `
          <p>Orange initiates with Soldiers; later moves in a Powermech. Blue plays Battle first, so Blue has First Strike, and as Defender takes the green Strike Die plus 1 red die (Soldier), 1 yellow (Speaker) and 3 yellow (Harvester). After both sides play Discovery modifiers, Blue's two hits defeat the orange Powermech (needs a 6 and a 4).</p>
          <p>Orange then Strikes with the blue Attacker Strike Die and 1 red die per remaining Soldier; Blue applies the Speaker's Shield. Orange captures Blue's Soldier (Health 4). Blue Strikes again, rerolls a yellow die from the Strike Die result, and defeats both orange Soldiers. Combat ends.</p>
          <p>See the full step-by-step on the rulebook pages for every die value.</p>
        `
      }
    ]
  }
]);
