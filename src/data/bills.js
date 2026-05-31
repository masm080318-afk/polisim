// 40 hardcoded bill objects — 6-7 per category
// Each bill intentionally creates constituent tension: 2-3 groups gain, 2-3 lose

export const bills = [

  // ─── ECONOMY (7) ───────────────────────────────────────────────────────────

  {
    id: "bill_001",
    title: "Federal Minimum Wage Increase to $17",
    summary: "Raises the federal minimum wage from $7.25 to $17.00 per hour over three years. Supporters say it lifts millions out of poverty and reduces reliance on government assistance. Critics warn it will force small businesses to cut hours and automate jobs, hitting low-wage workers hardest.",
    category: "economy",
    real_bill_reference: "H.R. 603 (117th Congress)",
    constituent_impacts: [
      { group: "working_families", delta_yes: +14, delta_no: -10, flavor_yes: "Finally — wages we can actually live on.", flavor_no: "We can't afford to wait any longer." },
      { group: "seniors",         delta_yes: +3,  delta_no: -2,  flavor_yes: "My grandkids deserve a living wage.", flavor_no: "Higher prices will hurt those on fixed incomes." },
      { group: "farmers",         delta_yes: -6,  delta_no: +5,  flavor_yes: "Labor costs will crush family farms.", flavor_no: "Keep labor costs manageable for agriculture." },
      { group: "young_voters",    delta_yes: +10, delta_no: -8,  flavor_yes: "This changes everything for entry-level workers.", flavor_no: "We need jobs, not wage floors that kill them." },
      { group: "business_owners", delta_yes: -12, delta_no: +9,  flavor_yes: "We'll have to cut staff or raise prices.", flavor_no: "Government shouldn't dictate what I pay employees." },
      { group: "veterans",        delta_yes: +4,  delta_no: -3,  flavor_yes: "Vets returning to work deserve fair wages.", flavor_no: "Economic stability matters more than wage mandates." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Consumer spending in your district rose 6% as low-wage workers gained purchasing power.", positive: true },
      { rounds_delayed: 3, text: "Three small businesses in your district reduced staff hours following the wage increase.", positive: false },
    ],
    advisor_responses: {
      maya: "Forty million Americans work for poverty wages. This bill directly lifts the floor for the most vulnerable workers — and evidence from states that already moved to $15 shows minimal job loss and measurable poverty reduction.",
      rex: "Every economist who models this finds the same thing: labor costs rise, hiring freezes, automation accelerates. Small businesses with thin margins don't have the luxury of absorbing mandated cost increases.",
      patel: "CBO analysis estimates 1.4 million workers lifted out of poverty, while 1.4 million may lose jobs. The tradeoff is real: distributional gains for low earners versus employment risk for the most marginal workers.",
    },
  },

  {
    id: "bill_002",
    title: "Corporate Tax Rate Reduction Act",
    summary: "Cuts the federal corporate tax rate from 21% to 15%, claiming it will attract foreign investment and spur domestic job creation. Opponents argue it primarily benefits shareholders and executives while reducing federal revenue by an estimated $300 billion over a decade.",
    category: "economy",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families", delta_yes: -8,  delta_no: +5,  flavor_yes: "Tax breaks for corporations, nothing for us.", flavor_no: "That money belongs in public schools and roads." },
      { group: "seniors",         delta_yes: -5,  delta_no: +4,  flavor_yes: "Less revenue means cuts to Medicare and Social Security.", flavor_no: "Don't balance the budget on our backs." },
      { group: "farmers",         delta_yes: +4,  delta_no: -3,  flavor_yes: "Farm corporations need relief too.", flavor_no: "Big agribusiness already doesn't pay their fair share." },
      { group: "young_voters",    delta_yes: -6,  delta_no: +5,  flavor_yes: "Trickle-down has never worked — why now?", flavor_no: "Invest in people, not corporations." },
      { group: "business_owners", delta_yes: +12, delta_no: -8,  flavor_yes: "Lower taxes mean more capital to hire and expand.", flavor_no: "This is exactly the relief we've been asking for." },
      { group: "veterans",        delta_yes: -3,  delta_no: +3,  flavor_yes: "VA funding comes from the same tax base.", flavor_no: "Fiscal responsibility matters for long-term stability." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Two national employers announced plans to expand facilities in your district.", positive: true },
      { rounds_delayed: 3, text: "Federal revenue shortfall triggers a proposed 5% cut to social programs.", positive: false },
    ],
    advisor_responses: {
      maya: "Corporate tax cuts have a predictable outcome: stock buybacks, not job creation. Analysis of the 2017 cuts showed 70% of savings went to shareholders. Working families don't benefit from trickle-down economics.",
      rex: "American corporations compete globally. At 21%, we're uncompetitive with Ireland and Singapore. Cutting to 15% repatriates offshore profits and funds the capital investment that creates real jobs.",
      patel: "Post-2017 TCJA data is mixed: corporate investment rose modestly but worker wages saw limited direct increase. Revenue impact is significant — CBO scored a similar cut at $450B over ten years.",
    },
  },

  {
    id: "bill_003",
    title: "Small Business Emergency Loan Program",
    summary: "Creates a $15 billion low-interest loan fund administered by the SBA for businesses with fewer than 50 employees. Prioritizes businesses in rural and economically distressed areas. Critics question whether loan programs actually reach the most vulnerable businesses or benefit connected lenders.",
    category: "economy",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families", delta_yes: +5,  delta_no: -3,  flavor_yes: "Keeping local shops open keeps neighbors employed.", flavor_no: "We need direct help, not more loans." },
      { group: "seniors",         delta_yes: +3,  delta_no: -2,  flavor_yes: "Our favorite local businesses need support.", flavor_no: "Government shouldn't be in the lending business." },
      { group: "farmers",         delta_yes: +8,  delta_no: -6,  flavor_yes: "This could save the family farm in our county.", flavor_no: "Loans are just delayed debt — we need grants." },
      { group: "young_voters",    delta_yes: +4,  delta_no: -3,  flavor_yes: "Small businesses are the backbone of the local economy.", flavor_no: "The rules will favor incumbents, not startups." },
      { group: "business_owners", delta_yes: +14, delta_no: -10, flavor_yes: "Finally — accessible capital without big-bank gatekeepers.", flavor_no: "We need grants, not more loan obligations." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Veteran-owned businesses will benefit from this.", flavor_no: "Federal lending programs are prone to waste and fraud." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Small business closures in your district dropped 18% following loan availability.", positive: true },
      { rounds_delayed: 3, text: "Audit reveals 12% of loans went to businesses that didn't meet stated criteria.", positive: false },
    ],
    advisor_responses: {
      maya: "Small businesses are the lifeblood of working-class communities, especially in distressed zip codes. Prioritizing rural and underserved areas means this program actually reaches the people who need capital most.",
      rex: "Government loan programs sound good but breed dependency and bureaucracy. The SBA's track record on COVID PPP loans shows hundreds of billions in fraud. Markets allocate capital better than federal administrators.",
      patel: "SBA loan programs historically reach about 60% of their intended beneficiaries due to application complexity. Programs that streamline applications for businesses under 10 employees show significantly better outcomes.",
    },
  },

  {
    id: "bill_004",
    title: "Steel and Aluminum Import Tariff Act",
    summary: "Imposes a 25% tariff on steel imports and 10% on aluminum, protecting domestic manufacturers from foreign competition — particularly from China. Economists warn tariffs raise costs for downstream manufacturers like automakers and construction firms, often wiping out more jobs than they protect.",
    category: "economy",
    real_bill_reference: "Section 232 Tariffs (2018)",
    constituent_impacts: [
      { group: "working_families", delta_yes: +8,  delta_no: -5,  flavor_yes: "Steel jobs pay good wages with benefits.", flavor_no: "Tariffs raise the price of everything made of metal." },
      { group: "seniors",         delta_yes: -3,  delta_no: +2,  flavor_yes: "Higher prices on goods hurt those on fixed incomes.", flavor_no: "I don't benefit from trade wars at my age." },
      { group: "farmers",         delta_yes: -10, delta_no: +8,  flavor_yes: "China retaliates with soy tariffs — we lose billions.", flavor_no: "Protect us from the trade retaliation this always triggers." },
      { group: "young_voters",    delta_yes: -4,  delta_no: +3,  flavor_yes: "Trade protectionism is a 1970s solution to a 2020s problem.", flavor_no: "Free trade lifts more boats than it sinks." },
      { group: "business_owners", delta_yes: -6,  delta_no: +5,  flavor_yes: "Input costs for every manufacturer using steel will spike.", flavor_no: "Don't raise my production costs with trade policy." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Domestic steel production is a national security issue.", flavor_no: "We need allies — tariffs damage trading relationships." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "300 steel-industry jobs were retained in your district's manufacturing sector.", positive: true },
      { rounds_delayed: 3, text: "Retaliatory agricultural tariffs cost district farmers an estimated $2.4M in export losses.", positive: false },
    ],
    advisor_responses: {
      maya: "Steel and manufacturing jobs are union jobs — they build the middle class. Economic nationalism can be a progressive tool when it protects the workers who built this country.",
      rex: "Tariffs are taxes on American consumers and businesses. Every steel job protected costs multiple downstream jobs. The Peterson Institute estimates 2017 tariffs destroyed 75,000 more jobs than they saved.",
      patel: "Historical data is consistent: tariffs on intermediate goods like steel create 1 job in the protected sector for every 8 jobs lost in downstream manufacturing. Agricultural retaliation is also reliably triggered.",
    },
  },

  {
    id: "bill_005",
    title: "Expanded Child Tax Credit Act",
    summary: "Restores and expands the 2021 child tax credit, providing $3,600 per child under 6 and $3,000 per child ages 6–17. Makes the credit fully refundable so the poorest families benefit. Estimated cost is $120B per year; critics call it unsustainable deficit spending.",
    category: "economy",
    real_bill_reference: "American Rescue Plan child tax credit expansion",
    constituent_impacts: [
      { group: "working_families", delta_yes: +16, delta_no: -12, flavor_yes: "This cut child poverty nearly in half when it passed before.", flavor_no: "Families in my district are struggling without this." },
      { group: "seniors",         delta_yes: +2,  delta_no: -1,  flavor_yes: "Helping grandchildren's families is good for everyone.", flavor_no: "The deficit will eventually fall on all of us." },
      { group: "farmers",         delta_yes: +3,  delta_no: -2,  flavor_yes: "Farm families have kids too — this helps us.", flavor_no: "Where does the money come from? Our taxes." },
      { group: "young_voters",    delta_yes: +10, delta_no: -7,  flavor_yes: "This is the most direct anti-poverty program in a generation.", flavor_no: "Unfunded credits just push debt onto our generation." },
      { group: "business_owners", delta_yes: -5,  delta_no: +4,  flavor_yes: "Better child support reduces absenteeism in my workforce.", flavor_no: "Sending checks for having children is not fiscal policy." },
      { group: "veterans",        delta_yes: +4,  delta_no: -3,  flavor_yes: "Military families with kids need this relief.", flavor_no: "We should prioritize earned benefits, not universal credits." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Child poverty in your district fell 22% during the months the credit was active.", positive: true },
      { rounds_delayed: 3, text: "Federal deficit expanded by $118B; rating agencies issue a cautionary note.", positive: false },
    ],
    advisor_responses: {
      maya: "When this ran for 12 months in 2021, it cut child poverty by 46%. It expired. Child poverty immediately rebounded. There is no policy intervention with a more direct, measurable impact on children's wellbeing.",
      rex: "This is the permanent welfare expansion that conservatives have long warned about. Monthly checks divorced from work requirements trap families in dependency and add hundreds of billions to an already unsustainable debt.",
      patel: "Columbia CPSP data confirmed a 46% reduction in child poverty during 2021 implementation. Research also shows long-term economic returns from reduced poverty — reduced healthcare costs, higher lifetime earnings — that partially offset the upfront cost.",
    },
  },

  {
    id: "bill_006",
    title: "Gig Worker Benefits Protection Act",
    summary: "Requires platform companies like Uber, DoorDash, and Instacart to classify gig workers as employees and provide benefits including health insurance and paid leave. Tech companies estimate the reclassification will raise consumer prices 15-25% and reduce worker flexibility that many gig workers prefer.",
    category: "economy",
    real_bill_reference: "PRO Act provisions (117th Congress)",
    constituent_impacts: [
      { group: "working_families", delta_yes: +9,  delta_no: -7,  flavor_yes: "Gig workers deserve the same protections as everyone else.", flavor_no: "Many gig workers chose this flexibility — don't take it away." },
      { group: "seniors",         delta_yes: +3,  delta_no: -2,  flavor_yes: "No one should be without health insurance for doing work.", flavor_no: "Delivery costs going up 25% hurts seniors on fixed incomes." },
      { group: "farmers",         delta_yes: -2,  delta_no: +2,  flavor_yes: "Doesn't really affect us either way.", flavor_no: "Government should stay out of business-worker arrangements." },
      { group: "young_voters",    delta_yes: +8,  delta_no: -5,  flavor_yes: "Gig work shouldn't mean choosing between rent and healthcare.", flavor_no: "I drive Uber to make my own schedule — don't change it." },
      { group: "business_owners", delta_yes: -10, delta_no: +8,  flavor_yes: "This restructures our entire business model overnight.", flavor_no: "Competition from gig models is already killing us — good." },
      { group: "veterans",        delta_yes: +4,  delta_no: -3,  flavor_yes: "Many veterans use gig work — they deserve healthcare.", flavor_no: "Flexibility is important for disabled veterans managing conditions." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Gig workers in your district gained access to health insurance for the first time.", positive: true },
      { rounds_delayed: 3, text: "Two major delivery apps reduced active driver counts in your district by 30%.", positive: false },
    ],
    advisor_responses: {
      maya: "Work is work. Using the word 'gig' to deny people paid leave and healthcare is a legal fiction created by corporations to escape responsibility. Workers didn't choose precarity — it was imposed on them.",
      rex: "Millions of gig workers explicitly chose this arrangement for its flexibility. Government reclassification is a top-down answer to a question these workers weren't asking. It eliminates earnings options for people who need them.",
      patel: "California's AB5 reclassification provides a real-world case study: many workers did gain benefits, but platform companies reduced hours and restricted eligibility for the majority. The tradeoff depends heavily on implementation details.",
    },
  },

  {
    id: "bill_007",
    title: "Infrastructure Investment and Jobs Bond Act",
    summary: "Authorizes $500 billion in government bonds for roads, bridges, broadband, and water infrastructure over 10 years. Bipartisan support is unusually strong, but fiscal hawks warn about debt levels. Projects would create an estimated 2 million jobs in construction and engineering.",
    category: "economy",
    real_bill_reference: "Infrastructure Investment and Jobs Act (2021)",
    constituent_impacts: [
      { group: "working_families", delta_yes: +12, delta_no: -8,  flavor_yes: "Construction jobs with union wages — this is it.", flavor_no: "Why are we borrowing half a trillion dollars for this?" },
      { group: "seniors",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Better roads and broadband help rural seniors.", flavor_no: "That debt is a burden on our grandchildren." },
      { group: "farmers",         delta_yes: +10, delta_no: -7,  flavor_yes: "Rural roads and broadband are essential for modern farming.", flavor_no: "Why is farming subsidizing city highway projects?" },
      { group: "young_voters",    delta_yes: +6,  delta_no: -4,  flavor_yes: "Broadband and EV infrastructure is the future.", flavor_no: "Bond debt gets passed to our generation." },
      { group: "business_owners", delta_yes: +7,  delta_no: -5,  flavor_yes: "Good infrastructure reduces shipping costs and downtime.", flavor_no: "Government construction projects always run over budget." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Construction is one of the top post-service job sectors.", flavor_no: "More debt is never the answer." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Road construction and broadband expansion created 1,800 jobs in your district.", positive: true },
      { rounds_delayed: 3, text: "Bond issuance contributed to a small rise in borrowing costs for local governments.", positive: false },
    ],
    advisor_responses: {
      maya: "Infrastructure is the connective tissue of a functioning society — and ours has been neglected for decades. This investment creates good union jobs, improves public safety, and reduces inequality between connected and disconnected communities.",
      rex: "The question isn't whether we want better roads — it's whether we should borrow $500B to build them. Every dollar in bonds is debt our children will pay. If infrastructure is worth building, prioritize it in the existing budget.",
      patel: "The American Society of Civil Engineers grades U.S. infrastructure at C-minus. Economic research consistently finds infrastructure returns $1.50–$2.00 in economic output for every $1.00 invested. The fiscal question is timing and financing method.",
    },
  },

  // ─── ENVIRONMENT (7) ───────────────────────────────────────────────────────

  {
    id: "bill_008",
    title: "Clean Energy Investment Act",
    summary: "Allocates $50B in federal grants for solar and wind infrastructure over 5 years. Requires 30% of new federal buildings to use renewable energy. Critics argue it raises energy costs short-term and that government should not pick energy winners — the market should decide.",
    category: "environment",
    real_bill_reference: "H.R. 2112 (117th Congress)",
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +14, delta_no: -10, flavor_yes: "Finally — real climate action!", flavor_no: "Another empty promise on climate." },
      { group: "business_owners", delta_yes: -8,  delta_no: +6,  flavor_yes: "Regulations will crush small biz energy costs.", flavor_no: "Good — keep government out of energy markets." },
      { group: "farmers",         delta_yes: +4,  delta_no: -2,  flavor_yes: "Rural solar leases could be a new income stream.", flavor_no: "We need cheap diesel, not solar mandates." },
      { group: "working_families",delta_yes: +3,  delta_no: -4,  flavor_yes: "Green jobs in our district.", flavor_no: "My energy bill is already too high." },
      { group: "seniors",         delta_yes: -4,  delta_no: +3,  flavor_yes: "Higher transition costs hurt fixed incomes.", flavor_no: "Keep energy costs low for retirees." },
      { group: "veterans",        delta_yes: +3,  delta_no: -1,  flavor_yes: "Energy independence is a national security issue.", flavor_no: "Prioritize vets, not green projects." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Renewable energy jobs in your district increased by 340.", positive: true },
      { rounds_delayed: 3, text: "Electricity prices rose 4% this quarter during the grid transition.", positive: false },
    ],
    advisor_responses: {
      maya: "This is a generational opportunity. Clean energy jobs lift working families and protect the planet — this is an investment in your district's future, not a cost.",
      rex: "Fifty billion in new spending with no offsets? Your small business owners will feel this in their energy bills. Markets, not mandates, are how we innovate in energy.",
      patel: "Studies show renewable investment creates 3x more jobs per dollar than fossil fuel subsidies. Short-term price increases average 4% but normalize within 18 months per energy transition research.",
    },
  },

  {
    id: "bill_009",
    title: "National Parks Infrastructure Restoration Act",
    summary: "Provides $8 billion to repair and expand facilities in national parks, including trails, visitor centers, and campgrounds. Supporters call it economic development for rural gateway communities. Critics call it unnecessary federal spending on land that could be opened to energy development.",
    category: "environment",
    real_bill_reference: "Great American Outdoors Act (2020)",
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +10, delta_no: -7,  flavor_yes: "Our national parks are public treasures — invest in them.", flavor_no: "That money could go to urban parks and schools." },
      { group: "working_families",delta_yes: +6,  delta_no: -4,  flavor_yes: "Tourism and hospitality jobs benefit our whole region.", flavor_no: "Outdoor recreation is a luxury for people with time off." },
      { group: "farmers",         delta_yes: +5,  delta_no: -4,  flavor_yes: "Rural tourism boosts local economies near parks.", flavor_no: "Federal land locks up resources we need for grazing." },
      { group: "seniors",         delta_yes: +8,  delta_no: -3,  flavor_yes: "Accessible trails mean everyone can enjoy public lands.", flavor_no: "Priorities elsewhere — this isn't urgent." },
      { group: "business_owners", delta_yes: +4,  delta_no: -3,  flavor_yes: "Outdoor tourism is a $900B industry — good investment.", flavor_no: "Private operators can do this without taxpayer money." },
      { group: "veterans",        delta_yes: +5,  delta_no: -2,  flavor_yes: "Veterans' outdoor therapy programs use these facilities.", flavor_no: "Parks should be self-sustaining through user fees." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Tourism revenue in your district's gateway communities rose 11%.", positive: true },
      { rounds_delayed: 3, text: "A federal land use conflict delayed a local resource extraction permit.", positive: false },
    ],
    advisor_responses: {
      maya: "National parks are the most democratic land in America — free to every citizen regardless of income. Investing in accessibility means rural working families can actually use the lands their taxes support.",
      rex: "This is $8 billion for hiking trails while our roads crumble. The federal government owns 28% of American land — it should be generating economic activity, not spending money on visitor centers.",
      patel: "Every dollar invested in national parks generates approximately $10 in local economic activity per National Park Service data. The maintenance backlog is currently $21.8 billion — this bill addresses 36% of it.",
    },
  },

  {
    id: "bill_010",
    title: "Carbon Pricing and Dividend Act",
    summary: "Places a $50-per-ton fee on carbon emissions from fossil fuels. All revenue — projected at $300B annually — is returned as equal dividend payments to every American adult. Economists broadly support it as efficient; the oil industry warns it will spike gas and heating prices.",
    category: "environment",
    real_bill_reference: "Energy Innovation and Carbon Dividend Act",
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +16, delta_no: -12, flavor_yes: "Finally — a market mechanism that takes climate seriously.", flavor_no: "Promises on climate, but the details never help regular people." },
      { group: "working_families",delta_yes: +4,  delta_no: -5,  flavor_yes: "The $1,000/year dividend offsets my gas costs.", flavor_no: "My commute just got 30 cents a gallon more expensive." },
      { group: "farmers",         delta_yes: -8,  delta_no: +7,  flavor_yes: "Diesel fuel for farm equipment will cost a fortune.", flavor_no: "Don't tax the fuel that runs our entire operation." },
      { group: "seniors",         delta_yes: -5,  delta_no: +4,  flavor_yes: "Heating oil and gas prices hurt those on fixed incomes.", flavor_no: "Climate policy shouldn't punish seniors who heat their homes." },
      { group: "business_owners", delta_yes: -6,  delta_no: +5,  flavor_yes: "Energy-intensive businesses face a massive cost increase.", flavor_no: "Competing with countries that have no carbon price is impossible." },
      { group: "veterans",        delta_yes: +2,  delta_no: -2,  flavor_yes: "Energy security and climate stability are defense priorities.", flavor_no: "Rural vets drive long distances — gas taxes hit us hard." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Carbon emissions in your district fell 8% as businesses shifted energy sources.", positive: true },
      { rounds_delayed: 3, text: "Diesel fuel costs increased 28 cents per gallon, affecting local trucking and agriculture.", positive: false },
    ],
    advisor_responses: {
      maya: "Carbon pricing is the one climate policy economists across the spectrum endorse. And the dividend — equal to every adult — is actually progressive: it redistributes wealth from heavy energy users to working families.",
      rex: "This is a gas tax dressed up as policy. The dividend sounds nice until your heating bill doubles and your commute costs $50 more a month. Rural Americans bear this cost disproportionately.",
      patel: "The consensus from 3,500+ economists is that carbon pricing is the most cost-efficient emissions reduction tool. Studies show the bottom 40% of earners net positive from the dividend after energy cost increases.",
    },
  },

  {
    id: "bill_011",
    title: "Wildfire Prevention and Forest Management Grant",
    summary: "Allocates $4B for prescribed burns, forest thinning, and community firebreak programs in western states. Forestry experts broadly support it as science-based risk reduction. Environmental advocates are divided — some oppose controlled burns near wilderness areas.",
    category: "environment",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "farmers",         delta_yes: +12, delta_no: -9,  flavor_yes: "Wildfires destroy crops and livestock — we need this.", flavor_no: "Government can't manage land as well as we can." },
      { group: "working_families",delta_yes: +8,  delta_no: -5,  flavor_yes: "Protecting homes and communities is basic government duty.", flavor_no: "There are bigger priorities than forest management." },
      { group: "young_voters",    delta_yes: +6,  delta_no: -5,  flavor_yes: "Climate-driven fires need aggressive prevention policies.", flavor_no: "Prescribed burns near wilderness zones is still harmful." },
      { group: "seniors",         delta_yes: +7,  delta_no: -3,  flavor_yes: "Smoke from wildfires is deadly for people with lung issues.", flavor_no: "Other pressing issues deserve this funding." },
      { group: "business_owners", delta_yes: +6,  delta_no: -4,  flavor_yes: "Wildfire disruption costs our supply chains millions.", flavor_no: "The market, not government, should manage risk." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Many veterans live in wildfire-prone rural communities.", flavor_no: "Government firefighting is already inefficient — why expand it." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Forest thinning reduced wildfire risk scores in three county zones near your district.", positive: true },
      { rounds_delayed: 3, text: "A prescribed burn expanded unexpectedly, causing temporary air quality issues.", positive: false },
    ],
    advisor_responses: {
      maya: "Climate change has doubled annual acres burned since 1980. Prescribed burns and forest thinning aren't optional anymore — they're the scientifically validated method to protect both ecosystems and communities.",
      rex: "Four billion dollars for the federal government to decide where to burn forests? Ranchers and local forestry officials know this land better than Washington. Let communities manage their own wildfire risk.",
      patel: "Forest Service data shows prescribed burns reduce subsequent wildfire intensity by 75% in treated areas. The 2021 Caldor fire, which destroyed 1,000 homes, was stopped at the boundary of a previously thinned zone.",
    },
  },

  {
    id: "bill_012",
    title: "Plastic Packaging Reduction and Recycling Act",
    summary: "Mandates that consumer goods companies reduce plastic packaging by 30% within 5 years and fund national recycling infrastructure. Companies may face fines up to $1M per violation. Industry groups warn of higher consumer goods prices; environmentalists call it a minimum first step.",
    category: "environment",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +12, delta_no: -8,  flavor_yes: "Plastic pollution is choking oceans and wildlife.", flavor_no: "Feels performative — the climate crisis is bigger than packaging." },
      { group: "working_families",delta_yes: -3,  delta_no: +3,  flavor_yes: "Packaged goods will cost more at the grocery store.", flavor_no: "Consumer prices going up hurts working people most." },
      { group: "seniors",         delta_yes: +4,  delta_no: -2,  flavor_yes: "Leave a cleaner world for our grandchildren.", flavor_no: "Companies will pass the compliance cost to consumers." },
      { group: "business_owners", delta_yes: -10, delta_no: +8,  flavor_yes: "Compliance costs are enormous for small manufacturers.", flavor_no: "My packaging vendor says this triples material costs." },
      { group: "farmers",         delta_yes: +2,  delta_no: -2,  flavor_yes: "Plastic waste pollutes irrigation water and soil.", flavor_no: "Agricultural packaging is already efficiency-optimized — don't regulate it." },
      { group: "veterans",        delta_yes: +3,  delta_no: -2,  flavor_yes: "Environmental health is public health.", flavor_no: "Regulations like this destroy manufacturing jobs." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Recycling facility investment created 180 jobs in your district.", positive: true },
      { rounds_delayed: 3, text: "Consumer goods prices rose an average of 3% as companies passed compliance costs forward.", positive: false },
    ],
    advisor_responses: {
      maya: "The U.S. generates 80 million tons of plastic waste per year. Corporations won't reduce packaging voluntarily — the profit motive runs the other way. This puts the cost of pollution where it belongs: on the polluter.",
      rex: "More mandates, more fines, higher prices for every family's grocery cart. Environmental goals are valid — but the mechanism is command-and-control regulation that raises costs and kills competitiveness.",
      patel: "The EU implemented similar packaging reduction mandates in 2022; grocery prices rose 1.8% in the first year but plastic waste fell 22%. U.S. recycling infrastructure is poorly funded relative to comparable nations.",
    },
  },

  {
    id: "bill_013",
    title: "Offshore Wind Development Authorization Act",
    summary: "Opens 3 million acres of federal offshore waters to wind farm leases, primarily in the Atlantic and Pacific. Projections suggest capacity to power 12 million homes. Commercial fishing industries oppose interference with traditional fishing grounds; coastal communities are divided.",
    category: "environment",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +13, delta_no: -9,  flavor_yes: "12 million homes on clean power is transformational.", flavor_no: "The environmental review process is being fast-tracked." },
      { group: "working_families",delta_yes: +6,  delta_no: -4,  flavor_yes: "Offshore construction and maintenance are good-paying jobs.", flavor_no: "Fishing jobs will be destroyed in coastal communities." },
      { group: "farmers",         delta_yes: +1,  delta_no: -1,  flavor_yes: "Doesn't really affect farming one way or another.", flavor_no: "Offshore wind doesn't solve the ag community's energy costs." },
      { group: "seniors",         delta_yes: +3,  delta_no: -2,  flavor_yes: "Lower energy costs over time benefit everyone.", flavor_no: "Rushing this development doesn't feel safe." },
      { group: "business_owners", delta_yes: -4,  delta_no: +3,  flavor_yes: "Coastal tourism businesses may face visual impact issues.", flavor_no: "Marine commerce routes and shipping could be disrupted." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Domestic energy production reduces dependence on foreign oil.", flavor_no: "Offshore installations create naval navigation hazards." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Energy supply diversification reduced regional electricity price volatility.", positive: true },
      { rounds_delayed: 3, text: "Fishing industry groups report disrupted migration routes affecting commercial catch.", positive: false },
    ],
    advisor_responses: {
      maya: "Offshore wind is the single fastest path to large-scale decarbonization of the electricity grid. Every year we delay is another year of climate-driven flooding, drought, and wildfire in communities that can least afford it.",
      rex: "Federal ocean leases for industrial wind farms that displace fishing communities and maritime industries — this is coastal elites deciding the ocean belongs to their preferred energy project, not the families who've worked it for generations.",
      patel: "Wind capacity off U.S. coasts could theoretically power the entire country. Current studies show commercial fishing impact ranges from minimal to significant depending on placement — the policy details on zone selection matter enormously.",
    },
  },

  {
    id: "bill_014",
    title: "Agricultural Methane Reduction Incentive Program",
    summary: "Offers voluntary grants and tax credits for farms that install methane capture systems on livestock operations. No mandates — participation is incentivized. Environmentalists say it is too weak; agricultural industry supports the voluntary approach as an alternative to regulation.",
    category: "environment",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "farmers",         delta_yes: +14, delta_no: -8,  flavor_yes: "Paid to reduce emissions? Voluntary and fair — I'll take it.", flavor_no: "Even voluntary programs become mandates in a few years." },
      { group: "young_voters",    delta_yes: -3,  delta_no: +2,  flavor_yes: "Voluntary programs won't move the needle on methane fast enough.", flavor_no: "It's a start, but too weak to matter at scale." },
      { group: "working_families",delta_yes: +3,  delta_no: -2,  flavor_yes: "Infrastructure installation creates local jobs.", flavor_no: "Farm subsidies don't help urban families." },
      { group: "seniors",         delta_yes: +4,  delta_no: -2,  flavor_yes: "Methane capture also reduces odor in rural communities.", flavor_no: "We have bigger public health priorities to fund." },
      { group: "business_owners", delta_yes: +2,  delta_no: -1,  flavor_yes: "Tax credits for clean investments are always welcome.", flavor_no: "Agribusiness incentives don't help my sector." },
      { group: "veterans",        delta_yes: +3,  delta_no: -2,  flavor_yes: "Voluntary environmental programs respect landowner rights.", flavor_no: "Methane subsidies are a drop in the climate bucket." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "14 farms in your district enrolled, reducing local methane output 12%.", positive: true },
      { rounds_delayed: 3, text: "Environmental advocates file suit challenging the program as inadequate under climate law.", positive: false },
    ],
    advisor_responses: {
      maya: "Agriculture is 10% of U.S. greenhouse gas emissions, with methane being the fastest-acting. Voluntary is a compromise, but incentives at this scale could move the majority of large livestock operations within five years.",
      rex: "This is exactly how environmental policy should work — voluntary, incentive-based, respecting property rights. Farmers who want to install capture systems get help. Those who don't, aren't forced. This is the model for environmental cooperation.",
      patel: "EPA data shows voluntary agricultural programs achieve 40-60% of the emissions reductions that equivalent mandates would achieve, but at substantially lower economic and political cost. The tradeoff depends on urgency.",
    },
  },

  // ─── HEALTHCARE (6) ────────────────────────────────────────────────────────

  {
    id: "bill_015",
    title: "Medicare Drug Price Negotiation Act",
    summary: "Allows Medicare to negotiate directly with pharmaceutical companies on the price of the 20 most-prescribed drugs. Could save the federal government $100B over 10 years. Pharma companies warn reduced profits will cut R&D investment and slow the development of new medications.",
    category: "healthcare",
    real_bill_reference: "Inflation Reduction Act drug negotiation provisions (2022)",
    constituent_impacts: [
      { group: "seniors",         delta_yes: +16, delta_no: -12, flavor_yes: "Finally — I can afford my heart medication.", flavor_no: "My prescriptions doubled in cost while Medicare delayed." },
      { group: "working_families",delta_yes: +8,  delta_no: -5,  flavor_yes: "Lower drug prices help everyone with insurance gaps.", flavor_no: "Why does it only cover 20 drugs?" },
      { group: "veterans",        delta_yes: +8,  delta_no: -6,  flavor_yes: "The VA already negotiates prices — this is overdue for Medicare.", flavor_no: "Drug innovation benefits all veterans eventually." },
      { group: "young_voters",    delta_yes: +7,  delta_no: -4,  flavor_yes: "Drug company profits are unconscionable.", flavor_no: "Pharma investment slowing could delay future cures." },
      { group: "business_owners", delta_yes: -4,  delta_no: +3,  flavor_yes: "Pharma clients of my business may cut spending.", flavor_no: "Government price controls set a bad precedent for all industries." },
      { group: "farmers",         delta_yes: +3,  delta_no: -2,  flavor_yes: "We use Medicare too.", flavor_no: "Drug innovation isn't a farm issue." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Average cost of the top 10 Medicare drugs fell 18% for beneficiaries in your district.", positive: true },
      { rounds_delayed: 3, text: "Two major pharma companies reduced R&D investment citing pricing uncertainty.", positive: false },
    ],
    advisor_responses: {
      maya: "Americans pay 3x more for the same drugs sold in Canada and Germany. These are drugs often developed with public research funding. Negotiating fair prices isn't price control — it's ending a government-protected price gouge.",
      rex: "The pharmaceutical industry invests $100B a year in R&D precisely because there are returns. Compress margins, and that investment goes elsewhere. The patients who'll die from delayed cures 20 years from now don't get to testify at committee hearings.",
      patel: "The VA currently negotiates and pays 40% less than Medicare for identical drugs. RAND studies show Medicare negotiation could save beneficiaries $86B annually. R&D impact is disputed — pharma PR is not independent research.",
    },
  },

  {
    id: "bill_016",
    title: "Rural Hospital Emergency Stabilization Fund",
    summary: "Creates a $12B emergency fund to prevent rural hospital closures, with grants tied to serving Medicare/Medicaid patients. Over 140 rural hospitals have closed since 2010. Hospital administrators say without funding, dozens more will shutter in the next two years.",
    category: "healthcare",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +10, delta_no: -7,  flavor_yes: "Without our county hospital, the nearest ER is 45 minutes away.", flavor_no: "Where does this money come from — our taxes?" },
      { group: "seniors",         delta_yes: +14, delta_no: -10, flavor_yes: "I cannot drive 2 hours for dialysis three times a week.", flavor_no: "Hospital funding is critically important for our community." },
      { group: "farmers",         delta_yes: +12, delta_no: -8,  flavor_yes: "Rural healthcare is a crisis — our neighbors are dying.", flavor_no: "Government grants keep inefficient hospitals alive artificially." },
      { group: "young_voters",    delta_yes: +5,  delta_no: -3,  flavor_yes: "Healthcare access shouldn't depend on your zip code.", flavor_no: "Telehealth and urgent care are better solutions." },
      { group: "business_owners", delta_yes: +4,  delta_no: -3,  flavor_yes: "A hospital closure devastates the whole local economy.", flavor_no: "Unsustainable hospitals should be allowed to close and restructure." },
      { group: "veterans",        delta_yes: +9,  delta_no: -6,  flavor_yes: "Many veterans live in rural areas and depend on local hospitals.", flavor_no: "VA should expand, not prop up failing civilian hospitals." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Three hospitals in your district were prevented from closing, preserving 420 healthcare jobs.", positive: true },
      { rounds_delayed: 3, text: "Audit shows 2 funded hospitals used grants for administrative costs rather than patient services.", positive: false },
    ],
    advisor_responses: {
      maya: "Rural hospital closures are a racial and economic justice crisis. Communities of color and low-income rural areas are disproportionately losing hospitals. This isn't an abstract fiscal question — people are dying in transit to care.",
      rex: "If a hospital can't sustain itself serving its community's actual needs, propping it up with federal grants doesn't fix the underlying problem. Rural America needs innovative models — mobile care, telehealth — not bureaucratic bailouts.",
      patel: "RUPRI data shows communities losing hospitals see 5.9% higher mortality rates for preventable conditions. The 140+ closures since 2010 correlate directly with Medicare/Medicaid reimbursement rates set below operating costs.",
    },
  },

  {
    id: "bill_017",
    title: "Mental Health Parity and Access Expansion Act",
    summary: "Requires all insurance plans to cover mental health and substance use treatment on equal terms with physical health. Eliminates annual visit caps for therapy and mandates 24-hour crisis lines. Insurers warn premiums could rise 5-8% to cover expanded behavioral health claims.",
    category: "healthcare",
    real_bill_reference: "Mental Health Parity and Addiction Equity Act (strengthened)",
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +15, delta_no: -10, flavor_yes: "Mental health IS health — this is long overdue.", flavor_no: "My premium going up 8% will hurt more than it helps." },
      { group: "working_families",delta_yes: +10, delta_no: -6,  flavor_yes: "My family can finally get the therapy we need.", flavor_no: "Higher premiums will eat into our take-home pay." },
      { group: "veterans",        delta_yes: +12, delta_no: -8,  flavor_yes: "PTSD and TBI are serious — coverage gaps are killing veterans.", flavor_no: "VA mental health should be fixed first." },
      { group: "seniors",         delta_yes: +6,  delta_no: -3,  flavor_yes: "Loneliness and depression in seniors is a healthcare crisis.", flavor_no: "Premium increases strain Medicare supplemental plans." },
      { group: "business_owners", delta_yes: -6,  delta_no: +5,  flavor_yes: "Employee mental health affects productivity.", flavor_no: "Benefit mandates raise my payroll costs significantly." },
      { group: "farmers",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Farm stress and suicide rates are sky-high — we need this.", flavor_no: "Mandate-driven premium increases hurt small farm families." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Mental health service utilization in your district rose 31%, reducing ER visits for psychiatric crises.", positive: true },
      { rounds_delayed: 3, text: "Average insurance premiums in your district rose 6% across employer plans.", positive: false },
    ],
    advisor_responses: {
      maya: "We've known for 30 years that mental health parity is the right policy. The 2008 MHPAEA has loopholes big enough to drive a truck through. Closing them means the 1 in 5 Americans with mental illness can actually get care.",
      rex: "Every new insurance mandate raises premiums for everyone. The people most hurt by higher premiums are working families who pay directly. True access comes from reducing barriers, not mandating coverage that prices people out of the market.",
      patel: "Unmet mental health needs cost the U.S. economy $282B annually in lost productivity. Actuarial models find parity requirements raise premiums 2-5% initially but reduce total healthcare spending over 5 years as early treatment prevents costly crises.",
    },
  },

  {
    id: "bill_018",
    title: "Prescription Drug Affordability Cap Act",
    summary: "Caps out-of-pocket costs for all prescription drugs at $2,000 per year for Medicare patients and $3,500 for those with private insurance. Pharmaceutical companies would cover the difference, funded by a surcharge on drugs that raise prices faster than inflation.",
    category: "healthcare",
    real_bill_reference: "Medicare out-of-pocket cap from Inflation Reduction Act (2022)",
    constituent_impacts: [
      { group: "seniors",         delta_yes: +14, delta_no: -10, flavor_yes: "My insulin costs me $9,000 a year — this is life or death.", flavor_no: "Surcharges on pharma will be passed to consumers anyway." },
      { group: "working_families",delta_yes: +9,  delta_no: -6,  flavor_yes: "No one should go bankrupt buying medication.", flavor_no: "The cap only helps people with very high drug costs." },
      { group: "veterans",        delta_yes: +7,  delta_no: -5,  flavor_yes: "Veterans with chronic conditions are bankrupted by drug costs.", flavor_no: "VA benefits should cover this — fix that system first." },
      { group: "young_voters",    delta_yes: +6,  delta_no: -4,  flavor_yes: "Prescription costs are a systemic failure of market healthcare.", flavor_no: "This only helps high-cost patients — most people see no change." },
      { group: "business_owners", delta_yes: -4,  delta_no: +3,  flavor_yes: "Price controls in any industry create long-term shortages.", flavor_no: "Government-set prices distort the entire drug market." },
      { group: "farmers",         delta_yes: +3,  delta_no: -2,  flavor_yes: "Farm families have chronic health conditions too.", flavor_no: "Medication costs are better addressed through competition." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Medication adherence in your district increased 28%, reducing hospitalizations for preventable conditions.", positive: true },
      { rounds_delayed: 3, text: "One pharmaceutical manufacturer discontinued two low-revenue specialty drugs citing the surcharge model.", positive: false },
    ],
    advisor_responses: {
      maya: "Forty-five million Americans skip or ration medications because of cost. When someone chooses between insulin and groceries, that's a moral failure, not a market outcome. This cap prevents the worst cases of pharmaceutical extortion.",
      rex: "Price caps and surcharges reduce pharmaceutical profitability — and that reduced profitability means fewer drug candidates entering development. The patients who suffer are those whose disease has no future cure because it wasn't profitable to develop one.",
      patel: "Commonwealth Fund data shows 29% of U.S. adults didn't fill prescriptions due to cost in 2022, vs. 8% in other high-income nations. Modeling shows the $2,000 cap would benefit approximately 3 million high-cost patients significantly.",
    },
  },

  {
    id: "bill_019",
    title: "Community Health Center Funding Expansion",
    summary: "Triples funding for Federally Qualified Health Centers, which provide sliding-scale primary care to uninsured and low-income patients. There are currently 1,400 centers serving 30 million patients. Expansion would add 500 centers and an estimated 8,000 healthcare jobs.",
    category: "healthcare",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +12, delta_no: -8,  flavor_yes: "Community health centers are the only care option for millions.", flavor_no: "Where does this funding come from — Medicare?" },
      { group: "young_voters",    delta_yes: +8,  delta_no: -5,  flavor_yes: "Accessible, affordable care regardless of income is a right.", flavor_no: "We need universal healthcare, not a patchwork of centers." },
      { group: "seniors",         delta_yes: +6,  delta_no: -3,  flavor_yes: "These centers fill gaps Medicare doesn't cover.", flavor_no: "Hospital systems do this better with proper funding." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Some veterans use community centers when VA wait times are long.", flavor_no: "This doesn't solve the fundamental VA underfunding." },
      { group: "farmers",         delta_yes: +9,  delta_no: -6,  flavor_yes: "Rural FQHCs are often the only doctor within 60 miles.", flavor_no: "Government healthcare never delivers what it promises." },
      { group: "business_owners", delta_yes: +3,  delta_no: -2,  flavor_yes: "Healthy workers are more productive workers.", flavor_no: "This grows federal healthcare bureaucracy further." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "A new community health center opened in an underserved neighborhood in your district.", positive: true },
      { rounds_delayed: 3, text: "Staffing shortages limited 3 new centers to part-time operation in the first year.", positive: false },
    ],
    advisor_responses: {
      maya: "Community health centers deliver more primary care per dollar than any other model. They've operated in America since 1965, they're bipartisan, and every dollar invested prevents $6 in emergency room costs down the line.",
      rex: "This is triple the funding for a government healthcare model when the private sector and charitable clinics could do this more efficiently. Federally Qualified Health Centers often struggle to recruit physicians because of bureaucratic requirements.",
      patel: "FQHCs serve 1 in 11 Americans and produce measurably better health outcomes for preventable conditions than emergency-room-dependent care. Cost per patient is 24% lower than hospital outpatient alternatives.",
    },
  },

  {
    id: "bill_020",
    title: "Veterans Mental Health and Suicide Prevention Act",
    summary: "Provides $2.5B to expand VA mental health staffing by 15,000 positions, reduce therapy wait times to 7 days, and fund outreach programs for veterans outside the VA system. Veteran suicide rates remain 57% higher than the general population.",
    category: "healthcare",
    real_bill_reference: "Veterans Access to Care Act provisions",
    constituent_impacts: [
      { group: "veterans",        delta_yes: +18, delta_no: -15, flavor_yes: "22 veterans a day die by suicide — this is an emergency.", flavor_no: "VA bureaucracy will absorb this funding without helping veterans." },
      { group: "working_families",delta_yes: +6,  delta_no: -3,  flavor_yes: "Our neighbors who served deserve immediate support.", flavor_no: "Mental health funding should go to everyone, not just veterans." },
      { group: "seniors",         delta_yes: +8,  delta_no: -4,  flavor_yes: "Vietnam-era veterans are aging and struggling.", flavor_no: "Mental health care for all seniors should come first." },
      { group: "young_voters",    delta_yes: +7,  delta_no: -4,  flavor_yes: "Veterans who served deserve unconditional care.", flavor_no: "We shouldn't silo mental health care by service status." },
      { group: "business_owners", delta_yes: +3,  delta_no: -2,  flavor_yes: "Veterans make great employees — help them transition well.", flavor_no: "Targeted spending is fine if it's actually efficient." },
      { group: "farmers",         delta_yes: +6,  delta_no: -4,  flavor_yes: "Many farmers are veterans — this hits close to home.", flavor_no: "VA wait times will still be terrible in two years." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Average VA mental health appointment wait time in your district fell from 28 to 9 days.", positive: true },
      { rounds_delayed: 3, text: "VA reports difficulty retaining newly hired therapists at government pay rates.", positive: false },
    ],
    advisor_responses: {
      maya: "Asking young people to serve, experience trauma, and then returning them to a system with 28-day wait times for a mental health appointment is a national disgrace. The investment in care must match the investment in combat.",
      rex: "Every American who served deserves support. But VA expansion needs to be paired with accountability — more money flowing into a system with 300,000-case backlogs just creates more bureaucracy. Reform alongside funding.",
      patel: "VA studies show veterans receiving timely mental health care within 7 days of need have 40% lower suicide attempt rates. Current median wait time is 23 days. This bill directly addresses the measurable gap.",
    },
  },

  // ─── EDUCATION (6) ─────────────────────────────────────────────────────────

  {
    id: "bill_021",
    title: "Student Loan Interest Rate Cap Act",
    summary: "Caps federal student loan interest rates at 3.5% and allows existing borrowers to refinance at current rates. Estimated cost: $80B over 10 years. Critics say it primarily benefits college graduates who earn more over their lifetimes and question why public money should subsidize them.",
    category: "education",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +16, delta_no: -12, flavor_yes: "I'm paying 6.5% interest on $60K — this matters enormously.", flavor_no: "We need cancellation, not just a rate cap." },
      { group: "working_families",delta_yes: +5,  delta_no: -4,  flavor_yes: "Our kids went to college — this helps them pay it back.", flavor_no: "Why should people who didn't go to college subsidize those who did?" },
      { group: "seniors",         delta_yes: +3,  delta_no: -3,  flavor_yes: "This helps young people start families and buy homes.", flavor_no: "The federal deficit doesn't need more $80B programs." },
      { group: "business_owners", delta_yes: +4,  delta_no: -3,  flavor_yes: "Employees with less debt stress work better.", flavor_no: "Government should not be subsidizing private education decisions." },
      { group: "farmers",         delta_yes: +2,  delta_no: -3,  flavor_yes: "My kids took out loans to go to ag school.", flavor_no: "College graduates earn way more than farmers — why do they get help?" },
      { group: "veterans",        delta_yes: +4,  delta_no: -3,  flavor_yes: "Veterans who used GI Bill and still have loans would benefit.", flavor_no: "GI Bill already handles education costs for veterans." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Young adult homeownership in your district ticked up 4% as debt burdens eased.", positive: true },
      { rounds_delayed: 3, text: "Federal education lending cost rose $8B in year one due to refinancing activity.", positive: false },
    ],
    advisor_responses: {
      maya: "Six percent interest on federal student loans is a government profit center, not a sound education policy. Every point of interest above the government's borrowing cost is wealth extracted from young adults trying to build a future.",
      rex: "If you take out a loan, you pay it back with interest — that's how money works. Subsidizing the loans of college graduates, who statistically earn significantly more than non-graduates, is a regressive transfer from poorer to richer.",
      patel: "Federal student loan interest rates currently exceed the government's own borrowing costs by 2-4 percentage points. CBO scores the gap between rates and cost as effective revenue. A 3.5% cap would reduce that spread significantly.",
    },
  },

  {
    id: "bill_022",
    title: "Universal School Lunch and Breakfast Program",
    summary: "Eliminates lunch and breakfast fees for all K-12 students, regardless of family income. Ensures no child sits through a class hungry due to an unpaid lunch balance. Critics argue it eliminates means-testing and spends federal money on children from affluent families.",
    category: "education",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +12, delta_no: -8,  flavor_yes: "No more lunch debt shame for our kids.", flavor_no: "Make the rich pay — means-test it properly." },
      { group: "seniors",         delta_yes: +8,  delta_no: -4,  flavor_yes: "Hungry children can't learn — this is basic.", flavor_no: "Wealthy families shouldn't get free lunches." },
      { group: "young_voters",    delta_yes: +9,  delta_no: -5,  flavor_yes: "School meal debt is a human rights issue.", flavor_no: "Universal programs dilute money away from those who need it most." },
      { group: "farmers",         delta_yes: +5,  delta_no: -3,  flavor_yes: "This program buys American-grown food — good for farming.", flavor_no: "Budget should be targeted to low-income schools only." },
      { group: "business_owners", delta_yes: -3,  delta_no: +3,  flavor_yes: "Federal mandate removes flexibility from local school districts.", flavor_no: "Schools should manage their own lunch programs." },
      { group: "veterans",        delta_yes: +6,  delta_no: -3,  flavor_yes: "Military family children deserve free school meals.", flavor_no: "There are better-targeted ways to help military families." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Reported school day attendance in your district rose 3% as food insecurity dropped.", positive: true },
      { rounds_delayed: 3, text: "Federal food program expenditures rose $6B due to expanded eligibility, squeezing other school funding.", positive: false },
    ],
    advisor_responses: {
      maya: "No child should have their lunch tray taken from them in front of classmates over a $1.75 balance. Universal programs eliminate the stigma, the administrative overhead of means-testing, and the heartbreaking lunch debt cycle.",
      rex: "Universal school meals spend federal money feeding children from $200,000-income households. That's a poor use of limited resources. Needs-based programs have worked for 50 years — don't dismantle them in favor of universalism.",
      patel: "Studies from districts that piloted universal meals show test score improvements, particularly in math. Administrative costs of means-testing consume approximately 12% of targeted program budgets; universalization eliminates that overhead.",
    },
  },

  {
    id: "bill_023",
    title: "STEM Education and Research Grant Program",
    summary: "Provides $4B in competitive grants to K-12 schools and community colleges for science labs, technology curriculum, and teacher training in STEM fields. Prioritizes rural and underserved districts. Critics wonder why arts and humanities are left behind as STEM fields get another boost.",
    category: "education",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +8,  delta_no: -5,  flavor_yes: "Tech and science skills are the jobs of the future.", flavor_no: "STEM obsession devalues creative and critical thinking skills." },
      { group: "working_families",delta_yes: +9,  delta_no: -5,  flavor_yes: "STEM skills lead directly to good-paying careers.", flavor_no: "My kid is an artist — education funding shouldn't be siloed." },
      { group: "farmers",         delta_yes: +7,  delta_no: -4,  flavor_yes: "Rural school grants would be transformative for our district.", flavor_no: "Agriculture schools should be in this grant competition too." },
      { group: "seniors",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Training the next generation in technology is smart.", flavor_no: "Schools need better overall funding, not just STEM." },
      { group: "business_owners", delta_yes: +10, delta_no: -6,  flavor_yes: "Our biggest hiring problem is finding STEM-skilled candidates.", flavor_no: "Private sector should fund STEM training, not taxpayers." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Veterans transitioning to tech careers need these pathways.", flavor_no: "CTE programs are more practical than STEM grants." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Your district school received a $2.3M STEM lab grant, adding advanced robotics and coding courses.", positive: true },
      { rounds_delayed: 3, text: "Teacher shortage in STEM fields limits grant utilization — 30% of lab equipment goes unused.", positive: false },
    ],
    advisor_responses: {
      maya: "Rural and underserved students lack access to even basic coding or chemistry labs. This grant directly addresses structural inequality in educational opportunity — rich suburban schools already have what these grants provide.",
      rex: "STEM grants are fine in concept, but the federal government has been pouring money into education for 60 years with no measurable improvement. Local school boards, not federal grant competitions, should decide curriculum investment.",
      patel: "Georgetown CEW projects 3.5 million unfilled STEM jobs by 2030. Rural areas produce 25% fewer STEM graduates than urban areas despite similar population share. Targeted rural grants address a documented, measurable skills gap.",
    },
  },

  {
    id: "bill_024",
    title: "Universal Pre-Kindergarten Access Act",
    summary: "Funds free, voluntary pre-K for all 3-and-4-year-olds through grants to states. Nobel laureate economists argue early education has the highest return of any public investment. Critics question quality control and whether families prefer home care over government programs.",
    category: "education",
    real_bill_reference: "Build Back Better Act pre-K provisions",
    constituent_impacts: [
      { group: "working_families",delta_yes: +14, delta_no: -9,  flavor_yes: "Childcare costs are destroying young families — this helps.", flavor_no: "Government pre-K isn't the same as a good private daycare." },
      { group: "seniors",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Early education is the best investment a society can make.", flavor_no: "The quality of government childcare is often poor." },
      { group: "young_voters",    delta_yes: +10, delta_no: -7,  flavor_yes: "This lets parents — especially mothers — return to work.", flavor_no: "I want to choose my childcare, not default to government programs." },
      { group: "business_owners", delta_yes: +6,  delta_no: -4,  flavor_yes: "Employee parents are more productive when childcare is stable.", flavor_no: "More federal programs mean higher taxes on businesses." },
      { group: "farmers",         delta_yes: +4,  delta_no: -5,  flavor_yes: "Farm families have limited childcare options — this helps.", flavor_no: "We should choose whether to use government childcare, not be pushed into it." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Military families especially struggle with childcare.", flavor_no: "Military childcare programs are already underfunded — fix those first." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Maternal workforce participation in your district rose 7% as childcare became accessible.", positive: true },
      { rounds_delayed: 3, text: "State implementation struggles — half of districts report teacher quality challenges in new programs.", positive: false },
    ],
    advisor_responses: {
      maya: "James Heckman, the Nobel-winning economist, has spent a career proving that pre-K has the highest return on investment of any education spending. This isn't ideology — it's math. Every dollar invested returns $7-13 in reduced social costs.",
      rex: "Parents, not the federal government, should choose how their young children are cared for. Many families prefer home care, religious programs, or community centers. A government pre-K creates perverse incentives to push all 3-year-olds into institutional settings.",
      patel: "Perry Preschool and Abecedarian Project data show long-term returns of $7-13 per dollar. However, Head Start evaluations show quality is highly variable. State block grants with quality standards historically outperform federal direct provision.",
    },
  },

  {
    id: "bill_025",
    title: "Community College Free Tuition Grant Act",
    summary: "Provides states with matching funds to eliminate tuition at two-year community colleges. Currently 3.7 million community college students pay average $3,800 per year in tuition. The program would cost approximately $11B annually; opponents argue subsidizing tuition reduces institutional quality incentives.",
    category: "education",
    real_bill_reference: "America's College Promise Act",
    constituent_impacts: [
      { group: "working_families",delta_yes: +11, delta_no: -7,  flavor_yes: "Two years free means my kid can get a trade cert without debt.", flavor_no: "Why are we paying for everyone's college? What about workers without degrees?" },
      { group: "young_voters",    delta_yes: +12, delta_no: -8,  flavor_yes: "Community college is the most accessible path to a career.", flavor_no: "This doesn't address the four-year university debt crisis." },
      { group: "seniors",         delta_yes: +5,  delta_no: -4,  flavor_yes: "Community colleges serve adults returning to the workforce too.", flavor_no: "Trade schools are more valuable — fund those directly instead." },
      { group: "business_owners", delta_yes: +7,  delta_no: -5,  flavor_yes: "A more skilled local workforce benefits my business directly.", flavor_no: "Government tuition subsidies lead to credential inflation." },
      { group: "farmers",         delta_yes: +6,  delta_no: -4,  flavor_yes: "Farm kids benefit from accessible ag and tech programs.", flavor_no: "Farming doesn't require a college credential — this misses us." },
      { group: "veterans",        delta_yes: +5,  delta_no: -3,  flavor_yes: "Veterans who've used GI Bill love community college pathways.", flavor_no: "GI Bill already handles this for veterans — expand that instead." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Community college enrollment in your district rose 22% in the first year of free tuition.", positive: true },
      { rounds_delayed: 3, text: "State budget strain from matching funds requirement led to cuts in adult education programs.", positive: false },
    ],
    advisor_responses: {
      maya: "Community colleges are where America's working class gets a second chance. They serve the oldest students, the most economically vulnerable, and produce the welders, nurses, and technicians the economy actually needs. This investment pays for itself.",
      rex: "When government makes something free, it removes the price signal that drives quality. Community colleges already struggle with completion rates — subsidizing tuition for an institution 60% of students don't finish doesn't fix the underlying problem.",
      patel: "Tennessee Promise, a free community college program, increased enrollment 25% and improved completion rates 8%. However, 47% of community college students nationally don't complete a credential. Access without completion is a limited investment.",
    },
  },

  {
    id: "bill_026",
    title: "School Safety and Infrastructure Modernization Grant",
    summary: "Provides $6B to K-12 schools for security upgrades, mental health counselors, and aging building repairs. All three spending areas are mandated in the allocation. Critics argue the security provisions fund police presence that disproportionately harms minority students.",
    category: "education",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +9,  delta_no: -6,  flavor_yes: "Our school building has asbestos and no counselors — this helps.", flavor_no: "More police in schools criminalizes normal student behavior." },
      { group: "seniors",         delta_yes: +8,  delta_no: -4,  flavor_yes: "Schools need to be safe for children to learn.", flavor_no: "Security theater doesn't prevent motivated attackers." },
      { group: "young_voters",    delta_yes: -2,  delta_no: +3,  flavor_yes: "Counselors yes, but security mandates criminalize students.", flavor_no: "The security provisions will hurt students of color most." },
      { group: "business_owners", delta_yes: +5,  delta_no: -3,  flavor_yes: "Safe, modern schools attract families and workforce to our area.", flavor_no: "Local school boards should control this, not Congress." },
      { group: "farmers",         delta_yes: +7,  delta_no: -4,  flavor_yes: "Our rural school is 60 years old and falling apart.", flavor_no: "Building grants are fine but security mandates are unnecessary." },
      { group: "veterans",        delta_yes: +7,  delta_no: -4,  flavor_yes: "School safety is a genuine issue — and counselors are critical.", flavor_no: "The mental health provisions don't go far enough." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Your district school replaced its 50-year-old HVAC system and hired two counselors.", positive: true },
      { rounds_delayed: 3, text: "Three schools report student discipline referrals rose after new security measures were implemented.", positive: false },
    ],
    advisor_responses: {
      maya: "Mental health counselors and modernized buildings — yes. But bundling mandatory security measures into this grant is a pipeline to over-policing schools. Students of color are suspended and referred to law enforcement at 3x the rate of white students.",
      rex: "Parents want their children safe at school. Mental health, physical safety, and modern facilities are all legitimate priorities. This bill addresses all three — and local administrators can determine the right balance for their community.",
      patel: "GAO research shows schools with counselor-to-student ratios below 1:250 have meaningfully higher discipline incident rates. The security bundling is the contested element — evidence on security theater vs. effective measures is mixed.",
    },
  },

  // ─── IMMIGRATION (7) ───────────────────────────────────────────────────────

  {
    id: "bill_027",
    title: "Border Security Infrastructure Modernization Act",
    summary: "Allocates $14B for physical barriers, sensor technology, and 5,000 additional border patrol agents along the southern border. Supporters say it reduces illegal crossings; critics argue it's expensive theater that doesn't address root causes of migration.",
    category: "immigration",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +5,  delta_no: -4,  flavor_yes: "Secure borders are basic government responsibility.", flavor_no: "This money would be better spent on immigration courts." },
      { group: "seniors",         delta_yes: +7,  delta_no: -5,  flavor_yes: "Border security is a legitimate public safety concern.", flavor_no: "$14B on a wall when Medicare is underfunded — really?" },
      { group: "farmers",         delta_yes: -3,  delta_no: +4,  flavor_yes: "I depend on cross-border agricultural workers.", flavor_no: "Restricting legal border crossings disrupts our labor supply." },
      { group: "young_voters",    delta_yes: -6,  delta_no: +5,  flavor_yes: "Billions on physical barriers doesn't address why people migrate.", flavor_no: "Invest in root causes, not 20th-century infrastructure." },
      { group: "business_owners", delta_yes: -2,  delta_no: +3,  flavor_yes: "Labor shortages will worsen if migration is further restricted.", flavor_no: "Some businesses depend on cross-border trade and workers." },
      { group: "veterans",        delta_yes: +9,  delta_no: -6,  flavor_yes: "National sovereignty begins with controlled borders.", flavor_no: "Veterans should be deployed to real threats, not border theater." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Illegal crossings in monitored sectors fell 18% following infrastructure deployment.", positive: true },
      { rounds_delayed: 3, text: "Agricultural labor shortages in your district worsen as cross-border movement is disrupted.", positive: false },
    ],
    advisor_responses: {
      maya: "The evidence on physical barriers is clear: people find other routes. Meanwhile, immigration courts have a 3-million-case backlog. Every dollar on a wall is a dollar not spent on the legal immigration system that actually processes people.",
      rex: "Every sovereign nation controls its borders. This is not a radical position — it is the baseline expectation of any functioning government. The alternative to enforcement is an open border, which no serious policymaker advocates.",
      patel: "DHS data shows a 20-35% reduction in crossings in sectors with physical barriers, but displacement to unmonitored routes is documented. Cost per crossing deterred ranges widely. Legal immigration case backlogs are not addressed by physical infrastructure.",
    },
  },

  {
    id: "bill_028",
    title: "DACA Pathway to Permanent Residency Act",
    summary: "Provides permanent legal status and a 10-year citizenship pathway for DACA recipients — the approximately 600,000 'Dreamers' brought to the U.S. as children. Opponents argue it rewards illegal entry; supporters say penalizing people for their parents' actions is unjust.",
    category: "immigration",
    real_bill_reference: "Dream and Promise Act (117th Congress)",
    constituent_impacts: [
      { group: "young_voters",    delta_yes: +14, delta_no: -10, flavor_yes: "These are Americans in every sense except paperwork.", flavor_no: "This rewards illegal immigration regardless of the reason." },
      { group: "working_families",delta_yes: +6,  delta_no: -5,  flavor_yes: "Dreamers are our teachers, nurses, and neighbors.", flavor_no: "People who followed the rules to come here legally deserve priority." },
      { group: "seniors",         delta_yes: +4,  delta_no: -5,  flavor_yes: "Children shouldn't be punished for their parents' choices.", flavor_no: "Immigration laws mean nothing if we don't enforce them." },
      { group: "farmers",         delta_yes: +5,  delta_no: -4,  flavor_yes: "Many Dreamers work in agriculture — legal status helps everyone.", flavor_no: "We need comprehensive immigration reform, not partial fixes." },
      { group: "business_owners", delta_yes: +7,  delta_no: -4,  flavor_yes: "DACA recipients are highly educated, productive workers.", flavor_no: "Legal uncertainty for DACA workers disrupts workforce planning." },
      { group: "veterans",        delta_yes: +3,  delta_no: -5,  flavor_yes: "Some Dreamers served in the military — they deserve citizenship.", flavor_no: "Rule of law has to mean something — no amnesty." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Three DACA-recipient teachers in your district gained legal certainty and extended their contracts.", positive: true },
      { rounds_delayed: 3, text: "Immigration hard-liners in your party publicly oppose your re-election bid over this vote.", positive: false },
    ],
    advisor_responses: {
      maya: "Six hundred thousand people have lived their entire conscious lives as Americans. They pay taxes, serve in the military, teach our children. Deporting them to countries they've never known is collective punishment, not rule of law.",
      rex: "DACA was executive overreach from the beginning. Congress, not presidents, makes immigration law. Offering amnesty to 600,000 people rewards illegal immigration and encourages more families to send children on dangerous journeys for the same promise.",
      patel: "DACA recipients' average age of arrival was 6. They are now 25-35 years old on average, 95% employed, with average U.S. residency of 22 years. Economic impact studies show their removal would cost $110B in GDP over a decade.",
    },
  },

  {
    id: "bill_029",
    title: "H-2A Agricultural Visa Expansion Act",
    summary: "Expands the H-2A temporary agricultural worker visa program by 200%, streamlines employer application processes, and allows workers to change employers without losing status. Farm groups strongly support it; immigration advocates say it leaves workers vulnerable to employer abuse.",
    category: "immigration",
    real_bill_reference: "Farm Workforce Modernization Act",
    constituent_impacts: [
      { group: "farmers",         delta_yes: +16, delta_no: -12, flavor_yes: "We can't harvest crops without these workers — it's that simple.", flavor_no: "The current system's paperwork is impossible — expand AND fix it." },
      { group: "business_owners", delta_yes: +6,  delta_no: -4,  flavor_yes: "Labor access certainty lets me plan my business.", flavor_no: "Other industries need visa expansion too — why just ag?" },
      { group: "working_families",delta_yes: -4,  delta_no: +4,  flavor_yes: "Guest worker programs suppress wages for domestic farm labor.", flavor_no: "American farm workers deserve job protection." },
      { group: "veterans",        delta_yes: -2,  delta_no: +3,  flavor_yes: "Veterans in agriculture compete with guest workers for jobs.", flavor_no: "Agricultural jobs should go to Americans who need work." },
      { group: "young_voters",    delta_yes: +2,  delta_no: -3,  flavor_yes: "We need more pathways, not fewer. Agriculture is a start.", flavor_no: "Guest worker programs create a permanent underclass with no rights." },
      { group: "seniors",         delta_yes: +3,  delta_no: -2,  flavor_yes: "Keeping food prices stable benefits everyone.", flavor_no: "Immigration policy should prioritize permanent residents." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "District farms report a 30% reduction in crop loss due to reliable harvest labor.", positive: true },
      { rounds_delayed: 3, text: "Labor advocates file complaints of wage suppression in farm counties following program expansion.", positive: false },
    ],
    advisor_responses: {
      maya: "American agriculture runs on H-2A labor. The question isn't whether these workers are needed — they are — it's whether they have rights. Portable status means workers can report abuse without fearing deportation.",
      rex: "American farms cannot function without seasonal labor, and domestic workers don't take these jobs at any wage. H-2A is the honest acknowledgment that agriculture needs a managed guest worker pipeline — expanding it is pro-farm common sense.",
      patel: "USDA data shows H-2A usage tripled 2013–2022 to 370,000 workers annually as domestic farm labor declined. Agricultural wages have grown slower than non-farm wages in the same period, a pattern consistent with wage-suppression concerns.",
    },
  },

  {
    id: "bill_030",
    title: "Immigration Court Funding and Backlog Reduction Act",
    summary: "Hires 500 new immigration judges, 2,000 court staff, and funds technology upgrades to reduce the 3-million-case immigration court backlog. Current median wait for an immigration hearing is 4.5 years. Both parties acknowledge the backlog as a crisis; they disagree on whether to pair it with enforcement measures.",
    category: "immigration",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +8,  delta_no: -4,  flavor_yes: "People deserve to have their cases heard quickly.", flavor_no: "Why isn't this paired with enforcement to reduce new filings?" },
      { group: "young_voters",    delta_yes: +10, delta_no: -5,  flavor_yes: "A 4-year wait for a hearing isn't justice.", flavor_no: "This doesn't address what's broken about immigration policy." },
      { group: "business_owners", delta_yes: +6,  delta_no: -3,  flavor_yes: "Legal certainty for workers who are in process helps businesses.", flavor_no: "Court funding doesn't address the root policy failure." },
      { group: "veterans",        delta_yes: +4,  delta_no: -4,  flavor_yes: "Rule of law requires functioning courts, not just enforcement.", flavor_no: "More judges won't fix a broken system — it needs policy reform." },
      { group: "seniors",         delta_yes: +3,  delta_no: -3,  flavor_yes: "Courts should function regardless of the policy question.", flavor_no: "Funding courts enables more people to stay — I'm not sure that's right." },
      { group: "farmers",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Workers in legal limbo can't commit to seasonal farm contracts.", flavor_no: "Fix the court AND the system driving these filings." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Average immigration case wait time in your district dropped from 4.5 years to 2.8 years.", positive: true },
      { rounds_delayed: 3, text: "Faster case resolution led to 1,400 deportation orders — and 900 legal residency grants.", positive: false },
    ],
    advisor_responses: {
      maya: "A 4.5-year wait for a hearing isn't a legal system — it's limbo. People who have legitimate asylum claims are waiting half a decade. Funding courts is the least we can do to restore any semblance of due process.",
      rex: "More immigration judges process more immigration cases — which means more people admitted. If the goal is to reduce illegal immigration, building court capacity without enforcement is just adding highway lanes to a traffic jam.",
      patel: "DOJ data shows the immigration court backlog grew from 350,000 in 2015 to 3.4 million in 2024. At current staffing and filing rates, it is mathematically impossible to reduce. More judges are a necessary condition, though not sufficient alone.",
    },
  },

  {
    id: "bill_031",
    title: "Skilled Worker Visa Expansion Act",
    summary: "Increases the annual H-1B skilled worker visa cap from 85,000 to 200,000 and creates a new pathway for international STEM graduates of U.S. universities to stay and work. Tech companies strongly support it; domestic tech workers and immigration restrictionists are opposed.",
    category: "immigration",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "business_owners", delta_yes: +12, delta_no: -8,  flavor_yes: "We can't find enough qualified engineers in the local market.", flavor_no: "Finally — the talent pipeline we've needed for years." },
      { group: "young_voters",    delta_yes: +4,  delta_no: -6,  flavor_yes: "International graduates from our universities should be able to stay.", flavor_no: "Tech companies use H-1B to pay below-market rates — it hurts U.S. workers." },
      { group: "working_families",delta_yes: -5,  delta_no: +4,  flavor_yes: "Importing workers suppresses wages for American job seekers.", flavor_no: "My kid with a CS degree is competing against someone on a visa." },
      { group: "seniors",         delta_yes: +2,  delta_no: -2,  flavor_yes: "Innovation drives the economy everyone depends on.", flavor_no: "Americans should be trained for these jobs first." },
      { group: "veterans",        delta_yes: -3,  delta_no: +4,  flavor_yes: "Veterans with tech training can't compete if visa floods the market.", flavor_no: "Hire American veterans — don't import replacements." },
      { group: "farmers",         delta_yes: +1,  delta_no: -1,  flavor_yes: "Agtech needs STEM talent too.", flavor_no: "Doesn't affect agriculture — irrelevant to farming." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Tech sector in your district reports faster hiring timelines and project completion.", positive: true },
      { rounds_delayed: 3, text: "Investigation finds three companies used H-1B workers to replace laid-off domestic employees.", positive: false },
    ],
    advisor_responses: {
      maya: "The U.S. trains the world's best engineers, then deports them at graduation. That's not a jobs policy — it's a gift to other countries. Keeping international STEM graduates is the most straightforward brain-gain policy available.",
      rex: "American workers first. Companies claim there's a talent shortage, but job boards show thousands of unemployed American engineers. H-1B has been systematically abused to undercut domestic wages. Expanding it rewards that abuse.",
      patel: "National Foundation for American Policy research shows H-1B holders founded 40% of Fortune 500 companies. Wage suppression concerns are documented but concentrated in specific firms — reforms targeting the abuse while expanding the cap are possible.",
    },
  },

  {
    id: "bill_032",
    title: "Refugee Resettlement Community Investment Act",
    summary: "Increases annual refugee admissions cap from 125,000 to 200,000 and creates $2B in grants for community organizations helping refugees integrate. Includes economic opportunity centers, language classes, and job placement. Critics worry about rapid integration strain on local services.",
    category: "immigration",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "working_families",delta_yes: +3,  delta_no: -4,  flavor_yes: "Refugee families become part of our communities — we help.", flavor_no: "High rates of resettlement strain schools and housing." },
      { group: "young_voters",    delta_yes: +12, delta_no: -7,  flavor_yes: "America was built by refugees — this is who we are.", flavor_no: "200,000 is still too few given global displacement crises." },
      { group: "seniors",         delta_yes: +3,  delta_no: -5,  flavor_yes: "Compassion is a value, not a political position.", flavor_no: "We have homeless veterans and seniors to care for first." },
      { group: "business_owners", delta_yes: +5,  delta_no: -3,  flavor_yes: "Refugees often fill essential jobs in manufacturing and food service.", flavor_no: "Community services can't absorb this volume without strain." },
      { group: "farmers",         delta_yes: +4,  delta_no: -4,  flavor_yes: "Refugees often settle in rural areas and work in agriculture.", flavor_no: "Small rural towns can't absorb large resettlement programs." },
      { group: "veterans",        delta_yes: +3,  delta_no: -6,  flavor_yes: "Our military helped create some of these refugee crises — we owe them.", flavor_no: "We need to take care of our own veterans before we take on more." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Sixty refugee families resettled in your district, taking jobs in healthcare and manufacturing.", positive: true },
      { rounds_delayed: 3, text: "Local school district reports increased ESL costs and a shortage of qualified language instructors.", positive: false },
    ],
    advisor_responses: {
      maya: "Refugees are the most thoroughly vetted immigrants — an 18-24 month security screening process. They also show the highest rates of employment and self-sufficiency within 5 years of arrival. This is both moral and economically sound.",
      rex: "Compassion is a virtue, but governments are not charities. Rapid resettlement at scale strains schools, housing markets, and social services in receiving communities — costs that fall disproportionately on working-class neighborhoods.",
      patel: "World Bank research shows refugees contribute a net positive to host economies within 5-8 years. Initial integration costs are real: an estimated $15,000 per refugee in year one, recouped through taxes and productivity within 7 years.",
    },
  },

  {
    id: "bill_033",
    title: "E-Verify Federal Employment Mandate Act",
    summary: "Requires all U.S. employers — not just federal contractors — to use the E-Verify electronic system to confirm employees' work authorization. Currently used by 20% of employers voluntarily. Critics say it's error-prone and burdens small businesses; supporters call it basic employment law enforcement.",
    category: "immigration",
    real_bill_reference: "Legal Workforce Act proposals",
    constituent_impacts: [
      { group: "working_families",delta_yes: +4,  delta_no: -3,  flavor_yes: "Legal workers deserve protection from unfair wage competition.", flavor_no: "E-Verify errors lock out legitimate workers — it's not reliable." },
      { group: "veterans",        delta_yes: +7,  delta_no: -4,  flavor_yes: "Employment law should apply to all workers and all employers.", flavor_no: "Error rates in the system create false negatives for legitimate workers." },
      { group: "farmers",         delta_yes: -10, delta_no: +9,  flavor_yes: "Half my seasonal workforce wouldn't clear E-Verify.", flavor_no: "Mandatory E-Verify would destroy our labor supply overnight." },
      { group: "business_owners", delta_yes: -7,  delta_no: +6,  flavor_yes: "This adds compliance costs and liability for small businesses.", flavor_no: "Government paper systems slowing my hiring is the last thing I need." },
      { group: "young_voters",    delta_yes: -3,  delta_no: +3,  flavor_yes: "E-Verify is a tool of labor control, not justice.", flavor_no: "Database errors disproportionately flag immigrants with unusual names." },
      { group: "seniors",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Everyone working in America should be authorized to do so.", flavor_no: "Small businesses shouldn't be burdened with federal immigration enforcement." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Informal labor market employers in your district report fewer unauthorized hiring incidents.", positive: true },
      { rounds_delayed: 3, text: "Forty-three legitimate agricultural workers in your district were locked out due to database errors.", positive: false },
    ],
    advisor_responses: {
      maya: "E-Verify has a 0.3% error rate — that's 600,000 workers wrongly flagged annually. The burden of correcting those errors falls on workers, not employers. Mandating an unreliable system at scale is enforcement theater that harms legal workers.",
      rex: "You can't claim to support legal immigration if you oppose verifying that workers are actually authorized. E-Verify is the basic infrastructure of immigration enforcement. Every employer should use it — voluntary adoption at 20% is a loophole, not a policy.",
      patel: "Current E-Verify error rate is 0.28%, which at scale means 450,000+ incorrectly flagged workers per year. USCIS data shows 54% of unauthorized workers do pass E-Verify due to identity fraud. Effectiveness and accuracy are both genuine concerns.",
    },
  },

  // ─── DEFENSE (7) ───────────────────────────────────────────────────────────

  {
    id: "bill_034",
    title: "National Defense Authorization Increase Act",
    summary: "Increases the defense budget by $80B, totaling $880B — a 10% increase. Funding targets naval expansion, hypersonic missile development, and Pacific Command readiness. Critics question whether more spending solves readiness issues driven by poor management, not resource shortage.",
    category: "defense",
    real_bill_reference: "NDAA annual authorization",
    constituent_impacts: [
      { group: "veterans",        delta_yes: +10, delta_no: -7,  flavor_yes: "Readiness gaps are real and dangerous — fund them.", flavor_no: "More spending without reform won't fix the Pentagon's problems." },
      { group: "working_families",delta_yes: +3,  delta_no: -5,  flavor_yes: "Defense manufacturing creates good jobs in our region.", flavor_no: "$80B on weapons while our schools crumble." },
      { group: "business_owners", delta_yes: +6,  delta_no: -3,  flavor_yes: "Defense contracts are major economic drivers.", flavor_no: "The Pentagon fails audits every year — give them less, not more." },
      { group: "young_voters",    delta_yes: -8,  delta_no: +6,  flavor_yes: "This money belongs in climate, not weapons.", flavor_no: "Military spending is already more than the next 10 countries combined." },
      { group: "seniors",         delta_yes: +4,  delta_no: -4,  flavor_yes: "Strong defense is the foundation of national security.", flavor_no: "Eighty billion more while Medicare needs funding." },
      { group: "farmers",         delta_yes: +3,  delta_no: -3,  flavor_yes: "Stability at home and abroad benefits agriculture.", flavor_no: "Defense spending doesn't help family farms." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "A new defense contract brought 600 manufacturing jobs to your district.", positive: true },
      { rounds_delayed: 3, text: "Budget negotiators propose offsetting the increase with cuts to domestic programs.", positive: false },
    ],
    advisor_responses: {
      maya: "The United States already spends more on defense than the next ten nations combined. Pentagon auditors have failed to complete a full audit for the sixth consecutive year. Adding $80B to a system that can't account for what it already has is not security — it's waste.",
      rex: "China is building the world's largest navy. Russia is re-arming after Ukraine. The geopolitical window to project credible deterrence is closing. Cutting defense to fund domestic programs signals weakness at exactly the wrong moment.",
      patel: "U.S. defense spending is $860B vs. China at $225B and Russia at $65B. GAO has identified $150B+ in documented Pentagon waste annually. The evidence supports the position that management reform would yield more readiness gains than raw spending increases.",
    },
  },

  {
    id: "bill_035",
    title: "Veteran Housing Voucher and Homeless Prevention Act",
    summary: "Expands HUD-VASH housing vouchers for homeless veterans and creates $3B in transitional housing grants. Currently 33,000 veterans are homeless on any given night. Pairs housing with wraparound services including mental health and employment support.",
    category: "defense",
    real_bill_reference: "HUD-VASH program expansion",
    constituent_impacts: [
      { group: "veterans",        delta_yes: +18, delta_no: -14, flavor_yes: "No veteran who served should sleep on the street — ever.", flavor_no: "Vouchers without accountability don't solve the root problem." },
      { group: "working_families",delta_yes: +7,  delta_no: -4,  flavor_yes: "Veterans are part of our community — we owe them this.", flavor_no: "Housing assistance should cover everyone, not just veterans." },
      { group: "seniors",         delta_yes: +9,  delta_no: -4,  flavor_yes: "Veteran homelessness is a national disgrace.", flavor_no: "Seniors are also homeless in large numbers — why the focus on veterans?" },
      { group: "young_voters",    delta_yes: +8,  delta_no: -5,  flavor_yes: "Taking care of veterans is a bedrock obligation.", flavor_no: "We need universal housing assistance, not siloed programs." },
      { group: "business_owners", delta_yes: +4,  delta_no: -2,  flavor_yes: "Stable housing improves veteran employment outcomes.", flavor_no: "Veterans are a priority I support — good use of funds." },
      { group: "farmers",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Many rural veterans struggle to find stable housing.", flavor_no: "Rural veteran housing infrastructure is still lacking after this." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Veteran homelessness in your district dropped 40% following voucher expansion.", positive: true },
      { rounds_delayed: 3, text: "Program shows strong results but waitlists form — demand exceeds voucher supply by 30%.", positive: false },
    ],
    advisor_responses: {
      maya: "Forty thousand veterans sleeping outside is not an abstraction — these are people who answered a call and came home to nothing. This program pairs housing with mental health and jobs. That's the only intervention that actually breaks the cycle.",
      rex: "Veterans deserve priority in housing support — full stop. The HUD-VASH model has the best evidence base of any homeless intervention program. This is targeted, results-driven, and morally unambiguous.",
      patel: "HUD-VASH has reduced veteran homelessness 55% since 2010 — one of the most successful federal social programs by any measure. Every additional $1B in vouchers historically houses 10,000-12,000 veterans.",
    },
  },

  {
    id: "bill_036",
    title: "Military Base Realignment and Closure Commission Act",
    summary: "Establishes a new Base Realignment and Closure (BRAC) round to evaluate 80 domestic military installations for consolidation or closure. DoD says excess base capacity costs $2B annually. Affected districts face devastating local economic impacts from base closures.",
    category: "defense",
    real_bill_reference: "BRAC process (last round 2005)",
    constituent_impacts: [
      { group: "veterans",        delta_yes: -4,  delta_no: +5,  flavor_yes: "Closing bases means fewer jobs for veterans in the service sector.", flavor_no: "Don't eliminate the infrastructure that supports active and retired military." },
      { group: "working_families",delta_yes: -8,  delta_no: +7,  flavor_yes: "A base closure could destroy our town's economy overnight.", flavor_no: "Base towns are entirely dependent — don't risk it." },
      { group: "business_owners", delta_yes: -6,  delta_no: +5,  flavor_yes: "If our base closes, half my customers disappear.", flavor_no: "Local economies built around bases are devastated by closures." },
      { group: "seniors",         delta_yes: +3,  delta_no: -3,  flavor_yes: "If it saves money and is done fairly, I support it.", flavor_no: "BRAC decisions are political, not strategic." },
      { group: "young_voters",    delta_yes: +5,  delta_no: -3,  flavor_yes: "Military spending efficiency matters — consolidate wisely.", flavor_no: "Who decides which communities get devastated?" },
      { group: "farmers",         delta_yes: +2,  delta_no: -3,  flavor_yes: "Doesn't affect farming directly.", flavor_no: "Rural bases are economic anchors — closing them hurts rural America." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "DoD announces $1.8B in annual savings from consolidated operations.", positive: true },
      { rounds_delayed: 3, text: "Two bases in your state are flagged for potential closure — local officials are alarmed.", positive: false },
    ],
    advisor_responses: {
      maya: "Two billion dollars a year in waste is real money that could fund veterans' healthcare. But BRAC has historically concentrated pain on already vulnerable rural and minority communities. Process reform matters as much as the decision to proceed.",
      rex: "The Pentagon has 80 excess installations that cost $2B a year to maintain. Every dollar wasted on unused runways is a dollar not available for readiness, retention, or modernization. Fiscal conservatives should be the loudest voices for BRAC.",
      patel: "Post-BRAC economic analyses show that while base closure communities experience significant GDP loss initially, 70% recover to pre-closure employment levels within 10-15 years. The transition support funding matters enormously for recovery timelines.",
    },
  },

  {
    id: "bill_037",
    title: "Cybersecurity Critical Infrastructure Protection Act",
    summary: "Invests $6B in protecting the electrical grid, water systems, and financial networks from cyberattacks, including mandatory security standards for private operators of critical infrastructure. Tech industry broadly supports voluntary standards; some companies resist mandatory requirements.",
    category: "defense",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "veterans",        delta_yes: +9,  delta_no: -5,  flavor_yes: "Cyberwarfare is the next battlefield — we need to invest now.", flavor_no: "Mandatory standards are a government overreach into private systems." },
      { group: "business_owners", delta_yes: -4,  delta_no: +4,  flavor_yes: "Compliance costs for small utilities are enormous.", flavor_no: "Federal cybersecurity mandates will add $50K to my IT overhead." },
      { group: "young_voters",    delta_yes: +10, delta_no: -6,  flavor_yes: "A grid hack could kill thousands — this is modern national security.", flavor_no: "Tech companies lobbied to keep standards voluntary — that's wrong." },
      { group: "working_families",delta_yes: +6,  delta_no: -3,  flavor_yes: "A water system hack in our community is terrifying.", flavor_no: "Cybersecurity spending should protect consumers, not companies." },
      { group: "seniors",         delta_yes: +5,  delta_no: -3,  flavor_yes: "Protecting the grid that runs hospitals is basic safety.", flavor_no: "Not convinced this money will actually protect anything." },
      { group: "farmers",         delta_yes: +4,  delta_no: -3,  flavor_yes: "Smart farm systems are vulnerable to cyberattacks too.", flavor_no: "More federal regulations on utilities raise our operating costs." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Two cyberattacks on district water infrastructure were detected and blocked by new monitoring systems.", positive: true },
      { rounds_delayed: 3, text: "Small utilities report compliance costs strain their budgets, leading to rate increase requests.", positive: false },
    ],
    advisor_responses: {
      maya: "The 2021 Colonial Pipeline hack shut down fuel on the East Coast. A foreign adversary compromising a city's water supply is not a hypothetical. Critical infrastructure security is the unsexy national security investment that prevents the next catastrophe.",
      rex: "Government mandates on private infrastructure owners are a massive compliance burden on utilities that already operate on thin margins. Voluntary frameworks with strong information-sharing between government and industry achieve security goals without federal micromanagement.",
      patel: "CISA has documented over 500 significant cyberattacks on U.S. critical infrastructure in 2023. Mandatory standards have historically improved security outcomes — NERC CIP standards for the grid reduced incidents 34% from 2017–2021.",
    },
  },

  {
    id: "bill_038",
    title: "VA Benefits Cost of Living Adjustment Act",
    summary: "Applies the same Cost of Living Adjustment (COLA) formula used for Social Security to all VA disability and pension benefits — increasing them by an average 4.1% annually. Currently VA benefits receive a lower COLA than Social Security. Estimated cost: $12B over 10 years.",
    category: "defense",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "veterans",        delta_yes: +16, delta_no: -12, flavor_yes: "Our benefits haven't kept up with inflation — this fixes that.", flavor_no: "The VA should be reformed before we increase benefit rates." },
      { group: "working_families",delta_yes: +5,  delta_no: -3,  flavor_yes: "Veterans in our community deserve full inflation protection.", flavor_no: "This should cover all benefits, not just VA." },
      { group: "seniors",         delta_yes: +6,  delta_no: -3,  flavor_yes: "Veterans deserve the same COLA protection as Social Security.", flavor_no: "Social Security COLA isn't keeping up either — fix both or neither." },
      { group: "young_voters",    delta_yes: +5,  delta_no: -3,  flavor_yes: "Veterans are the one group everyone should agree to fund properly.", flavor_no: "VA reform matters more than COLA adjustments." },
      { group: "business_owners", delta_yes: +2,  delta_no: -2,  flavor_yes: "Supporting veterans is a business community value.", flavor_no: "Small cost but real money — where does it come from?" },
      { group: "farmers",         delta_yes: +4,  delta_no: -2,  flavor_yes: "Many farm families include veterans — this matters.", flavor_no: "COLA adjustments don't address the real VA service failures." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Average VA benefit recipient in your district gained $1,800 annually in inflation-adjusted income.", positive: true },
      { rounds_delayed: 3, text: "Budget offset proposal would reduce VA discretionary services to partially fund the COLA cost.", positive: false },
    ],
    advisor_responses: {
      maya: "Veterans with service-connected disabilities live on fixed benefit incomes. When the real value of those benefits erodes every year because the COLA formula is weaker than Social Security, that's a policy choice to slowly cut veteran support.",
      rex: "This is one of the least controversial bills possible — equal treatment for veteran benefits under the same inflation formula as Social Security. Support our troops with the same commitment we've made to seniors.",
      patel: "VA disability benefits have lost 8.3% of purchasing power relative to Social Security over the past decade due to COLA formula differences. The $12B cost over ten years is modest relative to the $280B annual VA budget.",
    },
  },

  {
    id: "bill_039",
    title: "Military Contractor Accountability and Oversight Act",
    summary: "Requires performance audits for defense contractors with federal contracts over $100M, creates a public database of cost overruns, and imposes penalty clawbacks when projects exceed budget by 15%+. Defense industry strongly opposes it; the Pentagon's watchdog broadly supports it.",
    category: "defense",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "veterans",        delta_yes: +8,  delta_no: -5,  flavor_yes: "Every dollar wasted on contractor overruns is a dollar not in a vet's paycheck.", flavor_no: "Oversight is important, but this might slow critical procurement." },
      { group: "business_owners", delta_yes: -8,  delta_no: +7,  flavor_yes: "Audits and penalties mean I can't take defense contracts anymore.", flavor_no: "These rules will exclude small businesses from the defense sector." },
      { group: "young_voters",    delta_yes: +12, delta_no: -6,  flavor_yes: "The F-35 is $400B over budget — accountability is basic good government.", flavor_no: "Defense procurement reform is overdue — but is this the right approach?" },
      { group: "working_families",delta_yes: +7,  delta_no: -4,  flavor_yes: "Stopping contractor waste means the money actually goes to defense.", flavor_no: "Audit rules might slow contracts and cost our district's jobs." },
      { group: "seniors",         delta_yes: +6,  delta_no: -3,  flavor_yes: "Fiscal responsibility applies to defense too.", flavor_no: "Pentagon audits have never produced real results anyway." },
      { group: "farmers",         delta_yes: +3,  delta_no: -2,  flavor_yes: "Doesn't affect farming, but waste in government is always bad.", flavor_no: "Regulation rarely achieves what it promises." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Three major contracts in your district were audited; one contractor repaid $48M in overcharges.", positive: true },
      { rounds_delayed: 3, text: "Two defense companies relocated contract work out of your district citing compliance burden.", positive: false },
    ],
    advisor_responses: {
      maya: "The F-35 program is $400B over budget. The Navy's Ford-class carrier is $2.9B over budget. These are not anomalies — they are the default state of Pentagon contracting. Accountability and clawbacks are the minimum response to decades of documented abuse.",
      rex: "Defense contracts require flexibility — cost-plus contracts exist because national security work is unpredictable. Rigid penalty rules will drive capable defense companies away and leave the Pentagon with fewer, riskier options. Good policy, poor mechanism.",
      patel: "GAO has documented $95B in identified defense waste in 2023 alone. Penalty clawback mechanisms in commercial contracting reduce cost overruns 28% per procurement research. The defense-unique argument against accountability has limited empirical support.",
    },
  },

  {
    id: "bill_040",
    title: "National Guard Equipment Modernization Act",
    summary: "Replaces aging National Guard equipment — much of it Vietnam and Gulf War era — with modern vehicles, communications, and personal protective gear at a cost of $18B over 7 years. Guard units have been used in 5 domestic disasters in the past 2 years while operating outdated equipment.",
    category: "defense",
    real_bill_reference: null,
    constituent_impacts: [
      { group: "veterans",        delta_yes: +14, delta_no: -8,  flavor_yes: "Guard members deserve equipment that keeps them alive.", flavor_no: "The Guard has been used domestically — that's the priority to fix." },
      { group: "working_families",delta_yes: +8,  delta_no: -4,  flavor_yes: "Guard members are our neighbors — keep them safe.", flavor_no: "$18B could fund schools and hospitals that actually help us." },
      { group: "farmers",         delta_yes: +7,  delta_no: -4,  flavor_yes: "Rural Guard units respond to floods and fires — they need this.", flavor_no: "There are better uses of rural federal spending." },
      { group: "seniors",         delta_yes: +6,  delta_no: -3,  flavor_yes: "Guard units are critical for disaster response.", flavor_no: "Modern equipment procurement always ends up over-budget." },
      { group: "young_voters",    delta_yes: +3,  delta_no: -4,  flavor_yes: "Guard members in my family deserve modern gear.", flavor_no: "Modernization spending doesn't address overuse of the Guard domestically." },
      { group: "business_owners", delta_yes: +5,  delta_no: -3,  flavor_yes: "Guard readiness supports local emergency response our businesses depend on.", flavor_no: "Defense procurement overruns are predictable — skeptical of this budget." },
    ],
    policy_effects: [
      { rounds_delayed: 2, text: "Your district's Guard unit deployed with modern communications gear during a regional flooding event.", positive: true },
      { rounds_delayed: 3, text: "Equipment delivery delays push final modernization timeline back 18 months.", positive: false },
    ],
    advisor_responses: {
      maya: "National Guard members are called up for hurricanes, wildfires, and floods — our most vulnerable communities depend on them. Sending them into disaster zones with Vietnam-era equipment is a moral failure we can fix.",
      rex: "This is exactly the kind of defense spending conservatives should champion: it directly equips the citizen-soldiers in every congressional district, and it addresses documented readiness gaps without creating new bureaucracies.",
      patel: "GAO's 2022 Guard readiness report found 38% of Guard equipment rated 'not mission capable.' Domestic disaster deployments have tripled since 2010. The modernization need is documented; procurement timeline and contractor performance are the execution risks.",
    },
  },

];

export default bills;
