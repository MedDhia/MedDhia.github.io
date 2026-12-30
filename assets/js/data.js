/* =========================================================
   EDIT THIS FILE to update the site's content.
   ========================================================= */
window.SITE = {
  name: "Mohamed Dhia Hammami",
  short: "MDH",
  photo: "assets/img/profile.jpg",
  role: "PhD Candidate (ABD) in Political Science",
  affiliation: "Maxwell School of Citizenship & Public Affairs, Syracuse University",
  location: "Syracuse, NY",
  email: "mhammami@syr.edu",
  emailShown: "mhammami[at]syr[dot]edu",
  address: ["Department of Political Science", "Syracuse University", "100 Eggers Hall", "Syracuse, NY 13244"],
  jmp: "papers/power-diversification-and-elite-survival.html",
  links: {
    "GitHub": "https://github.com/MedDhia/",
    "LinkedIn": "https://www.linkedin.com/in/meddhiahammami/"
  }
};

/* Research themes on the home page. art: "network" | "contours" | "series"; image: optional photo path */
window.THEMES = [
  { title: "Inequality", href: "papers.html", art: "series",
    short: "How citizens judge who gets what, and how inequality shapes trust, partisanship and access to information." },
  { title: "Elites", href: "dissertation.html", art: "network",
    short: "How elites build networks of power and survive political change, studied with original network data." },
  { title: "Revolution", href: "papers.html", art: "contours",
    short: "What happens after revolutions: how the upper class votes, how propagandists adapt and how violence shapes transitions." }
];

/* Publications, newest first. */
window.PUBLICATIONS = [
  {
    authors: "Hammami, Mohamed Dhia",
    year: "2025",
    title: "A Network-Based Approach to Elite Interview Sampling",
    venue: "Qualitative & Multi-Method Research",
    details: "23 (2): 57–60",
    url: "https://doi.org/10.5281/zenodo.17672113",
    note: "Short version of {Sampling Elites: A Network-Based Approach to Reduce Sampling Bias in Elite Research}, from the 2025 Emerging Methodologists Workshop symposium.",
    noteLink: "papers/sample-elites.html"   /* the text in {braces} links here */
  }
];

/* Working papers, in display order.
   page: the address of the paper's own page (papers/<page>.html), which Google Scholar reads.
   Optional: presented; note and published: { label, url } (shown only on the paper's own page). */
window.PAPERS = [
  {
    title: "A Democracy Entre-Nous: Upper-Class Vote After Revolution",
    page: "democracy-entre-nous",
    presented: "AI Lab, SGH Warsaw School of Economics (2026)",
    abstract: "Revolutions remove rulers more often than the elites who prospered under them, and rising political actors then disagree on what to do with such elites. What, then, are the partisan preferences of old regime elites after a democratic revolution? I argue that the upper class, which keeps its wealth, income and political identity, loses the privilege of policy voting and casts what I call a “defense vote.” It prefers insiders of the old elites and parties that accommodated the old regime. It rejects parties of social outsiders, whatever their ideology, and revisionists who question the national identity built under autocracy. Looking at the case of Tunisia from 2011 to 2024, I locate the upper class by the density of private swimming pools on high-resolution satellite imagery across about 2,000 of the smallest administrative units. Comparing neighborhoods within governorates, parties within neighborhoods, and the same parties before and after they governed with Islamists, I find that upper-class neighborhoods voted for insiders and against outsiders and revisionists (Islamists, Marxists and Arab nationalists) in each election. Class affinity mattered only when an upper-class party could win, and the left-right spectrum predicted nothing beyond the insider divide. After democratic revolutions, the wealthy defend themselves at the ballot box."
  },
  {
    title: "Blaming Parties for Inequality",
    page: "blaming-parties-for-inequality",
    abstract: "Some party systems collapse without any party gaining from the fall of another. I argue that what citizens judge governments by decides whether support moves between parties or leaves them. Every party promises to reduce inequality, so none of them owns the issue, and no government delivers within a single term. Citizens who see no progress blame whichever party is in power, and alternation changes nothing. I test the argument on Tunisia between 2011 and 2021, with 6,390 plenary speeches and four Afrobarometer rounds fielded under four governments, two Islamist-led and two secular-led, estimating the penalty by ordinary least squares with fixed effects for region and round (N = 4,146). Deputies of every family tied their confidence votes to the promise of 2011. Citizens dissatisfied with the handling of income gaps trust the ruling party 0.70 points less on a four-point scale, two fifths of what satisfied citizens give, and the penalty is the same whichever camp led the coalition and among Islamist and secular voters alike. The regimes and institutions studied in trust research cannot be voted out. A governing party can, and a demand no party owns leaves voters no way to punish failure from inside the system."
  },
  {
    title: "Propagandists After Revolution",
    page: "propagandists-after-revolution",
    abstract: "What happens to the producers of authoritarian propaganda when a regime falls and no lustration law is passed? To the best of my knowledge, this is the first article to study empirically the fate of propagandists after a revolution and a purge carried out without the state. I argue that journalists are ideational elites with little to bargain with. They command neither violence nor wealth, their credibility falls with the regime, and they lack powerful allies. Their fate depends on the distribution of power at the moment of sanction. With population data on 1,671 Tunisian journalists from the national press catalogue, I estimate difference-in-differences, matching and survival models against earlier cohorts. After the 2011 revolution, the exit of the ruling party’s journalists rose by 33 percentage points, whatever they had written, and by 28 to 40 points against matched journalists. Few ever returned. Outside the party press, only the most conspicuous regime writers left. A black book of collaborators released by the presidency in 2013 named people who were mostly gone and left the others untouched, at a cost to the presidency. Transitions without lustration still purge, by position and not by conduct, in the months after the rupture."
  },
  {
    title: "Assassination in Transition",
    page: "assassination-during-transition",
    presented: "Political Science Brown Bag, Syracuse University (2022); Violence, Instability and Peace (VIP) Workshop (2023); MPSA (2024); Just Research (2024); MESA (2024); Virtual APSA (2025); PSRW, Syracuse University",
    abstract: "How do political assassinations affect institutional trust in young democracies? Do citizens rally around state institutions or follow elite accountability cues? I argue that where few citizens identify with parties, the fear that elites express across party lines outweighs the blame they assign and raises trust in protective institutions. I test it with the assassination of the Tunisian opposition leader Chokri Belaid on February 6, 2013, which fell between two national surveys (N = 2,399) while opposition elites unanimously blamed the ruling Islamist party. Comparing respondents interviewed before and after the killing, I find that trust in the cabinet, parliament, and police, all controlled by the accused party, rose by 0.46, 0.23, and 0.32 points on a four-point scale, whereas trust in the army did not change. Later survey pairs rule out a questionnaire artifact for the police and the parliament, and the rally was weaker among partisans and university graduates."
  },
  {
    title: "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia",
    page: "gender-informational-inequality",
    presented: "APSA (2024, 2025); APSA MENA Workshop, Kuwait University (2024); LR-MASE Seminar, Tunis (2025); POMEPS Virtual Research Workshop (2025); Toulouse Summer School in Quantitative Social Sciences (2025); MoPED, WZB Berlin (2026); POLNET, Manchester (2026)",
    abstract: "How does gender shape access to political information among elites? I argue that even as formal institutions advance gender equality, men preserve de facto political power by maintaining structurally advantageous positions in elite networks that grant them superior control over information flows. Drawing on Acemoglu and Robinson’s distinction between de jure and de facto power, I propose that when gender regimes shift through quotas, parity clauses, and expanded access to elite education, historically dominant groups preserve advantage through informal channels of informational control. Using a novel dataset of 96,363 elite entities in Tunisia, I operationalize gendered informational inequality through betweenness centrality, which captures an individual’s structural capacity to broker information between otherwise disconnected network segments. Women occupy significantly less central brokerage positions than men (β = −0.031, p < 0.001), a finding that holds across multiple model specifications and in a permutation test. Women also have fewer ties, but their brokerage deficit is not merely a by-product of smaller networks: holding degree fixed, women’s betweenness remains 0.037 standard deviations lower, and the gap widens toward the top of the brokerage distribution, where none of the twenty most central brokers is a woman."
  },
  {
    title: "Distributive Performance and Trust in Government: Evidence from Lebanon",
    page: "distributive-performance-and-trust",
    abstract: "Governments are judged on what they deliver, yet their record on narrowing the gap between rich and poor rarely enters explanations of political trust. I argue that citizens fold their grade of a government’s distributive record into a global verdict on its performance, and that this verdict carries the grade to trust. In 1,811,887 articles from 15 Lebanese news sites, the press rarely links inequality to trust, although its talk of economic inequality and social justice tends to rise and fall with its talk of trust. I test whether citizens make the link with Arab Barometer surveys of Lebanon fielded between 2018 and 2025, using weighted regression with sect and governorate fixed effects, bootstrap mediation analysis of 5,681 respondents, and three matching estimators. Respondents who rate the government’s record on narrowing the gap one step worse report 0.53 standard deviations less satisfaction with its overall performance and 0.41 standard deviations less trust in it, net of their own economic hardship. Satisfaction with overall performance accounts for 62 percent of the association with trust, between 6 and 14 times more than perceived responsiveness, the economy or corruption. The link from the distributive grade to the global verdict is the same in every sect. In Lebanon, where recovery depends on how the losses of the 2019 collapse are shared, a government that is seen to fail on distribution loses the trust it needs to settle that question."
  },
  {
    title: "Sampling Elites: A Network-Based Approach to Reduce Sampling Bias in Elite Research",
    page: "sample-elites",
    presented: "Emerging Methodologists Workshop (2025); APSA (2025); IQMR workshop, Syracuse University",
    note: "Developed as a member of the 2025 cohort of the Emerging Methodologists Workshop (EMW).",
    published: { label: "Short version published as “A Network-Based Approach to Elite Interview Sampling,” Qualitative & Multi-Method Research 23 (2), 2025", url: "https://doi.org/10.5281/zenodo.17672113" },
    abstract: "How can researchers know who is missing from an elite interview sample? Elites decide strategically whether to grant access, response rates depend on who the researcher is, and referral chains stay where they start, so samples can be biased in ways fieldwork never reveals. I propose a network-based protocol that maps the elite network from documentary sources before fieldwork, divides it into communities, allocates interviews in proportion to community size with at least one in each, and draws at random within communities. Unlike designs that learn the network from respondents, it takes its strata from the population’s structure before anyone is contacted. In Monte Carlo simulations, it cuts the access, degree and ideological biases of snowball sampling by more than 90% and outperforms respondent-driven sampling, multi-seed designs and network sampling with memory. On a map of Tunisia’s elite network built from seventy years of the official gazette and the business register (37,619 individuals and organizations), referral chains reach 8 to 11 of its 52 communities and a random draw 23, while the protocol reaches up to all of them, at a cost in representativeness measurable in advance. Weighting the draw by centrality over-represents boundary-spanners and men."
  },
  {
    title: "The Intramural-Extramural Divide: Elite Origins and Attitudes toward the International Order",
    page: "intramural-extramural-divide",
    presented: "APSA (2026)",
    abstract: "Research on foreign policy attitudes treats elites as a single stratum whose internationalism anchors their country’s alignment with the hegemon. I argue that the social world from which a person enters the elite, not the credential that admits them, conditions how they evaluate the actors who sustain or challenge the international order. Intramural traditional elites hold standing ascribed through proximity to the capital’s power networks; extramural rising elites reach the upper stratum through education or income from the periphery. Using Arab Barometer data from Kuwait, a compact, oil-rich, firmly US-aligned hard case, I find that traditional elites rate Putin, Erdoğan, Xi, Khamenei, and Assad lower than rising elites do; the groups do not differ on Biden. Proxies for sect suggest that rising elites’ warmer view of Iran and Khamenei is partly sectarian; their divergence on Assad, Putin, Erdoğan, and Xi is not. Nor is the divide generational: it is as large among Kuwaitis old enough to remember the 1990 Iraqi invasion as among younger ones. Education alone predicts almost nothing, and no measured attitude absorbs the divide. Rising elites also support Russia’s invasion of Ukraine less: theirs is an openness to multipolarity, not an endorsement of revisionism."
  },
  {
    title: "Inequality and the Legitimacy of Founding Elections after Civil War",
    page: "founding-elections-after-civil-war",
    abstract: "Since the end of the Cold War, rising elites have organized founding elections to fill the representative institutions of societies emerging from civil war. Such institutions endure when they become a self-enforcing social contract, an equilibrium of aligned elite and mass expectations. I argue that perceived inequality breaks such alignment at the founding, apart from the divisions the war was fought over. Citizens who see the gap between rich and poor as a serious problem expect the new contract to open access to office, and they read a procedure the elite designed through the hierarchy they observe. Their doubt should appear where the procedure took place and among supporters of the rising elite, and it should hold within every ethnic and sectarian group. Looking at the case of Syria, I use a selection-on-observables design with exact matching on previously unused survey data collected weeks after the indirect elections of October 2025. Citizens who see the gap as a serious problem are significantly more doubtful that the elections gave everyone an equal opportunity to stand. The association is similar in the majority and the minorities, robust to exact matching on sect and ethnicity, and concentrated where a vote was held and among supporters of the interim president. Perceived inequality can threaten the founding equilibrium of post-war institutions before they begin to operate."
  }
];

/* Dissertation chapters, in display order. */
window.CHAPTERS = [
  {
    title: "Post-Monarchical Aristocratic Persistence",
    figure: {"src": "assets/img/dissertation/tunis-1908-surnames.jpg", "caption": "Holders of old and tribal surnames on today’s electoral register, placed on Baedeker’s 1908 map of Tunis."},
    abstract: "During the mid-20th century, the wave of decolonization coincided with a wave of egalitarian republicanism targeting not only dynasties but also domestic aristocratic elites. Survivors of the early post-colonial anti-monarchical purges came to be attacked by rising political actors several times during the subsequent decades, following coups and revolutions. Looking at the case of Tunisia, I estimate the persistence of the pre-independence elite through four attacks occurring after regime changes and argue that the longevity of such a privilege depends on the rules defining how office-holders are selected. Following rare surnames of aristocratic families with a recorded lineage before independence through twenty-eight elite rosters, comparing them to the surname distribution among the entire adult population in 2024 and to equally rare surnames, I find that the advantage of aristocratic families persisted in every elite group. Such advantages have, however, decayed at different rates, depending on recruitment rules. On the latent scale, the advantage decayed at 0.43 per generation at the bar, entered by examination, but at 0.83 among ministers, filled by appointment, where heads of government carry the old surnames at more than four times their register share. Surnames indicating a linkage to tribal formations repressed under Ottoman and French rule show the mirror image, with a persistent disadvantage. Under the 2022 change in electoral rules, representation reached parity in the parliament but not among ministers. Privilege lasted longest where selection remained discretionary. The equality republics promise depends less on who is attacked during the regime change episode than on who selects elites under the new regime, and how."
  },
  {
    title: "Paper One (JMP): Power Diversification and Elite Survival",
    figure: {"src":"assets/img/dissertation/elite-network-2010.jpg","caption":"The giant component of the old regime’s elite network in 2010, colored by domain, with the entities confiscated in 2011."},
    page: "power-diversification-and-elite-survival",
    presented: "Sunbelt, International Network for Social Network Analysis (2022, network data); PSRW, Syracuse University; APSA (2026)",
    extra: { label: "Cartoon version (PDF)", url: "https://papers.mohameddhiahammami.com/CartoonVersionJMP.pdf" },
    abstract: "At the dawn of the century, the revolutions of the Arab Spring promised to sweep away the old ruling class. Looking at Tunisia, their epicenter, I ask why some elites survive revolutionary purges while others fall with the institutions a revolution dismantles. I argue that elites holding positions across several institutional domains before a revolution are more likely to survive the purges that follow regime collapse. Yet, not all elites have the ability to diversify their sources of power. I test the argument on original prosopographic, network and casualty data on Tunisia’s 2011 revolution, using matching, percolation simulations and a regression discontinuity in time, and probe its generalizability to non-revolutionary transitions in post-Franco Spain. Diversified members of the last ruling cohort survived at rates 27 to 39 percentage points above matched non-diversifiers. Disadvantaged actors such as women and members of families absent from the historical elite network diversified less often than those belonging to families that hold pre-independence aristocratic surnames. Elites without a civilian fallback resort to violence to guarantee their survival. Security forces, prevented from building ties with civilian elites by the collapsing regime, grew more lethal once it was decapitated. Survivors remained embedded in a network with a structure resilient to purges, on which actors can rely to build authoritarian successor parties able to facilitate collective action and bring the old regime together. The institutional order, and more specifically the patterns of power diversification of the pre-revolutionary period, thus shapes the order that follows a revolution. Purges selecting on office tend to leave in place the elites best placed to reconstitute the old order."
  },
  {
    title: "The Cost of Post-Revolutionary Inequality Persistence",
    figure: {"src": "assets/img/dissertation/nighttime-light-sectors.jpg", "caption": "Nighttime light by sector in 2014, 2017, 2020 and 2024: the coast stays brightest through the democratic decade."},
    abstract: "In 2010 and 2011, the revolutionary movements of the Arab Spring promised more egalitarian social contracts. Research on their outcomes has focused on elites and has left the demand side of counterrevolution understudied. Looking at the case of Tunisia (2011 to 2021), I ask why citizens support the reversal of costly democratic revolutions. These citizens can turn against democracy itself, or only against the elected governments that failed them. I argue that when new rules fail to meet revolutionary expectations, inequality-averse citizens blame these governments, address their demand to the state, and become more open to militarized coups. Using parliamentary voting and debate records (1989 to 2026), surveys (Arab Barometer (2011 to 2018), World Values Survey 2019), censuses (2014 and 2024), and satellite nighttime lights (1992 to 2024), I show that the 2011 revolution transformed inequality and marginalization into a salient topic but failed to meet its egalitarian goals. Using a synthetic control design, I find no significant reduction in regional inequality after the 2011 revolution, while public satisfaction with government performance in inequality reduction progressively worsened. By 2019, citizens who expected the state to reduce inequality were more open to an army takeover of an incompetent government, although within governorates, this association is marginally significant. The 2021 militarized autogolpe that ended the democratic interlude would then be permitted by a popular acceptance of this “corrective” action. New democracies that fail to deliver the equality their founding promised may thus lose the support of the citizens who expected the most of them."
  }
];

/* Data page */
window.PACKAGES = [
  { name: "NTLGini", logo: "assets/img/ntlgini.png",
    text: "R package for global subnational nighttime-light Gini decompositions (1992–2024) across four layers of administrative geo-units for 228 countries." },
  { name: "TNCensus", logo: "assets/img/tncensus.png",
    text: "R package that provides access to data from Tunisia’s General Population and Housing Censuses (RGPH), conducted by the National Institute of Statistics (INS) in 1994, 2004, 2014 and 2024, as well as colonial census data." }
];

window.DATASETS = [
  { name: "EgyptPolitiElites", url: "https://github.com/MedDhia/EgyptPolitiElites", image: "assets/img/politi.jpg",
    text: "A person–firm affiliation dataset covering the boards of Egyptian joint-stock companies at five points between 1932 and 1950, machine-extracted from Élie I. Politi’s Annuaire des sociétés égyptiennes par actions." },
  { name: "ParliamentariansTN", url: "https://github.com/MedDhia/ParliamentariansTN",
    text: "A relational dataset of Tunisian parliamentarians from the 1956 Constituent Assembly to the 2023 sitting chamber." },
  { name: "ColonialEntreprisesFR", url: "https://github.com/MedDhia/ColonialEntreprisesFR",
    text: "A dataset on ~7,300 French colonial companies, their directors and the ties between them, covering the 1830s–1970s across 14 colonized territories (Maghreb, AOF, AEF, Indochina, Madagascar, Pacific, Antilles, Levant, French India)." },
  { name: "Lambert1912ElitesTN", url: "https://github.com/MedDhia/Lambert1912ElitesTN",
    text: "A person–organization affiliation dataset covering French colonial networks in Tunisia in 1912, machine-extracted from Paul Lambert’s Dictionnaire illustré de la Tunisie: choses et gens de Tunisie." },
  { name: "GovMembersTN", url: "https://github.com/MedDhia/GovMembersTN",
    text: "A source-linked dataset of the members of Tunisia’s governments, built for both individual-level analysis (who gets into government, from where, with what background, for how long) and network analysis (who served alongside whom, who succeeded whom, who shares a background)." }
];

/* =========================================================
   NEWS (news.html): conferences, workshops and events.
   date: "YYYY-MM-DD", "YYYY-MM", "YYYY", or "" if unknown (undated items go to the list at the bottom).
   photos: put image files in assets/img/news/ and list them, e.g.
     photos: [{ src: "assets/img/news/apsa2026-1.jpg", caption: "Presenting at APSA" }]
   ========================================================= */
window.NEWS = [
  { date: "2026-09", dateText: "September 3–6, 2026", event: "APSA Annual Meeting & Exhibition", place: "Boston, MA",
    title: "Power Diversification and Elite Survival (job market paper)",
    link: "papers.html",
    text: "Presented my job market paper and caught up with colleagues from the TSE summer school.",
    photos: [
      { src: "assets/img/news/apsa2026-badge.jpg", caption: "APSA 2026 Annual Meeting & Exhibition, Boston" },
      { src: "assets/img/news/apsa2026-colleagues.jpg", caption: "Catching up with colleagues from the TSE summer school" },
      { src: "assets/img/news/apsa2026-selfie.jpg", caption: "On my way to present" },
      { src: "assets/img/news/apsa2026-flight.jpg", caption: "Flying into Boston" }
    ] },
  { date: "2026-08", dateText: "August 4–7, 2026", event: "POLNET 2026: 19th Annual Political Networks Conference", place: "University of Manchester, UK",
    title: "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia",
    link: "papers.html",
    text: "Presented my information inequality paper, generously funded by the APSA Political Networks section.",
    photos: [
      { src: "assets/img/news/polnet2026-slides.jpg", caption: "Polishing my Beamer slides at the campus bookstore café" },
      { src: "assets/img/news/polnet2026-street.jpg", caption: "Walking through Manchester" },
      { src: "assets/img/news/polnet2026-campus.jpg", caption: "Manchester city centre" },
      { src: "assets/img/news/polnet2026-breakfast.jpg", caption: "Had to try the English breakfast (halal version)" }
    ] },
  { date: "2026-06", dateText: "June 22–23, 2026", event: "Berlin Meeting on the Political Economy of Development (MoPED)", place: "WZB Berlin Social Science Center, Germany",
    title: "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia",
    link: "papers.html",
    text: "Presented my information inequality paper at the MoPED workshop organized by the WZB.",
    photos: [
      { src: "assets/img/news/moped2026-selfie.jpg", caption: "On my way to MoPED at the WZB" },
      { src: "assets/img/news/moped2026-topographie.jpg", caption: "Topography of Terror and a remaining stretch of the Berlin Wall" },
      { src: "assets/img/news/moped2026-kudamm.jpg", caption: "The “Berlin” sculpture on Kurfürstendamm, West Berlin" },
      { src: "assets/img/news/moped2026-ddr.jpg", caption: "DDR Museum, the museum of East Germany" }
    ] },
  { date: "2025-08", dateText: "August 17–20, 2025", event: "APSA MENA Methods Workshop", place: "Amman, Jordan",
    title: "Addressing Decolonization and Extractivism in Academic Research in the MENA Region",
    link: "https://web.apsanet.org/mena/?p=1567",
    text: "Took part in the American Political Science Association’s four-day methods workshop for early-career scholars of the Middle East and North Africa.",
    photos: [
      { src: "assets/img/news/apsamena2025-discussion.jpg", caption: "Joining the discussion at the workshop" },
      { src: "assets/img/news/apsamena2025-skyline.jpg", caption: "Amman at sunset" },
      { src: "assets/img/news/apsamena2025-lanterns.jpg", caption: "Lantern-lit street in Amman" },
      { src: "assets/img/news/apsamena2025-portraits.jpg", caption: "Portraits of King Hussein, King Abdullah II and Crown Prince Hussein", pos: "center 15%" }
    ] },
  { date: "2025-06", dateText: "June 2025", event: "TSE Summer School 2025", place: "Toulouse School of Economics, France",
    title: "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia",
    link: "papers.html",
    text: "Presented my gender informational inequality paper at the Toulouse Summer School in Quantitative Social Sciences, then stayed for the Workshop on the Political Economy of Autocratic Rule & Democratic Backsliding held right after. It brought together leading scholars of both fields in one place, which rarely happens.",
    photos: [
      { src: "assets/img/news/tse2025-tour.jpg", caption: "Group tour: the history of Toulouse through its architecture" },
      { src: "assets/img/news/tse2025-capitole.jpg", caption: "Place du Capitole, Toulouse" },
      { src: "assets/img/news/tse2025-confit.jpg", caption: "Canard confit, a taste of French cuisine" },
      { src: "assets/img/news/tse2025-avenue.jpg", caption: "A tree-lined avenue in Toulouse" }
    ] },
  { date: "2026-12", dateText: "December 2026", event: "Wesleyan University (online)", place: "Online",
    title: "Post-Monarchical Aristocratic Persistence",
    link: "dissertation.html",
    text: "Presented my research on elite persistence.",
    photos: [] },
  { date: "2026-12-08", dateText: "December 8, 2026", event: "AI in Social Science Methodology Conference, AI Lab, SGH Warsaw School of Economics (online)", place: "Online",
    title: "Seeing the Rich from the Sky",
    paper: "democracy-entre-nous",
    text: "A methods presentation of the data collection for my paper “A Democracy Entre-Nous: Upper-Class Vote After Revolution”: how to use neural networks and pre-trained models to identify high-income neighborhoods in satellite imagery.",
    photos: [
      { src: "assets/img/news/sgh2026-certificate.jpg", caption: "Certificate of participation, SGH AI Lab", pos: "center 40%" }
    ] },
  { date: "2024-07", dateText: "Summer 2024", event: "ICPSR Summer Program in Quantitative Methods of Social Research", place: "University of Michigan, Ann Arbor",
    title: "ICPSR Summer Program 2024",
    link: "https://www.icpsr.umich.edu/sites/icpsr/sumprog/about",
    text: "Trained in quantitative methods at the ICPSR Summer Program.",
    photos: [
      { src: "assets/img/news/icpsr2024-class.jpg", caption: "In class at the ICPSR Summer Program" },
      { src: "assets/img/news/icpsr2024-selfie.jpg", caption: "On the University of Michigan campus" },
      { src: "assets/img/news/icpsr2024-museum.jpg", caption: "The pterosaur in the atrium of the University of Michigan Museum of Natural History" },
      { src: "assets/img/news/icpsr2024-theatre.jpg", caption: "The State Theatre, Ann Arbor" }
    ] },
  { date: "2023-04", dateText: "April 13–16, 2023", event: "80th MPSA Annual Conference", place: "Chicago, IL",
    text: "",
    photos: [
      { src: "assets/img/news/mpsa2023-badge.jpg", caption: "My badge for the 80th MPSA Annual Conference, Chicago", pos: "center 40%" },
      { src: "assets/img/news/mpsa2023-program.jpg", caption: "The conference program: Politics of Developing Countries section" },
      { src: "assets/img/news/mpsa2023-lobby.jpg", caption: "The Palmer House lobby, where MPSA is usually held" },
      { src: "assets/img/news/mpsa2023-dessert.jpg", caption: "Catching up with college friends over a meal and a great dessert" }
    ] },
  { date: "2021-09", dateText: "September 30 – October 3, 2021", event: "APSA Annual Meeting & Exhibition", place: "Seattle, WA",
    title: "APSA 2021: Promoting Pluralism",
    text: "My first in-person conference after COVID. Presented the preliminary elite network visualizations of the data I collected for my dissertation.",
    photos: [
      { src: "assets/img/news/apsa2021-badge.jpg", caption: "My badge for APSA 2021, Seattle" },
      { src: "assets/img/news/apsa2021-convention.jpg", caption: "Washington State Convention Center, Seattle" },
      { src: "assets/img/news/apsa2021-flight.jpg", caption: "Flying into Seattle" }
    ] },
  {"date": "2022-02-02", "dateText": "February 2, 2022", "event": "Centre for Arab and Islamic Studies, Australian National University", "place": "Online", "text": "Spoke at the conference “The Authoritarian Resurgence in the Middle East: Counter-revolutions, Reform and Resistance”.", "photos": []},
  {"date": "2022-06-20", "dateText": "June 20 – July 1, 2022", "event": "Methods training", "place": "Rutgers University, New Brunswick, NJ", "title": "Summer Institute in Computational Social Science (SICSS-Rutgers)", "link": "https://sicss.io/2022/rutgers", "photos": [{"src": "assets/img/news/sicss2022-knight.jpg", "caption": "The Scarlet Knight statue, Rutgers–New Brunswick"}, {"src": "assets/img/news/sicss2022-newark.jpg", "caption": "Rutgers University–Newark"}]},
  {"date": "2022-07-14", "dateText": "July 14, 2022", "event": "Sunbelt 2022: International Network for Social Network Analysis Conference", "place": "Cairns, Australia (presented online)", "title": "Power Diversification and Elite Survival", "photos": [], "link": "papers.html", "text": "Presented the elite network data collection for this paper."},
  {"date": "2022-09-15", "dateText": "September 15–18, 2022", "event": "APSA Annual Meeting & Exhibition", "place": "Montréal, Canada", "photos": []},
  {"date": "2022", "event": "Invited talk", "place": "Washington, DC", "title": "American University", "photos": []},
  {"date": "2022", "event": "Invited talk", "place": "Online", "title": "Santa Clara University", "photos": []},
  {"date": "2023-03-09", "dateText": "March 9, 2023", "event": "Violence, Instability, and Peace (VIP) Workshop", "place": "Online", "title": "Assassination in Transition", "link": "papers.html", "photos": [], "text": "Presented an early version of this paper."},
  {"date": "2023-10-16", "dateText": "October 16, 2023", "event": "Invited talk", "place": "Middletown, CT", "title": "Wesleyan University", "photos": []},
  {"date": "2023-10-19", "dateText": "October 19, 2023", "event": "Invited talk", "place": "Storrs, CT", "title": "University of Connecticut", "photos": []},
  {"date": "2023", "event": "Invited talk", "place": "Johannesburg, South Africa", "title": "University of Johannesburg", "photos": []},
  {"date": "2023", "event": "Invited talk", "place": "Claremont, CA", "title": "Scripps College", "photos": []},
  {"date": "2024-04-04", "dateText": "April 4–7, 2024", "event": "81st MPSA Annual Conference", "place": "Chicago, IL", "title": "Assassination in Transition", "photos": [], "link": "papers.html", "text": "Presented an early version of this paper."},
  {"date": "2024-05-09", "dateText": "May 9, 2024", "event": "Just Research Conference", "place": "Online", "title": "Assassination in Transition", "link": "papers.html", "photos": [{"src": "assets/img/news/justresearch2024-zoom.jpg", "caption": "Presenting online at the Just Research Conference"}], "text": "Presented an early version of this paper, titled “Political Assassination, Elite Cues, and Trust in Civilian and Security Institutions: Quasi-Experiment from Tunisia”."},
  {"date": "2024-09-05", "dateText": "September 5–8, 2024", "event": "APSA Annual Meeting & Exhibition", "place": "Philadelphia, PA", "titles": ["Gendered Informational Inequality in Elite Networks: Evidence from Tunisia", "Can Religious Messaging Reduce Anti-Immigrant Sentiment? Experimental Evidence from Tunisia (with Sharan Grewal)"], "link": "papers.html", "text": "Presented an early version of the first paper, and the pre-analysis plan of the second, an experiment to be fielded in 2026, which has been accepted for presentation at the 2027 ASREC conference. Also joined the roundtable “Field Research and Its Challenges in the MENA Region”.", "photos": [{"src": "assets/img/news/apsa2024-presenting.jpg", "caption": "Presenting my paper on gender informational inequality in elite networks"}, {"src": "assets/img/news/apsa2024-cityhall.jpg", "caption": "Philadelphia City Hall"}, {"src": "assets/img/news/apsa2024-street.jpg", "caption": "View of downtown Philadelphia"}]},
  {"date": "2024-11-11", "dateText": "November 11–16, 2024", "event": "MESA Annual Meeting", "place": "Online", "title": "Assassination in Transition", "link": "papers.html", "text": "Presented an early version of this paper. I also organized, chaired and served as discussant for the panel “Tunisian Politics Beyond and After Exceptionalism”, and chaired the panel “(Post)Colonial Violence”.", "photos": []},
  {"date": "2024-12-14", "dateText": "December 14–20, 2024", "event": "APSA MENA Research Development Workshop", "place": "Kuwait City, Kuwait", "title": "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia", "link": "papers.html", "text": "Presented an early version of this paper as a workshop fellow at the APSA MENA workshop on the politics of identity in the Middle East and North Africa, hosted with the Center for Gulf and Arabian Peninsula Studies at Kuwait University.", "photos": [{"src": "assets/img/news/apsamena2024-campus.jpg", "caption": "At Kuwait University", "pos": "center 70%"}, {"src": "assets/img/news/apsamena2024-badge.jpg", "caption": "Workshop badge"}, {"src": "assets/img/news/apsamena2024-arrival.jpg", "caption": "Arriving in Kuwait"}, {"src": "assets/img/news/apsamena2024-city.jpg", "caption": "Downtown Kuwait City and the Liberation Tower"}]},
  {"date": "2024-11-19", "dateText": "November 19, 2024", "event": "Emerging Methodologists Workshop", "place": "", "title": "Admitted to the 2025 Emerging Methodologists Workshop cohort", "link": "https://sigla.georgetown.domains/emworkshop/", "text": "The Emerging Methodologists Workshop (EMW) is an annual, invitation-only workshop held with the Institute for Qualitative and Multi-Method Research (IQMR) at Syracuse University and funded by the National Science Foundation. Each year, a small cohort of early-career scholars develops new methods for qualitative and multi-method research with feedback from senior faculty mentors. The fellowship allowed me to improve my network sampling methods for elite interviews under the mentorship of Beth Leech.", "photos": []},
  {"date": "2025-02-07", "dateText": "February 7, 2025", "event": "MASE Research Lab Seminar, ESSAIT", "place": "Tunis, Tunisia", "title": "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia", "link": "papers.html", "photos": []},
  {"date": "2025-04-03", "dateText": "April 3–6, 2025", "event": "MPSA Annual Conference", "place": "Chicago, IL", "title": "82nd MPSA Annual Conference", "photos": []},
  {"date": "2025-06-22", "dateText": "June 22, 2025", "event": "Emerging Methodologists Workshop", "place": "Maxwell School, Syracuse University", "title": "Sampling Elites: A Network-Based Approach to Reduce Sampling Bias in Elite Research", "photos": [], "link": "papers.html", "text": "Presented an early version of this paper."},
  {"date": "2025-09-11", "dateText": "September 11–14, 2025", "event": "APSA Annual Meeting & Exhibition", "place": "Online", "title": "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia", "link": "papers.html", "text": "Presented an early version of this paper, took part in the Emerging Methodologists Workshop session “Frontiers in QMMR”, and joined the roundtable “Overcoming Data Scarcity in MENA: New Frontiers and Persistent Challenges”.", "photos": []},
  {"date": "2025-09-26", "dateText": "September 26, 2025", "event": "MASE Research Lab Seminar, ESSAIT", "place": "Tunis, Tunisia", "title": "Post-Colonial Adversarial Contact: Quasi-Experimental Evidence from a France-Algeria Game", "photos": [], "text": "Presented an early version of this paper."},
  {"date": "2025", "event": "Invited talk", "place": "Middletown, CT", "title": "Wesleyan University", "photos": []},
  {"date": "2026-04-16", "dateText": "April 16, 2026", "event": "APSA Virtual Research Group: Aligning Computational Tools for the Political Science Research Lifecycle", "place": "Online", "title": "Agentic Retrieval Models for Elite Network Data Collection", "link": "https://eventdata.utdallas.edu/workshops/apsa-workshop-2026/", "photos": []},
  {"date": "2026-05-21", "dateText": "May 20–22, 2026", "event": "Yale FDS Workshop: AI for Social Science Research Methods", "place": "Yale University, New Haven, CT", "title": "Agentic Retrieval Models for Elite Network Data Collection", "text": "Presented a poster on using agentic retrieval for network data collection.", "photos": [{"src": "assets/img/news/yalefds2026-poster.jpg", "caption": "With my poster on agentic retrieval for elite network data collection"}, {"src": "assets/img/news/yalefds2026-session.jpg", "caption": "Day 1 of the Yale FDS workshop"}, {"src": "assets/img/news/yalefds2026-view.jpg", "caption": "View from the Kline Tower over campus"}]},
  { date: "2025-03-21", dateText: "March 21, 2025", event: "POMEPS Virtual Research Workshop", place: "Online", title: "Gendered Informational Inequality in Elite Networks: Evidence from Tunisia", link: "papers.html", text: "Presented an early version of this paper.", photos: [] }
];
