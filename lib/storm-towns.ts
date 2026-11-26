export type StormTown = {
  slug: string;
  name: string;
  /** Local nickname or common short name, where there is one */
  nickname?: string;
  /** Long Beach Island town */
  lbi?: boolean;
  /** Meta description, under 160 characters */
  description: string;
  intro: string;
  debrisHeading: string;
  debris: string[];
  localNote: string;
  faqs: { q: string; a: string }[];
  /** Existing junk removal page that covers this town, if there is one */
  junkPage?: { href: string; label: string };
};

const LBI = { href: "/long-beach-island", label: "Long Beach Island junk removal" };

// Order matters: barrier island and bayside towns come first (hub list and sitemap).
export const STORM_TOWNS: StormTown[] = [
  {
    slug: "long-beach-township",
    nickname: "LBT",
    lbi: true,
    name: "Long Beach Township",
    description: "Storm debris removal in Long Beach Township, LBI. Flooded ground-level storage, deck boards, fencing and wet furniture hauled. Call (609) 384-5223.",
    intro: "Long Beach Township runs in separate stretches of the Island, from Holgate through Brant Beach up to North Beach and Loveladies, with ocean on one side and Barnegat Bay on the other. A nor'easter can leave bay water in garages on one block and drifted sand and broken dune fencing on the next.",
    debrisHeading: "What storms leave behind from Holgate to Loveladies",
    debris: ["Soaked contents of ground-level storage under raised homes", "Broken sand fencing, boardwalk planks and beach debris on private lots", "Outdoor showers, lattice and enclosure panels torn loose", "Patio furniture, grills and kayaks damaged by bay water"],
    localNote: "Many homes here are second homes, so owners often call us after a neighbor or property manager reports damage. Tell us the section you are in and where the pile is.",
    faqs: [
      { q: "I am not on the Island right now. Can you still haul the debris?", a: "Call us and we can talk through access, where the debris is and what should stay. Take or request photos of the damage before anything is moved." },
      { q: "Do you remove sand along with debris?", a: "Ask when you call and describe how much there is and what is mixed into it. Leave dunes and dune grass alone and check township rules before moving beach sand." },
    ],
    junkPage: LBI,
  },
  {
    slug: "beach-haven",
    nickname: "Queen City",
    lbi: true,
    name: "Beach Haven",
    description: "Storm debris removal in Beach Haven, NJ. Wet carpet, waterlogged furniture, fencing and flood debris hauled off the south end of LBI. (609) 384-5223.",
    intro: "Beach Haven sits low toward the south end of LBI, where bayside streets can take on water during a strong coastal storm. The cleanup is usually a ground floor's worth of wet belongings plus whatever the wind moved around the yard.",
    debrisHeading: "Typical Beach Haven flood and wind debris",
    debris: ["Water-damaged couches, mattresses and rugs from ground-level rooms", "Ruined refrigerators, freezers and washers from flooded utility areas", "Porch rails, lattice and fence panels from older cottages", "Shop and restaurant fixtures that sat in floodwater"],
    localNote: "Streets near Bay Village and the bay fill up with curbside piles after a flood. If you want yours gone without waiting on a scheduled pickup, we load it from the house or driveway.",
    faqs: [
      { q: "Can you haul debris from a flooded business in Beach Haven?", a: "Yes, tell us what is damaged, such as shelving, fixtures, coolers or stock, so we can plan the load." },
      { q: "Should I wait to throw out wet carpet?", a: "Photograph it first for your records, then get it out of the house as soon as you safely can, because wet carpet and padding grow mold quickly." },
    ],
    junkPage: LBI,
  },
  {
    slug: "surf-city",
    lbi: true,
    name: "Surf City",
    description: "Storm cleanup in Surf City, NJ. We haul downed limbs, fence panels, siding, shingles and flood-damaged furnishings on LBI. Call (609) 384-5223.",
    intro: "Surf City packs houses close together between the ocean and the bay, so loose material from one yard often ends up in the next. After high wind the pile tends to be siding, shingles, fence sections and outdoor furniture, with soaked belongings on the bayside blocks.",
    debrisHeading: "Wind and water cleanup in Surf City",
    debris: ["Vinyl siding, shingles and trim that blew off", "Fence sections, gates and trash enclosures", "Broken umbrellas, chairs and beach carts", "Damp boxes, rugs and furniture from low bayside garages"],
    localNote: "Side yards here are narrow. Our crew carries items out by hand, so nothing needs to be dragged to the curb before we arrive.",
    faqs: [
      { q: "The pile is behind the house. Is that a problem?", a: "No. Tell us about gates, stairs and how narrow the walkway is, and the crew will carry it out." },
      { q: "Do you do roof repairs after wind damage?", a: "No. We haul away loose and removed roofing and siding. A roofing contractor should handle anything still attached or unsafe." },
    ],
    junkPage: LBI,
  },
  {
    slug: "ship-bottom",
    lbi: true,
    name: "Ship Bottom",
    description: "Storm debris hauling in Ship Bottom, NJ. Flooded garage contents, wet drywall, carpet and yard debris removed near the causeway. (609) 384-5223.",
    intro: "Ship Bottom is where the Route 72 causeway lands on LBI, and its bayside streets and the Boulevard can flood when tides run high. Cleanup here often means ground-floor units, shop back rooms and garages that took on water.",
    debrisHeading: "Common debris near the causeway",
    debris: ["Wet drywall, insulation and flooring cut out of ground-floor rooms", "Swollen cabinets, particle board furniture and mattresses", "Damaged retail displays and storeroom stock", "Signs, awning material and fence boards brought down by wind"],
    localNote: "Our base area is across the bridge in Manahawkin, so Ship Bottom is the closest part of the Island for us. Check road and bridge conditions before heading over yourself.",
    faqs: [
      { q: "Will you take drywall my contractor already removed?", a: "Yes, torn-out drywall, insulation and flooring can be hauled. Bagging loose insulation makes loading cleaner." },
      { q: "Can you come while the street is still flooded?", a: "Our truck needs safe, passable roads. Call us and we will set a time once the water is down." },
    ],
    junkPage: LBI,
  },
  {
    slug: "harvey-cedars",
    lbi: true,
    name: "Harvey Cedars",
    description: "Storm debris removal in Harvey Cedars, NJ. Dock lumber, dune fencing, decking and water-damaged belongings hauled from LBI. (609) 384-5223.",
    intro: "Harvey Cedars is one of the narrowest parts of LBI, where ocean surge and bay flooding can reach the same property. Debris often includes deck and dock lumber, dune fencing and the contents of low storage rooms.",
    debrisHeading: "Ocean side and bay side debris in Harvey Cedars",
    debris: ["Splintered decking, dock boards and walkway planks", "Tangled sand fence and washed-up beach debris on your lot", "Kayaks, paddle boards and boat gear damaged beyond use", "Wet furniture and bedding from lower levels"],
    localNote: "Let us know whether the debris is oceanside or bayside and whether the driveway is clear of sand, so we know where the truck can sit.",
    faqs: [
      { q: "Can you take broken dock sections?", a: "We haul loose dock boards and lumber that are on dry, safe ground. Anything still in the water needs a marine contractor first." },
      { q: "Do you cut up large lumber?", a: "Describe the size when you call so we know what we are loading before we come out." },
    ],
    junkPage: LBI,
  },
  {
    slug: "barnegat-light",
    lbi: true,
    name: "Barnegat Light",
    description: "Storm cleanup in Barnegat Light, NJ. Downed limbs, broken fencing, marine gear and flood debris hauled from the north end of LBI. (609) 384-5223.",
    intro: "Barnegat Light takes weather from the inlet, the ocean and the bay at the north tip of LBI. It also has more trees than much of the Island, so limbs and brush show up alongside fencing and waterlogged gear from around the docks.",
    debrisHeading: "North end debris: limbs, gear and fencing",
    debris: ["Cedar, pine and holly limbs brought down by wind", "Damaged fishing gear, coolers and dock box contents", "Fence panels, shed doors and outdoor shower walls", "Salt-soaked carpet and furniture from low rooms"],
    localNote: "Around Viking Village and the bayfront, debris is often mixed gear and lumber. Set aside fuel cans, batteries and chemicals, and ask the borough how to dispose of them.",
    faqs: [
      { q: "Do you cut down damaged trees?", a: "No. We pick up fallen limbs and cut wood. A tree service should handle standing or leaning trees." },
      { q: "Do you serve the very north end near the lighthouse?", a: "Yes, Barnegat Light is part of our Long Beach Island service area." },
    ],
    junkPage: LBI,
  },
  {
    slug: "mantoloking",
    name: "Mantoloking",
    description: "Storm debris removal in Mantoloking, NJ. Beach and dune debris, decking, fencing and flood-damaged contents hauled. Call (609) 384-5223.",
    intro: "Mantoloking is a thin strip between the Atlantic and Barnegat Bay along Route 35, a spot hit severely during Hurricane Sandy. Coastal storms here can push sand and surge from the ocean side while the bay rises behind.",
    debrisHeading: "Debris along the Mantoloking oceanfront and bayfront",
    debris: ["Broken dune crossover boards and sand fencing on private property", "Deck furniture, cushions and pool equipment", "Lumber and trim from damaged outbuildings", "Soaked rugs and furnishings from lower levels"],
    localNote: "Dune areas are protected and access can be restricted after a storm. Confirm with the borough before anything near the dune line is moved.",
    faqs: [
      { q: "Can you work with my caretaker or contractor?", a: "Yes. Give us their contact details and mark clearly what is being thrown out." },
      { q: "Is washed-up material from the beach included?", a: "We can haul debris sitting on your property. Check borough rules for anything on the beach or dunes." },
    ],
  },
  {
    slug: "bay-head",
    name: "Bay Head",
    description: "Storm cleanup in Bay Head, NJ. Wet basements and crawlspaces, porch debris, limbs and fencing hauled away. Call Ocean County crew (609) 384-5223.",
    intro: "Bay Head's shingled older homes sit between the ocean, Twilight Lake and the head of Barnegat Bay. Storm water tends to find crawlspaces and low rooms, while wind works loose shakes, shutters and porch trim.",
    debrisHeading: "What Bay Head homeowners clear out",
    debris: ["Cedar shakes, shutters and porch trim", "Stored items from damp crawlspaces and basements", "Hedge and tree limbs across walks and driveways", "Old rugs and upholstered pieces that took on water"],
    localNote: "Older houses can have tight stairs and doorways. The crew carries pieces out carefully, and it helps to point out anything you want saved for restoration.",
    faqs: [
      { q: "Can you take items from a basement or crawlspace?", a: "We can remove items from areas that are drained and safe to enter. Have power to flooded areas checked first." },
      { q: "Will you separate antiques I want to keep?", a: "Tag or move anything you are keeping, and walk the crew through the pile before loading starts." },
    ],
  },
  {
    slug: "lavallette",
    name: "Lavallette",
    description: "Storm debris removal in Lavallette, NJ. Bayfront flood debris, wet carpet, dock boards and fencing hauled from numbered streets. (609) 384-5223.",
    intro: "Lavallette's short numbered streets run from bay to ocean, and the bay end is usually where water collects first. After a storm we expect soaked garage contents on the bayside and sand, fencing and patio furniture closer to the beach.",
    debrisHeading: "Block by block debris in Lavallette",
    debris: ["Flooded garage and shed contents on bayfront blocks", "Dock boards, bulkhead scraps and damaged kayaks", "Rusted or bent patio sets and beach equipment", "Fence pickets, gates and outdoor shower panels"],
    localNote: "Give us the street and whether you are bayside or oceanside. Parking is tight, so a clear spot near the driveway helps.",
    faqs: [
      { q: "Can you clean out a summer home that flooded while empty?", a: "Yes. Arrange access, photograph the damage first and mark what stays." },
      { q: "Do you take flooded appliances?", a: "Yes, we haul washers, dryers, refrigerators and water heaters. Have a licensed professional disconnect anything tied to gas or damaged wiring." },
    ],
    junkPage: { href: "/lavallette", label: "Lavallette junk removal" },
  },
  {
    slug: "ortley-beach",
    name: "Ortley Beach",
    description: "Flood debris and storm cleanup in Ortley Beach, NJ. Wet furniture, drywall, fencing and beach debris hauled away. Call (609) 384-5223.",
    intro: "Ortley Beach is the barrier island section of Toms River Township, low ground that many people remember rebuilding after Sandy. Bayside lagoons and side streets can flood, and ocean storms push sand across the eastern blocks.",
    debrisHeading: "Ortley Beach flood and surge debris",
    debris: ["Wet drywall, insulation and baseboard from low rooms", "Outdoor furniture, storage bins and bikes", "Fence sections and deck pieces from raised homes", "Sandy, waterlogged items from under-house storage"],
    localNote: "Because Ortley is part of Toms River Township, curbside storm pickup rules come from the township. Check them before stacking debris at the curb.",
    faqs: [
      { q: "Is Ortley Beach in your Toms River coverage?", a: "Yes. We work the Route 35 side of the township as well as the mainland." },
      { q: "Can debris stay under my raised house until pickup?", a: "That is usually fine for loading. Just tell us the clearance and make sure nothing under there is a fuel or chemical container." },
    ],
    junkPage: { href: "/toms-river", label: "Toms River junk removal" },
  },
  {
    slug: "seaside-heights",
    nickname: "Seaside",
    name: "Seaside Heights",
    description: "Storm cleanup in Seaside Heights, NJ. Flooded rental and shop contents, signs, awnings and furniture hauled. Call (609) 384-5223.",
    intro: "Seaside Heights mixes rentals, boardwalk businesses and homes on a few tight blocks. Storm cleanup tends to be high volume: furniture from several units, ground-floor shop contents and wind-torn signs and awnings.",
    debrisHeading: "Rental and boardwalk storm debris",
    debris: ["Multiple units of wet mattresses, couches and dressers", "Torn awnings, broken signs and display racks", "Coolers, counters and fixtures damaged by floodwater", "Fencing, railings and deck material"],
    localNote: "Landlords and shop owners should note which unit or entrance each pile comes from, which also keeps damage photos organized.",
    faqs: [
      { q: "Can you clear several units in one visit?", a: "Often, yes. Tell us how many units and what is in each so we can plan truck space." },
      { q: "Do you haul commercial storm debris?", a: "Yes, we remove damaged fixtures, furniture and equipment from businesses." },
    ],
    junkPage: { href: "/seaside-heights", label: "Seaside Heights junk removal" },
  },
  {
    slug: "seaside-park",
    name: "Seaside Park",
    description: "Storm debris removal in Seaside Park, NJ. Bayside flood items, deck debris, fencing and wet carpet hauled from raised homes. (609) 384-5223.",
    intro: "Seaside Park stretches between Barnegat Bay and the ocean toward the Island Beach State Park gate. Bayview Avenue side properties see rising water, while oceanfront blocks collect blown sand and broken fencing.",
    debrisHeading: "Seaside Park bayside and oceanside debris",
    debris: ["Water-damaged furniture and carpet from second homes", "Loose stair treads, railings and decking", "Beach gear, grills and storage sheds that took a hit", "Brush and small limbs scattered across narrow lots"],
    localNote: "Many homes are raised with long exterior stairs. Mention that when you call so the crew is ready for the carry.",
    faqs: [
      { q: "Can you carry damaged furniture down exterior stairs?", a: "Yes. Tell us if any steps or railings are loose so nobody uses an unsafe route." },
      { q: "Do you pick up debris inside the state park?", a: "No. We haul from private property. Park land is handled by the state." },
    ],
    junkPage: { href: "/seaside-park", label: "Seaside Park junk removal" },
  },
  {
    slug: "point-pleasant-beach",
    nickname: "Point Beach",
    name: "Point Pleasant Beach",
    description: "Storm cleanup in Point Pleasant Beach, NJ. Inlet and boardwalk area flood debris, awnings, fencing and furniture hauled. (609) 384-5223.",
    intro: "Point Pleasant Beach faces the ocean and the Manasquan Inlet, with boardwalk businesses, marinas and rentals all exposed to coastal weather. Debris ranges from restaurant furnishings to dock material and soaked rental furniture.",
    debrisHeading: "Inlet, marina and rental debris",
    debris: ["Dock boxes, loose marina lumber and damaged gear", "Outdoor dining furniture, planters and awning frames", "Wet mattresses and couches from ground-floor rentals", "Fence panels, siding and shed remains"],
    localNote: "Channel Drive and the inlet blocks can stay wet after the tide turns. We schedule the pickup when the truck can get in safely.",
    faqs: [
      { q: "Do you serve both the Beach and the borough of Point Pleasant?", a: "Yes, both are on our route." },
      { q: "Can restaurants book a cleanout after flooding?", a: "Yes. Photograph equipment and stock for your records before it is loaded." },
    ],
    junkPage: { href: "/point-pleasant", label: "Point Pleasant junk removal" },
  },
  {
    slug: "point-pleasant",
    nickname: "Point Boro",
    name: "Point Pleasant",
    description: "Storm debris removal in Point Pleasant, NJ. Downed limbs, fence and shed debris and flooded basement contents hauled. (609) 384-5223.",
    intro: "Point Pleasant borough has established, tree-lined neighborhoods bordered by the Manasquan River, Beaver Dam Creek and the canal. Storm piles often combine limbs from the wind with wet belongings from basements and waterfront garages.",
    debrisHeading: "Trees by the street, water by the creek",
    debris: ["Fallen limbs, brush and leaf litter", "Basement furniture, boxes and appliances that got wet", "Collapsed sheds and sections of fencing", "Creekside dock boards and boat accessories"],
    localNote: "Keep limbs in a separate pile from household items if you can. It makes loading and disposal simpler.",
    faqs: [
      { q: "How should I stack fallen branches?", a: "Stack them in one spot with cut ends facing the same way, away from the street drain and any downed wires." },
      { q: "What if a limb is touching a power line?", a: "Stay away and call the utility. We only handle debris once lines are clear and safe." },
    ],
    junkPage: { href: "/point-pleasant", label: "Point Pleasant junk removal" },
  },
  {
    slug: "tuckerton",
    name: "Tuckerton",
    description: "Flood damage debris removal in Tuckerton, NJ. Tidal creek flooding cleanup, wet drywall, sheds, limbs and furniture hauled. (609) 384-5223.",
    intro: "Tuckerton sits on Tuckerton Creek and the marshes off Little Egg Harbor Bay, where tidal flooding can reach yards and ground floors. The older homes along Route 9 also catch their share of falling limbs.",
    debrisHeading: "Creek flooding and wind damage in Tuckerton",
    debris: ["Waterlogged flooring, drywall and insulation", "Marsh wrack and washed-in lumber in low yards", "Old sheds and outbuildings damaged by wind", "Crab traps, outboard gear and garage clutter that sat in saltwater"],
    localNote: "Salt water ruins stored items quickly. Sort what can be rinsed and saved, then let us take the rest.",
    faqs: [
      { q: "Will you take debris that washed onto my property?", a: "Yes, as long as it is safe to handle. Report tanks, drums or anything leaking to local officials." },
      { q: "Do you cover the Seaport end of town?", a: "Yes, we haul throughout Tuckerton." },
    ],
  },
  {
    slug: "little-egg-harbor",
    nickname: "LEH",
    name: "Little Egg Harbor",
    description: "Storm debris removal in Little Egg Harbor, NJ. Mystic Island lagoon flood cleanup, wet carpet, dock lumber and fencing. (609) 384-5223.",
    intro: "Little Egg Harbor's lagoon neighborhoods, especially Mystic Island and the streets off Radio Road, sit close to the water table and the bay. A high storm tide can fill crawlspaces, garages and ground-level rooms.",
    debrisHeading: "Lagoon flood cleanup in Mystic Island and Parkertown",
    debris: ["Soaked carpet, padding and ground-floor furniture", "Crawlspace insulation that has to come out", "Lifted dock boards, bulkhead scraps and boat shed contents", "Appliances and water heaters that went under"],
    localNote: "Canal streets can hold water longer than the main road. Tell us your street and current conditions when you call.",
    faqs: [
      { q: "Can you haul wet crawlspace insulation?", a: "We can take insulation once it is removed and bagged. Ask us about access when you call." },
      { q: "Should I run flooded appliances to test them?", a: "No. Do not power anything that was submerged until a professional has checked it. Photograph it first." },
    ],
    junkPage: { href: "/little-egg-harbor", label: "Little Egg Harbor junk removal" },
  },
  {
    slug: "berkeley-township",
    name: "Berkeley Township",
    description: "Storm cleanup in Berkeley Township, NJ. Bayville flood debris, pine limbs, fencing and shed debris hauled away. Call (609) 384-5223.",
    intro: "Berkeley Township covers Bayville's bayfront lagoons, large 55-plus communities such as Holiday City, pine woods inland and South Seaside Park on the barrier island. The debris depends heavily on which part you live in.",
    debrisHeading: "Bayfront, pinelands and community debris",
    debris: ["Flood-damaged belongings from Bayville waterfront homes", "Pine limbs and brush from wooded lots", "Carport panels, sheds and screens damaged by wind", "Furniture and carpet from slab homes where water got in"],
    localNote: "If you live in a managed community, check association rules on where debris can be placed before pickup day.",
    faqs: [
      { q: "I cannot lift the debris myself. Do I need to move it?", a: "No. Show the crew what goes and we do the lifting." },
      { q: "Do you serve South Seaside Park?", a: "Yes, along with the mainland parts of the township." },
    ],
  },
  {
    slug: "toms-river",
    nickname: "TR",
    name: "Toms River",
    description: "Storm debris removal in Toms River, NJ. Fallen limbs, wet drywall, carpet, fencing and flood debris hauled away. Call (609) 384-5223.",
    intro: "Toms River has wooded inland neighborhoods, riverfront streets and bay lagoons around Silverton, so one storm can mean tree debris in North Dover and flooded rooms near the water.",
    debrisHeading: "River, lagoon and inland storm debris",
    debris: ["Large limb piles from mature oak and pine lots", "Finished basement contents after heavy rain", "Lagoon-side decking and dock material", "Roofing, siding and fence panels from wind"],
    localNote: "The township is large, so give us your neighborhood or cross street. Ortley Beach has its own storm page.",
    faqs: [
      { q: "Can you remove a rain-soaked basement's contents?", a: "Yes, once standing water is gone and the area is safe to enter." },
      { q: "Do I need a dumpster for storm debris?", a: "Not with us. The crew loads the truck and takes it away." },
    ],
    junkPage: { href: "/toms-river", label: "Toms River junk removal" },
  },
  {
    slug: "manahawkin",
    name: "Manahawkin",
    description: "Storm debris removal in Manahawkin, NJ. Beach Haven West lagoon flooding, wet drywall, limbs and dock debris hauled. (609) 384-5223.",
    intro: "Manahawkin is home base for us. The lagoons of Beach Haven West are prone to high water, and the neighborhoods around Manahawkin Lake and Bay Avenue see limbs and soaked basements.",
    debrisHeading: "Beach Haven West and Bay Avenue cleanup",
    debris: ["Drywall and flooring cut out after lagoon flooding", "Boat lift parts, dock lumber and waterlogged garage items", "Branches and brush near the lake neighborhoods", "Damaged sheds and vinyl fencing"],
    localNote: "Keep the pile where the truck can reach it without blocking the lagoon street for your neighbors.",
    faqs: [
      { q: "Can you take debris in stages while repairs continue?", a: "Yes, call us as each stage is ready and we will schedule the haul." },
      { q: "Is Beach Haven West covered?", a: "Yes, it is one of the areas we work regularly." },
    ],
    junkPage: { href: "/manahawkin", label: "Manahawkin junk removal" },
  },
  {
    slug: "brick-township",
    nickname: "Bricktown",
    name: "Brick Township",
    description: "Storm cleanup in Brick Township, NJ. Lagoon and Metedeconk River flood debris, limbs, siding and fencing hauled. (609) 384-5223.",
    intro: "Brick has lagoon streets on Barnegat Bay, homes along the Metedeconk River and a barrier island section, plus wooded blocks farther inland. Flood and wind debris both show up here.",
    debrisHeading: "Waterfront and wooded lot debris in Brick",
    debris: ["Wet carpet and furniture from lagoon homes", "Dock and decking lumber", "Downed branches from inland yards", "Siding, shingles and shed panels"],
    localNote: "Raised homes often keep storage underneath. Check it after high water, since that is where damaged items collect.",
    faqs: [
      { q: "Do you serve the barrier island part of Brick?", a: "Yes. Call with your address and road conditions." },
      { q: "Can contractors book debris hauls for storm repairs?", a: "Yes, we pick up removed siding, decking, drywall and flooring." },
    ],
    junkPage: { href: "/brick", label: "Brick junk removal" },
  },
  {
    slug: "lacey-township",
    name: "Lacey Township",
    description: "Storm debris removal in Lacey Township, NJ. Pine limbs, lagoon flood items, dock boards and fencing hauled. Call (609) 384-5223.",
    intro: "Lacey Township runs from bayfront lagoons east of Route 9 to deep pine woods in the west. Western lots tend to need limb and shed cleanup, while the water side deals with flooding.",
    debrisHeading: "From the pines to the lagoons",
    debris: ["Pitch pine limbs and brush", "Crushed sheds and fencing under fallen branches", "Bulkhead and dock lumber", "Soaked contents from garages near the lagoons"],
    localNote: "On long wooded driveways, tell us about low branches or soft ground that could stop the truck.",
    faqs: [
      { q: "Do you take logs?", a: "Describe the length and thickness when you call so we know what can be loaded." },
      { q: "Is Forked River included?", a: "Yes, and it has its own storm cleanup page too." },
    ],
    junkPage: { href: "/lacey-township", label: "Lacey Township junk removal" },
  },
  {
    slug: "stafford-township",
    name: "Stafford Township",
    description: "Storm cleanup in Stafford Township, NJ. Ocean Acres limbs and fencing plus lagoon flood debris hauled away. Call (609) 384-5223.",
    intro: "Stafford Township takes in Ocean Acres, Manahawkin, Cedar Run and the Beach Haven West lagoons. Inland yards collect limbs and broken fencing, and the low waterfront blocks collect flood damage.",
    debrisHeading: "Ocean Acres wind debris and bay flooding",
    debris: ["Tree limbs and yard waste from Ocean Acres", "Fence sections, pool covers and shed pieces", "Flooded furnishings from waterfront streets", "Store fixtures and stock damaged along Route 72"],
    localNote: "Photograph yard damage from the street and up close before you start stacking.",
    faqs: [
      { q: "Can you take a damaged above-ground pool?", a: "Ask us when you call and tell us whether it is drained and taken apart." },
      { q: "Do you handle business storm debris?", a: "Yes, we haul damaged fixtures, furniture and stock." },
    ],
    junkPage: { href: "/stafford-township", label: "Stafford Township junk removal" },
  },
  {
    slug: "barnegat",
    name: "Barnegat",
    description: "Storm debris removal in Barnegat, NJ. Limbs, fencing, wet basement contents and bayfront flood debris hauled. Call (609) 384-5223.",
    intro: "Barnegat stretches from the bayfront near the municipal dock west past Route 9 into newer developments and pine land. East side homes watch the tide, and west side yards deal with wind damage.",
    debrisHeading: "Barnegat bayfront and west side cleanup",
    debris: ["Fallen limbs and brush from wooded lots", "Fence panels and shed roofing", "Wet rugs, boxes and furniture from basements", "Washed-up lumber near East Bay Avenue"],
    localNote: "Older downtown lots can have narrow side yards, and our crew carries debris out by hand.",
    faqs: [
      { q: "Do you pick up bagged yard debris?", a: "Yes. Bags, bundles and loose limbs can go on the truck." },
      { q: "Can you also take items damaged indoors?", a: "Yes, one visit can cover yard debris and ruined household items." },
    ],
    junkPage: { href: "/barnegat", label: "Barnegat junk removal" },
  },
  {
    slug: "jackson",
    name: "Jackson",
    description: "Fallen limb and storm debris removal in Jackson, NJ. Sheds, fencing, brush and wet basement contents hauled. Call (609) 384-5223.",
    intro: "Jackson is inland and heavily wooded in places, so storm trouble here is mostly wind and rain: broken limbs, damaged outbuildings and water in basements.",
    debrisHeading: "Wind damage on larger Jackson lots",
    debris: ["Limbs and brush across long driveways", "Pole barn panels, sheds and paddock fencing", "Trampolines, gazebos and canopies bent by wind", "Basement items soaked by heavy rain"],
    localNote: "Larger properties often have several piles. Point them all out when the crew arrives.",
    faqs: [
      { q: "Can you take a bent gazebo or trampoline?", a: "Yes, tell us the size and whether it is already taken apart." },
      { q: "Do you remove stumps or uprooted trees?", a: "We haul cut wood and limbs. Stumps and uprooted trees need a tree service first." },
    ],
    junkPage: { href: "/jackson", label: "Jackson junk removal" },
  },
  {
    slug: "lakewood",
    name: "Lakewood",
    description: "Storm cleanup in Lakewood, NJ. Tree limbs, fencing, wet carpet and damaged furniture hauled for homes and businesses. (609) 384-5223.",
    intro: "Lakewood's dense neighborhoods, apartments and commercial buildings mean storm debris piles up close to parking and sidewalks. Expect limbs near Lake Carasaljo and water-damaged contents from low floors.",
    debrisHeading: "Neighborhood and commercial storm debris",
    debris: ["Branches blocking walks and parking spaces", "Wet carpet and furniture from basement apartments", "Damaged office furniture and stored inventory", "Fencing, sheds and playsets broken by wind"],
    localNote: "Property managers should tell us which building and entrance, and where the truck can stop.",
    faqs: [
      { q: "Can a landlord book cleanup for several tenants?", a: "Yes. Make sure tenants have marked what is trash." },
      { q: "Can debris be left on the sidewalk?", a: "Check township rules first. We can also carry it directly from the property." },
    ],
    junkPage: { href: "/lakewood", label: "Lakewood junk removal" },
  },
  {
    slug: "forked-river",
    name: "Forked River",
    description: "Storm debris removal in Forked River, NJ. Lagoon flooding, marina area debris, dock boards, limbs and fencing hauled. (609) 384-5223.",
    intro: "Forked River is built around its river branches, marinas and lagoon homes. Storm tides leave dock damage and wet ground-level storage, and wind brings down limbs along the Lacey Road side.",
    debrisHeading: "Marina and lagoon debris in Forked River",
    debris: ["Broken dock boards and pilings pulled ashore", "Torn boat covers, cushions and ruined gear", "Wet garage and shed contents", "Branches, fence rails and lattice"],
    localNote: "Keep fuel, oil and marine batteries out of the debris pile and ask the township where they should go.",
    faqs: [
      { q: "Can you take a damaged boat?", a: "We do not promise boat removal. Call and describe what you have." },
      { q: "Do you pick up at lagoon homes?", a: "Yes, as long as the street is passable for the truck." },
    ],
    junkPage: { href: "/lacey-township", label: "Lacey and Forked River junk removal" },
  },
  {
    slug: "waretown",
    name: "Waretown",
    description: "Storm cleanup in Waretown, NJ. Bayside flood debris, downed limbs, sheds and fencing hauled in Ocean Township. (609) 384-5223.",
    intro: "Waretown has bayfront streets off Bryant Road and wooded land stretching toward Wells Mills County Park. Cleanup usually means saltwater damage near the bay and limbs or sheds farther west.",
    debrisHeading: "Bay and woodland debris in Waretown",
    debris: ["Crab traps, kayaks and gear ruined by flooding", "Pine and oak limbs", "Detached shed debris and gravel-yard fencing", "Wet furniture and flooring"],
    localNote: "For long gravel driveways, let us know if washouts or branches limit access.",
    faqs: [
      { q: "Do you serve the 55 and over communities?", a: "Yes. We do the lifting, so nothing has to be moved ahead of time." },
      { q: "Can you take a storm-damaged shed?", a: "Tell us whether it is standing or already down so we know what the job involves." },
    ],
    junkPage: { href: "/waretown", label: "Waretown junk removal" },
  },
  {
    slug: "pine-beach",
    name: "Pine Beach",
    description: "Storm debris removal in Pine Beach, NJ. Fallen limbs, riverfront flood debris, docks and wet basement items hauled. (609) 384-5223.",
    intro: "Pine Beach is known for its shade trees and its frontage on the Toms River. Wind drops limbs across yards, and riverfront properties can see water in low areas and damaged docks.",
    debrisHeading: "Shade tree and riverfront debris",
    debris: ["Heavy limb and branch piles", "Dock decking along Riverside Drive", "Porch furniture and screen panels", "Damp basement and attic items after leaks"],
    localNote: "Mature trees can leave hanging branches. Have a tree service clear overhead hazards before anyone works below.",
    faqs: [
      { q: "Can you take items ruined by a roof leak?", a: "Yes, including ceiling material, rugs and furniture. Photograph the damage first." },
      { q: "Will the truck damage my lawn?", a: "Tell us where it can park. The crew can carry debris to the truck from the yard." },
    ],
    junkPage: { href: "/pine-beach", label: "Pine Beach junk removal" },
  },
  {
    slug: "south-toms-river",
    name: "South Toms River",
    description: "Storm cleanup in South Toms River, NJ. Limbs, fencing, garage flood items and damaged furniture hauled. Call (609) 384-5223.",
    intro: "South Toms River's compact lots sit across the river from downtown Toms River. Storm cleanup here is often a garage, a back yard and a fence line, plus water damage near the river.",
    debrisHeading: "Yard and garage storm debris",
    debris: ["Chain-link and wood fence sections", "Garage contents damaged by water", "Branches and brush in back yards", "Furniture and carpet from rental units"],
    localNote: "Many homes have detached garages, so mention how far the carry is from the driveway.",
    faqs: [
      { q: "Is a small load worth calling about?", a: "Yes. We haul single items as well as full truckloads." },
      { q: "Can renters schedule a pickup?", a: "Yes, but check with your landlord before removing anything that belongs to the property." },
    ],
    junkPage: { href: "/south-toms-river", label: "South Toms River junk removal" },
  },
  {
    slug: "beachwood",
    name: "Beachwood",
    description: "Storm debris removal in Beachwood, NJ. Tree limbs, old fencing, crawlspace items and flood debris hauled. Call (609) 384-5223.",
    intro: "Beachwood's wooded streets run down to the Toms River. Storms leave limbs throughout the borough and flood debris on the lower blocks near Beachwood Beach.",
    debrisHeading: "Limbs uptown, water near the beach",
    debris: ["Branches and tops from tall pines and oaks", "Old fences and sheds pushed over", "Crawlspace and basement items that got wet", "Washed-up wood and yard clutter near the river"],
    localNote: "Stack brush clear of storm drains so water can keep moving if more rain comes.",
    faqs: [
      { q: "Can you haul brush and household items together?", a: "Yes. Keeping them in separate piles helps us load faster." },
      { q: "Does the borough pick up branches?", a: "Rules and timing vary after storms, so check with the borough. We can haul it if you would rather not wait." },
    ],
    junkPage: { href: "/beachwood", label: "Beachwood junk removal" },
  },
  {
    slug: "island-heights",
    name: "Island Heights",
    description: "Storm cleanup in Island Heights, NJ. Victorian porch debris, limbs, wet attic and basement items hauled. Call (609) 384-5223.",
    intro: "Island Heights combines steep streets, century-old Victorians and big trees above the Toms River. Wind damage to porches and roofs is a common concern, along with water at the riverfront.",
    debrisHeading: "Older home and hillside debris",
    debris: ["Slate or shingle pieces, gutters and porch trim", "Large limbs on sloped yards", "Attic belongings damaged by leaks", "Boardwalk-side lumber and boating gear"],
    localNote: "Hillside access can be tricky. Tell us where steps and parking are so the crew can plan the carry.",
    faqs: [
      { q: "Can you work around fragile historic details?", a: "Point them out before we start. Anything structural or still attached should be handled by your contractor." },
      { q: "Can you reach homes with many steps?", a: "Yes, describe the stairs when you call." },
    ],
    junkPage: { href: "/island-heights", label: "Island Heights junk removal" },
  },
  {
    slug: "ocean-gate",
    name: "Ocean Gate",
    description: "Flood and storm debris removal in Ocean Gate, NJ. Cottage furnishings, carpet, sheds and limbs hauled away. Call (609) 384-5223.",
    intro: "Ocean Gate is a small, low borough where the Toms River meets Barnegat Bay. High water can reach bungalows and converted cottages quickly, leaving flooring, furniture and stored goods to clear.",
    debrisHeading: "Cottage flood debris in Ocean Gate",
    debris: ["Wet paneling, carpet and insulation", "Small appliances and furniture from low floors", "Sheds and fences damaged by wind", "Boardwalk-area lumber and branches"],
    localNote: "Cottage doorways are small, so some pieces may need to be broken down to get them out.",
    faqs: [
      { q: "My crawlspace flooded. What should I do first?", a: "Make sure power is safe, take photos, then remove soaked items and insulation so the space can dry." },
      { q: "Can you haul a few items only?", a: "Yes, small loads are fine." },
    ],
    junkPage: { href: "/ocean-gate", label: "Ocean Gate junk removal" },
  },
];

export function stormTitle(t: StormTown) {
  if (!t.lbi) return `Storm Debris Removal ${t.name}, NJ`;
  const full = `Storm Debris Removal ${t.name}, LBI Long Beach Island`;
  // Long Beach Township is too long to carry both island names under 60 characters
  return full.length < 60 ? full : `Storm Debris Removal ${t.name}, LBI`;
}

export function stormHeading(t: StormTown) {
  return t.lbi
    ? `Storm Debris Removal ${t.name}, LBI (Long Beach Island)`
    : `Storm Debris Removal ${t.name}, NJ`;
}

/** Maps an existing junk removal page (by its town prop) to related storm pages */
export function stormTownsForJunkPage(href: string) {
  return STORM_TOWNS.filter((t) => t.junkPage?.href === href);
}
