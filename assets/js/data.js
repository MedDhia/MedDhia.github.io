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
  jmp: "https://papers.mohameddhiahammami.com/JMP2026Hammami.pdf",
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
    note: "Short version of {Sample Elites: A Network-Based Approach}, from the 2025 Emerging Methodologists Workshop symposium.",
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
    presented: "Warsaw School of Economics",
    pdf: "https://papers.mohameddhiahammami.com/Hammami2026UpperClass.pdf",
    abstract: "What are old regime elites’ partisan preferences after a democratic revolution? After a revolution, rising political actors often disagree on what to do with those who benefited from the old regime’s institutions. On the other side, upper-class actors retain their wealth, income and political identity and want to preserve them under the new regime. I argue that they lack the privilege of policy voting and prioritize self-preservation, casting what I call a “defense vote.” They prefer insiders and parties that accommodated the old regime, reject parties of social outsiders whatever their ideology, and do not accept revisionists who question the national identity built under autocracy. I test the argument in Tunisia from 2011 to 2024 with original data: a measure of where the upper class lives, the density of private swimming pools detected on high-resolution imagery across about 2,000 small administrative units, polling-station results placed in these units, and a coding of parties by their founders. Comparing neighborhoods within governorates and parties across elections, I find that upper-class neighborhoods voted for insiders in every election and against outsiders of the left as of religion. Class affinity mattered only when an upper-class party could win, and the left-right spectrum predicted nothing."
  },
  {
    title: "Blaming Parties for Inequality",
    page: "blaming-parties-for-inequality",
    pdf: "https://papers.mohameddhiahammami.com/BlamingParties2026Hammami.pdf",
    abstract: "Some party systems collapse without any party gaining from the fall of another. I argue that what citizens judge governments by decides whether support rotates or drains out of the system. Reducing inequality is a demand every tradition claims, no party owns, and no government meets inside an electoral term. A verdict of distributive failure falls on whoever governs. Alternation does not discharge it, and the only exit left leads out of the party system. Trust in regimes and institutions has been studied at length, and neither can be voted out. The governing party can, and no study I know of pairs a distributive verdict with trust in it. I test the argument on Tunisia, 2011 to 2021: 6,390 plenary speeches and four Afrobarometer rounds fielded under four governments drawn from five traditions. Deputies of every family tied their confidence votes to the distributive promise of 2011. Citizens dissatisfied with the handling of income gaps trust the ruling party 0.70 points less on a four-point scale, two fifths of what satisfied citizens give. The penalty does not move with ideology. It is the same size under Islamist-led and Destourian-led coalitions, and negative in every family of the electorate. It survives fixed effects for interviewer and day, four matching estimators, and the same citizens’ evaluations of four other tasks. The design is observational, and I say what would settle the direction. To accounts of collapse built on what parties offered, I add the demand none could meet."
  },
  {
    title: "Propagandists After Revolution",
    page: "propagandists-after-revolution",
    pdf: "https://papers.mohameddhiahammami.com/Propagandists2026Hammami.pdf",
    abstract: "What happens to the producers of authoritarian propaganda when a regime falls and no lustration law is passed? To the best of my knowledge, this is the first article to study empirically the fate of propagandists after a revolution and a purge carried out without the state. I argue that journalists are ideational elites with little to bargain with. Unlike security and business elites, they command neither violence nor wealth, their credibility is questioned once the regime falls, and they lack allies powerful enough to protect them. Their fate thus depends on the distribution of power at the moment of sanction. I build new population data on Tunisian journalists from the national press catalogue. I estimate difference-in-differences and survival models against earlier cohorts, and a joint event study of the 2011 revolution and of the black book of collaborators that the presidency released in 2013. After the revolution, the exit of the ruling party’s journalists rose by 33 percentage points, whatever they had written, and few of them ever returned. Outside the party press, only the most conspicuous regime writers left. The black book came late, from files held back in the presidential palace. It named people who were mostly gone, left the others untouched and imposed its costs on the presidency. Transitions without lustration still purge, by position and not by conduct, within a window that closes quickly."
  },
  {
    title: "Assassination During Transition",
    page: "assassination-during-transition",
    pdf: "https://papers.mohameddhiahammami.com/Assassination2026Hammami.pdf",
    presented: "MPSA, APSA, Just Research, PSRW, VIP Workshop",
    abstract: "How do political assassinations affect trust in institutions in young democracies? Do citizens rally around these institutions or follow accountability cues? Political assassinations have marked new regimes and fragile democracies from Burundi to Ecuador, but the causal evidence on how publics respond comes almost entirely from established democracies and concerns attitudes toward the victim. I provide the first quasi-experimental estimate of the effect of such a killing in a new democracy on trust in state institutions. Chokri Belaid was killed in Tunisia in February 2013 while two nationally representative surveys were in the field, and opposition elites unanimously blamed the ruling Islamist party, Ennahdha. Trust in the cabinet, the parliament, and the police, all controlled by that party, rose, and trust in the army did not. Only the rise in police trust lasted through the following five weeks. The event coincides with a change of questionnaire, and a benchmark against later Tunisian survey pairs fielded without any assassination rules out a questionnaire artifact for the police and the parliament. The rally did not reflect better evaluations of the government’s performance, did not follow media salience or the ruling party’s concessions, and was weaker among partisans and university graduates. I argue that where few citizens are attached to parties, the fear that elites express across party lines outweighs the blame they assign, and it raises trust in the institutions that protect citizens more than in the government as such."
  },
  {
    title: "Gender Informational Inequality in Elite Networks",
    page: "gender-informational-inequality",
    pdf: "https://papers.mohameddhiahammami.com/Hammami2026Gender.pdf",
    presented: "POMEPS Workshop, APSA, POLNET, MoPED",
    abstract: "Much of the information necessary for political work, economic competition, and policy-making is not publicly available. Elites acquire it through informal networks, where it is brokered and gatekept rather than freely shared. This paper argues that the capacity to control such information flows, what I call informational power, constitutes a form of de facto political power that is unequally distributed across gender groups and within them. Using a novel dataset of 15,940 elite entities in Tunisia, I operationalize informational power through betweenness centrality, which captures an individual’s structural capacity to broker information between otherwise disconnected network segments. Women occupy significantly less central brokerage positions than men (beta = −0.264, p < 0.001), a finding that holds across multiple model specifications and survives controls for network size, reach, local density, and ethnic background. Comparing the gap across centrality measures locates it in brokerage: it is largest for betweenness, exceeds the degree gap in the predicted direction, and coincides with higher local clustering among women, the structural signature of ties that close existing groups instead of bridging disconnected ones. A quantile regression and apex-tier analysis reveal that the penalty intensifies at the top of the brokerage distribution, a glass ceiling in informational power. Because the structural barriers that suppress women’s brokerage filter most women out of bridging positions entirely while a small number of exceptional brokers clear them, the between-group inequality also generates a more concentrated distribution of informational power within the female elite than within the male elite."
  },
  {
    title: "Distributive Performance and Trust in Government",
    page: "distributive-performance-and-trust",
    pdf: "https://papers.mohameddhiahammami.com/Hammami2026Lebanon.pdf",
    abstract: "Governments are judged on what they deliver, yet their record on narrowing the gap between rich and poor rarely enters explanations of political trust. I argue that citizens fold their grade of a government’s distributive record into a global verdict on its performance, and that this verdict carries over to trust. In 1,811,887 articles from 15 Lebanese news sites, the press rarely links inequality to trust, although its talk of economic inequality and social justice tends to rise and fall with its talk of trust. I test whether citizens link with Arab Barometer surveys of Lebanon fielded between 2018 and 2025, using weighted regression with sect and governorate fixed effects, bootstrap mediation analysis of 5,681 respondents, and three matching estimators. Respondents who rate the government’s record on narrowing the gap one step worse report 0.53 standard deviations less satisfaction with its overall performance and 0.41 standard deviations less trust in it, net of their own economic hardship. Satisfaction with overall performance accounts for 62 percent of the association with trust, between 6 and 14 times more than perceived responsiveness, the economy or corruption. The link from the distributive grade to the global verdict is the same in every sect. In Lebanon, where recovery depends on how the losses of the 2019 collapse are shared, a government that is seen to fail on distribution loses the trust it needs to settle that question."
  },
  {
    title: "Sample Elites: A Network-Based Approach",
    page: "sample-elites",
    presented: "APSA, IQMR",
    note: "Developed as a member of the 2025 cohort of the Emerging Methodologists Workshop (EMW).",
    published: { label: "Short version published as “A Network-Based Approach to Elite Interview Sampling,” Qualitative & Multi-Method Research 23 (2), 2025", url: "https://doi.org/10.5281/zenodo.17672113" },
    pdf: "https://papers.mohameddhiahammami.com/Sampling2026Hammami.pdf",
    abstract: "How can researchers know who is missing from an elite interview sample? Elites decide strategically whether to grant access, response rates depend on who the researcher is, and referral chains stay where they start, so samples can be biased in ways fieldwork never reveals. I propose a network-based protocol that maps the elite network from documentary sources before fieldwork, divides it into communities, allocates interviews in proportion to community size with at least one in each, and draws at random within communities. Unlike designs that learn the network from respondents, it takes its strata from the population’s structure before anyone is contacted. In Monte Carlo simulations, it cuts the access, degree, and ideological biases of snowball sampling by more than 90% and outperforms respondent-driven sampling, multi-seed designs and network sampling with memory. On a map of Tunisia’s elite network built from seventy years of the official gazette and the business register (37,619 individuals and organizations), referral chains reach 8 to 11 of its 52 communities and a random draw 23, while the protocol reaches up to all of them, at a cost in representativeness measurable in advance. Weighting the draw by centrality over-represents boundary-spanners and men."
  },
  {
    title: "The Intramural-Extramural Divide: Elite Origins and Attitudes toward the International Order",
    page: "intramural-extramural-divide",
    pdf: "https://papers.mohameddhiahammami.com/Kuwait2026Hammami.pdf",
    presented: "APSA 2026",
    abstract: "Research on foreign policy attitudes treats elites as a single stratum whose internationalism anchors their country’s alignment with the hegemon. I argue that the social world from which a person enters the elite, not the credential that admits them, conditions how they evaluate the actors who sustain or challenge the international order. Intramural traditional elites hold standing ascribed through proximity to the capital’s power networks; extramural rising elites reach the upper stratum through education or income from the periphery. Using Arab Barometer data from Kuwait, a compact, oil-rich, firmly US-aligned hard case, I find that traditional elites rate Putin, Erdoğan, Xi, Khamenei, and Assad lower than rising elites do; the groups do not differ on Biden. Proxies for sect suggest that rising elites’ warmer view of Iran and Khamenei is partly sectarian; their divergence on Assad, Putin, Erdoğan, and Xi is not. Nor is the divide generational: it is as large among Kuwaitis old enough to remember the 1990 Iraqi invasion as among younger ones. Education alone predicts almost nothing, and no measured attitude absorbs the divide. Rising elites also support Russia’s invasion of Ukraine less: theirs is an openness to multipolarity, not an endorsement of revisionism."
  },
  {
    title: "Inequality and the Legitimacy of Founding Elections after Civil War",
    page: "founding-elections-after-civil-war",
    pdf: "https://papers.mohameddhiahammami.com/SyriaElections2026Hammami.pdf",
    abstract: "Institutions founded after a civil war endure when they become a self-enforcing social contract, an equilibrium of aligned elite and mass expectations. I argue that inequality breaks this alignment at the founding, apart from the divisions the war was fought over. Citizens who see the gap between rich and poor as a serious problem expect the new contract to open access to office, and they read an elite-designed procedure through the hierarchy they see. Their doubt should appear where the procedure took place and among supporters of the new rulers, and it should hold within every ethnic and sectarian group. I test the argument with the first nationwide survey of 1,229 Syrians, collected in the weeks after the indirect elections of October 2025. Citizens who see the gap as a problem to a great extent are 11 points more doubtful, on a scale of 100, that the elections gave everyone an equal opportunity to stand. The association is similar in the majority and the minorities, survives exact matching on sect and ethnicity, and appears where a vote was held and among supporters of the new president. Inequality threatens the founding equilibrium of post-conflict institutions."
  }
];

/* Dissertation chapters, in display order. */
window.CHAPTERS = [
  {
    title: "In the long run ... they're still there",
    abstract: "Radical post-colonial African and Arab republican movements of the mid-twentieth century abolished monarchies, confiscated colonial-era elites’ property and purged them. But did they change the social composition of elite networks? This paper contributes to the literature on inequality trends in the Global South, and brings in the network dimension of elite persistence. Using novel data from Tunisia (19th–21st century), where old elites faced repetitive attacks, I show that holders of their surnames remain over-represented in over a dozen power domains. Although their advantage over the general population has worn down, today’s economic elite network’s core–periphery structure reflects its persistence. Many surnames of the pre-1956 marriage network are absent from its core, but the resilient ones represent two thirds of it, and old surnames’ over-representation increases closer to the centre. Families allied directly with the monarch’s family reach it 3.5 times as often as those at the old network’s edge."
  },
  {
    title: "Paper One (JMP): Power Diversification and Elite Survival",
    page: "power-diversification-and-elite-survival",
    pdf: "https://papers.mohameddhiahammami.com/JMP2026Hammami.pdf",
    abstract: "Although revolutions ostensibly seek to displace incumbent elites, complete elite turnover rarely occurs. This article advances a theory of elite survival during regime rupture, testing it empirically on Tunisia’s 2011 revolution. I argue that elites who successfully diversify their sources of power prior to revolutions are significantly more likely to preserve some power during the transition. This pre-rupture diversification is structurally constrained by formal rules and informal norms based on social filters. I also provide evidence that established elites controlled who could diversify, with women and members of families absent from the elite network diversifying less often, and holders of pre-independence aristocratic surnames more often. I demonstrate that elites lacking alternative power bases on which they can fall back engage in violent defense. The security forces grew more lethal while the regime collapsed, and most steeply once it was decapitated. Conversely, surviving elites remained embedded within purge-resilient networks, which subsequently provided the organizational bedrock for an authoritarian successor party. Drawing on original micro-level data, and applying network analysis, matching techniques, and a regression discontinuity in time (RDiT) design, this paper contributes to the study of the micro-foundations of revolutionary outcomes. I probe the external validity of the theory in the context of non-revolutionary transitions by looking at post-Franco democratization in Spain."
  },
  {
    title: "The Cost of Post-Revolutionary Inequality Persistence",
    abstract: "Why do citizens support the reversal of costly democratic revolutions? Looking at the case of Tunisia (2011–2021), this paper contributes to the literature on revolutionary outcomes, and brings in the demand side of counterrevolution. I argue that revolution breaks the social contract to move to a more egalitarian institutional equilibrium. However, when new rules fail to meet revolutionary expectations, inequality-averse citizens become more open to new extra-institutional solutions: militarized coups. Using parliamentary voting and debate records (1989–2026), survey data (Arab Barometer (2011–2018), World Values Survey 2019), census data (2014 and 2024), and satellite nighttime lights (1994–2020), I show that the 2011 revolution transformed inequality and marginalization into a salient topic but failed to meet the egalitarian goals of the revolution. However, using a Synthetic Control method, I show that the 2011 regime change failed to causally reduce them, which explains the progressive worsening of public satisfaction with government performance in inequality reduction. Ultimately, by 2019, citizens who expect the state to reduce inequality had become more open to a militarized coup. The 2021 militarized coup closing the democratic parenthesis would then be a response to a popular demand for such a “corrective” action."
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
   PUBLIC ENGAGEMENT (engagement.html)
   date: "YYYY-MM-DD" or "YYYY-MM"; lang: optional, for articles not in English
   ========================================================= */
window.ENGAGE = {
  interviews: [
    { outlet: "L’Obs", by: "Céline Lussato", date: "2021-09-04", lang: "FR",
      title: "Kaïs Saïed va-t-il imposer un nouveau régime autoritaire en Tunisie ?",
      url: "https://www.nouvelobs.com/monde/20210904.OBS48231/kais-saied-va-t-il-imposer-un-nouveau-regime-autoritaire-en-tunisie.html" },
    { outlet: "L’Orient-Le Jour", lang: "FR", date: "",
      title: "« Il est plus probable de voir le régime de Kaïs Saïed imploser plutôt que renversé par l’opposition »",
      url: "https://www.lorientlejour.com/article/1332722/-il-est-plus-probable-de-voir-le-regime-de-kais-saied-imploser-plutot-que-renverse-par-lopposition-.html" },
    { outlet: "Rosa Luxemburg Stiftung", by: "Sofian Philip Naceur", date: "2021-09",
      also: [{ label: "rosalux.de", url: "https://www.rosalux.de/en/news/id/44939/tunisias-president-will-not-be-able-to-respond-to-popular-demands" },
             { label: "Deutsch", url: "https://www.rosalux.de/news/id/44936/tunesiens-praesident-wird-die-forderungen-des-volkes-nicht-erfuellen-koennen" }],
      title: "“Tunisia’s President Will Not Be Able to Respond to Popular Demands”",
      url: "https://rosaluxna.org/publications/tunisias-president-will-not-be-able-to-respond-to-popular-demands/" },
    { outlet: "World Politics Review", date: "2019-11-01",
      title: "Will Tunisia’s Popular, Outsider President Be Hobbled by a Divided Parliament?",
      url: "https://www.worldpoliticsreview.com/trend-lines/28307/will-tunisia-s-popular-outsider-president-be-hobbled-by-a-divided-parliament" }
  ],
  videos: [
    { id: "kYTebBhK5OI", outlet: "TRT World · Money Talks", title: "Tunisia presidential candidate released days before election runoff" },
    { id: "BGk1d1O2uu0", outlet: "TRT World · The Newsmakers", title: "Tunisia: New PM, New Era?" },
    { id: "HrV2IqifoNA", outlet: "TRT World · Money Talks", title: "Kais Saied wins Tunisia presidential elections" },
    { id: "8cfCLEHcVJg", outlet: "TRT World · The Newsmakers", title: "Has Tunisia progressed since the Arab Spring?" },
    { id: "sJuaNrsefQA", outlet: "CGTN Africa", title: "Tunisia economic woes" },
    { id: "gm2HPNJXbJ4", outlet: "TRT World Now", title: "Sacked Tunisian PM says he will hand over responsibility" },
    { id: "3HbRpsm7lTw", outlet: "Middle East Institute", title: "The State of Tunisia’s Democratic Transition and the Power and Perils of Consensus Politics" },
    { id: "zqD_k3xzgGQ", outlet: "POMED", title: "Mohamed Dhia Hammami Q&A" },
    { id: "2p1mmuf-A-c", outlet: "POMED", title: "Examining Tunisia’s Political Crisis" },
    { id: "LxQRW7dsNSc", outlet: "Al Jazeera English · Inside Story", title: "Could Tunisia’s political crisis deepen?" },
    { id: "4KSX7oEOxN0", outlet: "Al Jazeera English · Inside Story", title: "How will Tunisia recover from its economic woes?" }
  ],
  podcasts: [
    { outlet: "New Lines Magazine · The Lede", by: "Lydia Wilson", date: "2022-08-18",
      title: "Tunisia’s New Autocrat",
      url: "https://newlinesmag.com/podcast/tunisias-new-autocrat-with-mohamed-dhia-hammami/" },
    { outlet: "KPFA · Voices of the Middle East and North Africa", date: "2021-09-13",
      title: "An update on the political crisis in Tunisia and the Abraham Accords between UAE and Israel",
      url: "https://www.podchaser.com/podcasts/voices-of-the-middle-east-and-627334/episodes/an-update-on-the-political-cri-98192304" },
    { outlet: "KPFA · Voices of the Middle East and North Africa", date: "2021-08-07",
      title: "What’s going on in Tunisia? The pandemic and the economic and political crisis",
      url: "https://www.podchaser.com/podcasts/voices-of-the-middle-east-and-627334/episodes/whats-goin-on-in-tunisia-the-p-96336969",
      also: [{ label: "Status/الوضع, Issue 8.2", url: "https://www.statushour.com/en/Interview/3598" }] },
    { outlet: "KPFA · Voices of the Middle East and North Africa", date: "2019-09-27",
      title: "Presidential elections in Tunisia; democracy movement in Algeria",
      url: "https://www.podchaser.com/podcasts/voices-of-the-middle-east-and-627334/episodes/vomena-sept-27th-2019-presiden-45590134" },
    { outlet: "KPFA · Voices of the Middle East and North Africa", date: "2019-08-30",
      title: "The political landscape in Tunisia and the upcoming presidential elections",
      url: "https://www.podchaser.com/podcasts/voices-of-the-middle-east-and-627334/episodes/vomena-august-30-2019-the-poli-44255523",
      also: [{ label: "Status/الوضع, Issue 6.2", url: "https://www.statushour.com/en/Interview/2422" },
             { label: "Jadaliyya", url: "https://www.jadaliyya.com/Details/40017" }] }
  ],
  writing: [
    { outlet: "Chatham House · Kalam", date: "2025-04-16",
      title: "Is Tunisia really turning East?",
      url: "https://kalam.chathamhouse.org/articles/is-tunisia-really-turning-east/" },
    { outlet: "The Washington Post", by: "with Sharan Grewal", date: "2022-04-26",
      title: "How much popular support does Tunisia’s president really have?",
      url: "https://www.washingtonpost.com/politics/2022/04/26/tunisia-saied-coup-backsliding-democracy/" },
    { outlet: "Jadaliyya", date: "2017-05-30",
      title: "Corruption and Reform in Tunisia: The Dangers of an Elitist Analysis",
      url: "https://www.jadaliyya.com/Details/34323",
      also: [{ label: "Version française", url: "https://www.jadaliyya.com/Details/34368" }] },
    { outlet: "The New Arab", date: "2014-12-15",
      title: "Essebsi and Tunisia: The support of Ben Ali’s elites",
      url: "https://www.newarab.com/analysis/essebsi-and-tunisia-support-ben-alis-elites" },
    { outlet: "The New Arab", date: "2014-12",
      title: "Essebsi and Tunisia: The nostalgia for past glories",
      url: "https://www.newarab.com/analysis/essebsi-and-tunisia-nostalgia-past-glories" },
    { outlet: "openDemocracy", date: "2019-08-08",
      title: "Tunisia: Essebsi and the resurrection of Bourguiba",
      url: "https://www.opendemocracy.net/en/tunisia-essebsi-and-resurrection-bourguiba/" }
  ],
  press: [
    { outlet: "Mediapart", by: "Lilia Blaise", date: "2025-08-21", lang: "FR", title: "En Tunisie, le principal syndicat tente une démonstration de force face à Kaïs Saïed", url: "https://www.mediapart.fr/journal/international/210825/en-tunisie-le-principal-syndicat-tente-une-demonstration-de-force-face-kais-saied" },
    { outlet: "L’altra Tunisia", by: "Alice Passamonti", date: "2022-08-01", lang: "IT", title: "Tunisia, fine del percorso democratico?", url: "https://laltratunisia.it/tunisia-fine-del-percorso-democratico/" },
    { outlet: "Al Jazeera (Arabic)", date: "2021-09-05", lang: "AR", title: "هل يفرض قيس سعيد نظاما استبداديا جديدا في تونس؟", url: "https://www.aljazeera.net/news/2021/9/5/%D9%84%D9%88%D8%A8%D8%B3-%D8%AA%D8%AA%D8%B3%D8%A7%D8%A1%D9%84-%D9%87%D9%84-%D9%8A%D9%81%D8%B1%D8%B6-%D9%82%D9%8A%D8%B3-%D8%B3%D8%B9%D9%8A%D8%AF-%D9%86%D8%B8%D8%A7%D9%85%D9%8B%D8%A7" },
    { outlet: "Qantara.de (DW)", by: "Cathrin Schaer", date: "2023-02-07", title: "Tunisia in turmoil: Will Tunisians rise up against Kais Saied?", url: "https://qantara.de/en/article/tunisia-turmoil-will-tunisians-rise-against-kais-saied" },
    { outlet: "Le Monde", by: "Lilia Blaise", date: "2022-03-29", lang: "FR", title: "En Tunisie, Kaïs Saïed peine à faire participer la population à son projet politique", url: "https://www.lemonde.fr/afrique/article/2022/03/29/en-tunisie-kais-saied-peine-a-faire-participer-la-population-a-son-projet-politique_6119695_3212.html" },
    { outlet: "The New York Times", by: "Vivian Yee", date: "2022-01-03", title: "Pressure Mounts on Tunisia’s President to Salvage the Economy", url: "https://www.nytimes.com/2022/01/03/world/middleeast/tunisia-economy-kais-saied.html" },
    { outlet: "Le Monde", by: "Lilia Blaise", date: "2021-11-18", lang: "FR", title: "En Tunisie, les partisans de Kaïs Saïed cherchent à mobiliser la jeunesse", url: "https://www.lemonde.fr/afrique/article/2021/11/18/en-tunisie-les-partisans-de-kais-saied-cherchent-a-mobiliser-la-jeunesse_6102600_3212.html" },
    { outlet: "Financial Times", by: "Heba Saleh", date: "2021-09-29", title: "Tunisia’s President Faces Backlash after Power Grab", url: "https://www.ft.com/content/ea1ba837-fdce-41a0-a588-350043e3d3b5" },
    { outlet: "The New York Times", by: "Vivian Yee", date: "2021-08-26", title: "Populist Hero or Demagogue: Who Is Tunisia’s President?", url: "https://www.nytimes.com/2021/08/26/world/middleeast/tunisia-president-kais-saied.html" },
    { outlet: "Reuters", by: "Tarek Amara and Angus McDowall", date: "2021-08-08", title: "Tunisian President’s Feud with Party Elites Drove Him to Seize Reins of Power", url: "https://www.reuters.com/world/africa/tunisian-presidents-feud-with-party-elites-drove-him-seize-reins-power-2021-08-08/" },
    { outlet: "Associated Press", by: "Mehdi El-Arem, Aya Batrawy and Lorne Cook", date: "2021-07-30", title: "Tunisia’s turmoil is being watched warily around the globe", url: "https://apnews.com/article/europe-middle-east-africa-business-health-f12f52f782bfee278891d792a6c918c4" },
    { outlet: "The New York Times", by: "Carlotta Gall", date: "2021-07-28", title: "Why Tunisia’s Promise of Democracy Struggles to Bear Fruit", url: "https://www.nytimes.com/2021/07/28/world/africa/tunisia-revolution-democracy.html" },
    { outlet: "Le Monde", by: "Lilia Blaise", date: "2021-07-27", lang: "FR", title: "Kaïs Saïed, l’atypique président tunisien, en lutte contre « les élites politiques »", url: "https://www.lemonde.fr/afrique/article/2021/07/27/kais-saied-l-atypique-president-tunisien-en-lutte-contre-les-elites-politiques_6089653_3212.html" },
    { outlet: "El País", by: "Ricard González", date: "2021-07-27", lang: "ES", title: "Kais Said, presidente de Túnez, el profesor de Derecho que abrazó el populismo", url: "https://elpais.com/internacional/2021-07-27/kais-said-el-profesor-de-derecho-que-abrazo-el-populismo.html" },
    { outlet: "Correio Braziliense", by: "Rodrigo Craveiro", date: "2021-07-27", lang: "PT", title: "Oposição e cientistas políticos veem autogolpe em atitudes do presidente da Tunísia", url: "https://www.correiobraziliense.com.br/mundo/2021/07/4939890-oposicao-e-cientistas-politicos-veem-autogolpe-em-atitudes-do-presidente-da-tunisia.html" },
    { outlet: "Voice of America", by: "Mohammed Yusuf", date: "2021-07-27", title: "Tunisian Democracy Seen as Vulnerable After President Fires PM and Suspends Parliament", url: "https://www.voanews.com/a/africa_tunisian-democracy-seen-vulnerable-after-president-fires-pm-and-suspends-parliament/6208787.html" },
    { outlet: "Christian Science Monitor", by: "Taylor Luck", date: "2021-07-27", title: "‘Coup’ in Tunisia: Why Arab Spring’s Last Light Is Dimming", url: "https://www.csmonitor.com/World/Middle-East/2021/0727/Coup-in-Tunisia-Why-Arab-Spring-s-last-light-is-dimming" },
    { outlet: "TRT World", by: "Elis Gjevori", date: "2021-07-26", title: "Tunisia: Emergence of a ‘Strongman Saviour’ or Leaping into the Unknown?", url: "https://www.trtworld.com/magazine/tunisia-emergence-of-a-strongman-saviour-or-leaping-into-the-unknown-48681" },
    { outlet: "The Washington Post", by: "Siobhán O’Grady and Claire Parker", date: "2021-07-18", title: "Arab Countries Rush Vaccine to Stricken Tunisia in ‘Proxy Battle’ for Influence", url: "https://www.washingtonpost.com/world/middle_east/tunisia-arab-vaccine-diplomacy/2021/07/17/d5bc285a-e3ec-11eb-88c5-4fd6382c47cb_story.html" },
    { outlet: "New Lines Magazine", by: "Francesca Ebel", date: "2021-05-07", title: "The Tunisia Heist", url: "https://newlinesmag.com/reportage/the-tunisia-heist/" },
    { outlet: "The Media Line", by: "Dima Abumaria", date: "2020-12-03", title: "Tunisians Stage Sit-Ins at Vital Industrial Sites, Protesting Ailing Economy", url: "https://themedialine.org/top-stories/tunisians-stage-sit-ins-at-vital-industrial-sites-protesting-ailing-economy/" },
    { outlet: "VICE", by: "Meriem Mahdhi", date: "2021-01-15", title: "Migrants Are Shunning People Smugglers and Going It Alone on TikTok", url: "https://www.vice.com/en/article/epdmkm/migrants-are-shunning-people-smugglers-and-going-it-alone-on-tiktok" },
    { outlet: "The Submarine", by: "Essia Imjed", date: "2020-08-01", lang: "IT", title: "Chi parte dalla Tunisia lo fa perché non ha altra scelta", url: "https://thesubmarine.it/2020/08/01/tunisia-chi-parte-non-ha-scelta/" },
    { outlet: "BloombergQuint", by: "Samer Al-Atrush", date: "2019-09-13", title: "Don’t Call Us Islamist, Says Tunisian Party in Race for Top Job", url: "https://www.bloombergquint.com/politics/don-t-call-us-islamist-says-tunisian-party-in-race-for-top-job" },
    { outlet: "El País", by: "Ricard González", date: "2019-08-11", lang: "ES", title: "Los islamistas tunecinos lanzan su primera batalla por la presidencia", url: "https://elpais.com/internacional/2019/08/10/actualidad/1565449142_974398.html" },
    { outlet: "POLITICO", by: "Emmet Livingstone", date: "2018-10-12", title: "Brussels Casts Pall over Tunisia’s Desert Jewel", url: "https://www.politico.eu/article/brussels-casts-pall-over-tunisias-desert-jewel/" },
    { outlet: "The New York Times", by: "Carlotta Gall and Lilia Blaise", date: "2017-02-06", title: "Tunis Greets an Ottoman-Era History Long Banished by Its Dictators", url: "https://www.nytimes.com/2017/02/06/world/africa/tunis-greets-an-ottoman-era-history-long-banished-by-its-dictators.html" },
    { outlet: "New Internationalist", by: "Hamza Hamouchene", date: "2015-03-01", title: "Desertec: The Renewable Energy Grab?", url: "https://newint.org/features/2015/03/01/desertec-long" }
  ]
};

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
    title: "Gender Informational Inequality in Elite Networks",
    link: "papers.html",
    text: "Presented my information inequality paper, generously funded by the APSA Political Networks section.",
    photos: [
      { src: "assets/img/news/polnet2026-slides.jpg", caption: "Polishing my Beamer slides at the campus bookstore café" },
      { src: "assets/img/news/polnet2026-street.jpg", caption: "Walking through Manchester" },
      { src: "assets/img/news/polnet2026-campus.jpg", caption: "Manchester city centre" },
      { src: "assets/img/news/polnet2026-breakfast.jpg", caption: "Had to try the English breakfast (halal version)" }
    ] },
  { date: "2026-06", dateText: "June 22–23, 2026", event: "Berlin Meeting on the Political Economy of Development (MoPED)", place: "WZB Berlin Social Science Center, Germany",
    title: "Gender Informational Inequality in Elite Networks",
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
    title: "Gender Informational Inequality in Elite Networks",
    link: "papers.html",
    text: "Presented my gender informational inequality paper at the Toulouse Summer School in Quantitative Social Sciences, then stayed for the Workshop on the Political Economy of Autocratic Rule & Democratic Backsliding held right after. It brought together leading scholars of both fields in one place, which rarely happens.",
    photos: [
      { src: "assets/img/news/tse2025-tour.jpg", caption: "Group tour: the history of Toulouse through its architecture" },
      { src: "assets/img/news/tse2025-capitole.jpg", caption: "Place du Capitole, Toulouse" },
      { src: "assets/img/news/tse2025-confit.jpg", caption: "Canard confit, a taste of French cuisine" },
      { src: "assets/img/news/tse2025-avenue.jpg", caption: "A tree-lined avenue in Toulouse" }
    ] },
  { date: "2026-12", dateText: "December 2026", event: "Wesleyan University (online)", place: "Online",
    title: "In the long run ... they're still there",
    link: "papers.html",
    text: "Presented my research on elite persistence.",
    photos: [] },
  { date: "2026-12-08", dateText: "December 8, 2026", event: "AI in Social Science Methodology Conference, AI Lab, SGH Warsaw School of Economics (online)", place: "Online",
    title: "Seeing the Rich from the Sky",
    link: "papers.html",
    text: "Presented how I use machine learning to detect rich neighborhoods, part of my paper “A Democracy Entre-Nous: Upper-Class Vote After Revolution”.",
    photos: [
      { src: "assets/img/news/sgh2026-certificate.jpg", caption: "Certificate of participation, SGH AI Lab", pos: "center 40%" }
    ] },
  { date: "2024-07", dateText: "Summer 2024", event: "ICPSR Summer Program in Quantitative Methods of Social Research", place: "University of Michigan, Ann Arbor",
    title: "ICPSR Summer Program 2024",
    link: "https://www.icpsr.umich.edu/sites/sumprog/",
    text: "Trained in quantitative methods at the ICPSR Summer Program.",
    photos: [
      { src: "assets/img/news/icpsr2024-class.jpg", caption: "In class at the ICPSR Summer Program" },
      { src: "assets/img/news/icpsr2024-selfie.jpg", caption: "On the University of Michigan campus" },
      { src: "assets/img/news/icpsr2024-museum.jpg", caption: "The pterosaur in the atrium of the University of Michigan Museum of Natural History" },
      { src: "assets/img/news/icpsr2024-theatre.jpg", caption: "The State Theatre, Ann Arbor" }
    ] },
  { date: "2023-04", dateText: "April 13–16, 2023", event: "80th MPSA Annual Conference", place: "Chicago, IL",
    title: "Assassination During Transition",
    link: "papers.html",
    text: "",
    photos: [
      { src: "assets/img/news/mpsa2023-badge.jpg", caption: "My badge for the 80th MPSA Annual Conference, Chicago", pos: "center 40%" },
      { src: "assets/img/news/mpsa2023-program.jpg", caption: "The conference program: Politics of Developing Countries section" },
      { src: "assets/img/news/mpsa2023-lobby.jpg", caption: "The Palmer House lobby, where MPSA is usually held" },
      { src: "assets/img/news/mpsa2023-dessert.jpg", caption: "Catching up with college friends over a meal and a great dessert" }
    ] },
  { date: "2021-09", dateText: "September 30 – October 3, 2021", event: "APSA Annual Meeting & Exhibition", place: "Seattle, WA",
    title: "APSA 2021: Promoting Pluralism",
    text: "My first in-person conference after COVID.",
    photos: [
      { src: "assets/img/news/apsa2021-badge.jpg", caption: "My badge for APSA 2021, Seattle" },
      { src: "assets/img/news/apsa2021-convention.jpg", caption: "Washington State Convention Center, Seattle" },
      { src: "assets/img/news/apsa2021-flight.jpg", caption: "Flying into Seattle" }
    ] },
  {"date": "2022-02-02", "dateText": "February 2, 2022", "event": "Centre for Arab and Islamic Studies, Australian National University", "place": "Online", "text": "Spoke at the conference “The Authoritarian Resurgence in the Middle East: Counter-revolutions, Reform and Resistance”.", "photos": []},
  {"date": "2022-06-20", "dateText": "June 20 – July 1, 2022", "event": "Methods training", "place": "Rutgers University, New Brunswick, NJ", "title": "Summer Institute in Computational Social Science (SICSS-Rutgers)", "link": "https://sicss.io/2022/rutgers", "photos": []},
  {"date": "2022-07-14", "dateText": "July 14, 2022", "event": "Sunbelt 2022: International Network for Social Network Analysis Conference", "place": "Cairns, Australia (presented online)", "title": "Power Diversification and Elite Survival", "photos": [], "link": "papers.html", "text": "Presented the elite network data collection for this paper."},
  {"date": "2022-09-15", "dateText": "September 15–18, 2022", "event": "APSA Annual Meeting & Exhibition", "place": "Montréal, Canada", "photos": []},
  {"date": "2022", "event": "Invited talk", "place": "Washington, DC", "title": "American University", "photos": []},
  {"date": "2022", "event": "Invited talk", "place": "Online", "title": "Santa Clara University", "photos": []},
  {"date": "2023-03-09", "dateText": "March 9, 2023", "event": "Violence, Instability, and Peace (VIP) Workshop", "place": "Online", "title": "Assassination During Transition", "link": "papers.html", "photos": [], "text": "Presented an early version of this paper."},
  {"date": "2023-10-16", "dateText": "October 16, 2023", "event": "Invited talk", "place": "Middletown, CT", "title": "Wesleyan University", "photos": []},
  {"date": "2023-10-19", "dateText": "October 19, 2023", "event": "Invited talk", "place": "Storrs, CT", "title": "University of Connecticut", "photos": []},
  {"date": "2023", "event": "Invited talk", "place": "Johannesburg, South Africa", "title": "University of Johannesburg", "photos": []},
  {"date": "2023", "event": "Invited talk", "place": "Claremont, CA", "title": "Scripps College", "photos": []},
  {"date": "2024-04-04", "dateText": "April 4–7, 2024", "event": "MPSA Annual Conference", "place": "Chicago, IL", "title": "81st MPSA Annual Conference", "photos": []},
  {"date": "2024-05-09", "dateText": "May 9, 2024", "event": "Just Research Conference", "place": "Online", "title": "Assassination During Transition", "link": "papers.html", "photos": [{"src": "assets/img/news/justresearch2024-zoom.jpg", "caption": "Presenting online at the Just Research Conference"}], "text": "Presented an early version of this paper, titled “Political Assassination, Elite Cues, and Trust in Civilian and Security Institutions: Quasi-Experiment from Tunisia”."},
  {"date": "2024-09-05", "dateText": "September 5–8, 2024", "event": "APSA Annual Meeting & Exhibition", "place": "Philadelphia, PA", "titles": ["Gender Informational Inequality in Elite Networks", "Can Religious Messaging Reduce Anti-Immigrant Sentiment? Experimental Evidence from Tunisia (with Sharan Grewal)"], "link": "papers.html", "text": "Presented early versions of two papers and joined the roundtable “Field Research and Its Challenges in the MENA Region”.", "photos": [{"src": "assets/img/news/apsa2024-presenting.jpg", "caption": "Presenting my paper on gender informational inequality in elite networks"}, {"src": "assets/img/news/apsa2024-cityhall.jpg", "caption": "Philadelphia City Hall"}, {"src": "assets/img/news/apsa2024-street.jpg", "caption": "View of downtown Philadelphia"}]},
  {"date": "2024-11-11", "dateText": "November 11–16, 2024", "event": "MESA Annual Meeting", "place": "Online", "title": "Assassination During Transition", "link": "papers.html", "text": "Presented an early version of this paper. I also organized, chaired and served as discussant for the panel “Tunisian Politics Beyond and After Exceptionalism”, and chaired the panel “(Post)Colonial Violence”.", "photos": []},
  {"date": "2024-12-14", "dateText": "December 14–20, 2024", "event": "APSA MENA Research Development Workshop", "place": "Kuwait City, Kuwait", "title": "Gender Informational Inequality in Elite Networks", "link": "papers.html", "text": "Presented an early version of this paper as a workshop fellow at the APSA MENA workshop on the politics of identity in the Middle East and North Africa, hosted with the Center for Gulf and Arabian Peninsula Studies at Kuwait University.", "photos": [{"src": "assets/img/news/apsamena2024-campus.jpg", "caption": "At Kuwait University", "pos": "center 70%"}, {"src": "assets/img/news/apsamena2024-badge.jpg", "caption": "Workshop badge"}, {"src": "assets/img/news/apsamena2024-arrival.jpg", "caption": "Arriving in Kuwait"}, {"src": "assets/img/news/apsamena2024-city.jpg", "caption": "Downtown Kuwait City and the Liberation Tower"}]},
  {"date": "2024-11-19", "dateText": "November 19, 2024", "event": "Emerging Methodologists Workshop", "place": "", "title": "Admitted to the 2025 Emerging Methodologists Workshop cohort", "link": "https://sigla.georgetown.domains/emworkshop/", "text": "The Emerging Methodologists Workshop (EMW) is an annual, invitation-only workshop held with the Institute for Qualitative and Multi-Method Research (IQMR) at Syracuse University and funded by the National Science Foundation. Each year, a small cohort of early-career scholars develops new methods for qualitative and multi-method research with feedback from senior faculty mentors. The fellowship allowed me to improve my network sampling methods for elite interviews under the mentorship of Beth Leech.", "photos": []},
  {"date": "2025-02-07", "dateText": "February 7, 2025", "event": "MASE Research Lab Seminar, ESSAIT", "place": "Tunis, Tunisia", "title": "Gender Informational Inequality in Elite Networks", "link": "papers.html", "photos": []},
  {"date": "2025-04-03", "dateText": "April 3–6, 2025", "event": "MPSA Annual Conference", "place": "Chicago, IL", "title": "82nd MPSA Annual Conference", "photos": []},
  {"date": "2025-06-22", "dateText": "June 22, 2025", "event": "Emerging Methodologists Workshop", "place": "Maxwell School, Syracuse University", "title": "Sample Elites: A Network-Based Approach", "photos": [], "link": "papers.html", "text": "Presented an early version of this paper."},
  {"date": "2025-09-11", "dateText": "September 11–14, 2025", "event": "APSA Annual Meeting & Exhibition", "place": "Online", "title": "Gender Informational Inequality in Elite Networks", "link": "papers.html", "text": "Presented an early version of this paper, titled “Gendered Informational Inequality in Elite Networks: Evidence from Tunisia”, took part in the Emerging Methodologists Workshop session “Frontiers in QMMR”, and joined the roundtable “Overcoming Data Scarcity in MENA: New Frontiers and Persistent Challenges”.", "photos": []},
  {"date": "2025-09-26", "dateText": "September 26, 2025", "event": "MASE Research Lab Seminar, ESSAIT", "place": "Tunis, Tunisia", "title": "Post-Colonial Adversarial Contact: Quasi-Experimental Evidence from a France-Algeria Game", "photos": [], "text": "Presented an early version of this paper."},
  {"date": "2025", "event": "Invited talk", "place": "Middletown, CT", "title": "Wesleyan University", "photos": []},
  {"date": "2026-04-16", "dateText": "April 16, 2026", "event": "APSA Virtual Research Group: Aligning Computational Tools for the Political Science Research Lifecycle", "place": "Online", "title": "Agentic Retrieval Models for Elite Network Data Collection: Application to the Israeli Case", "link": "https://eventdata.utdallas.edu/workshops/apsa-workshop-2026/", "photos": []},
  {"date": "2026-05-21", "dateText": "May 20–22, 2026", "event": "Yale FDS Workshop: AI for Social Science Research Methods", "place": "Yale University, New Haven, CT", "title": "Agentic Retrieval Models for Elite Network Data Collection: Application to the Israeli Case", "text": "Presented a poster on using agentic retrieval for network data collection.", "photos": [{"src": "assets/img/news/yalefds2026-poster.jpg", "caption": "With my poster on agentic retrieval for elite network data collection"}, {"src": "assets/img/news/yalefds2026-session.jpg", "caption": "Day 1 of the Yale FDS workshop"}, {"src": "assets/img/news/yalefds2026-view.jpg", "caption": "View from the Kline Tower over campus"}]},
  { date: "", event: "APSA Annual Meeting", title: "Assassination During Transition", photos: [] },
  { date: "", event: "PSRW", title: "Assassination During Transition", photos: [] },
  { date: "2025-03-21", dateText: "March 21, 2025", event: "POMEPS Virtual Research Workshop", place: "Online", title: "Gender Informational Inequality in Elite Networks", link: "papers.html", text: "Presented an early version of this paper.", photos: [] }
];
