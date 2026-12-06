// Site copy, one explicit slot per language.
// - en: the original English texts.
// - hu / sk: original, human-written texts are inserted here verbatim.
//   No machine translation is used anywhere; an empty slot ('') falls back to English.
// Every language has exactly the same keys, in the same order.
const translations = {
  en: {
    // Header, hero & filters
    "nav.projects": "Projects",
    "nav.performances": "Performances",
    "nav.workshop": "Workshops",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.subtitle": "Art collective",
    "hero.creators": "Anikó Mazán & Rokkó Juhász",
    "filter.all": "All",
    "filter.projects": "Projects",
    "filter.performance": "Performance",
    "filter.workshop": "Workshop",
    "group.projects": "Projects",
    "group.workshop": "Workshop",
    "group.performances": "Performances",
    // Not Your Tree
    "notYourTree.addTitle": "Not Your Tree — Atlas",
    "notYourTreeNarrativeP1": "The story began with the rescue of four damaged, presumably trampled seeds from Bodh Gaya, India—from the sacred site where, according to tradition, Buddha attained enlightenment under the <button type=\"button\" class=\"modal-trigger note-trigger\" data-note-open>Pippala / Asvattha tree</button>. In Búbánatvölgy, we initiated the growth of the seeds using AI protocols. Growth was supported by sterile molehill soil and controlled micro-ventilation. Through this integration of artificial intelligence, 119 sacred figs (Ficus religiosa) germinated; they are not inhabitants of pristine, wild nature, but techno-organic hybrids.",
    "notYourTreeNarrativeP2": "We must accept that this tree—with its own distinct temporal rhythm and singular needs—is an organic part of a shared ecosystem and an autonomous node of an abstract, conceptual network. Ultimately, you must accept that this is Not Your Tree. Our project does not seek a buyer, a master, or an owner; instead, it looks for a caretaker—a partner in a deeply reciprocal relationship.",
    "notYourTreeFormPrompt": "You can request your own sacred tree by filling out the Google Form:",
    "notYourTreeFollow": "Follow the project on Facebook:",
    "notYourTreeOpenHint": "Click to view larger",
    "notYourTree.title": "Not Your Tree",
    "notYourTreeP1": "Not Your Tree is a convergence of places, destinies, and lives mapped onto a single, living landscape. Each node is a place where, alongside the tending of the earth, stories are born to be shared with one another. Saplings of the same <button type=\"button\" class=\"note-trigger\" data-note-open>Bodhi tree</button> shape our lives to be fuller, warmer, and more welcoming.",
    "notYourTreeP2": "These nodes are imprints: a planted tree, a photograph, a sound recording, or a salvaged story. Mementos of a simple truth—that nothing belongs to us, it is merely our shared heritage.",
    "notYourTreeMapLoading": "Loading map…",
    "notYourTreeMapExpand": "Expand map",
    "notYourTreeStatsNodes": "active nodes",
    "notYourTreeStatsOngoing": "ongoing",
    "notYourTreeNoteClose": "Close note",
    "notYourTreeNoteTitle": "Pippala / Asvattha",
    "notYourTreeNoteP1": "When Gautama Siddhartha sat down by the trunk of this tree in 528 BCE, he sat within a radical, nameless space of sheer existence. There was no such thing as a \"Bodhi tree,\" nor a \"Ficus religiosa.\"",
    "notYourTreeNoteP2": "Language and history are retrospective deceptions: the tree was named after the enlightenment (bodhi) only after the human ritual performed upon it, and it was not until 2300 years later that Western botany forced its Latin taxonomical classification upon it. Language here is nothing more than an afterthought—a semiotic tagging, a code stamped onto it post-factum.",
    "notYourTreeNoteP3": "By utilizing the original Pippala / Asvattha designation as the point of departure for our project, we overwrite this human labeling. We step back into the void that preceded the naming—the zero-point where the plant was not yet a victim of human symbol-manufacturing and datafication. The 119 techno-organic hybrids of Búbánatvölgy do not replicate the illusion of sacred history; rather, they activate the structural glitch slipped into the source code, transmuting it into a living presence.",
    // Tourism Art
    "tourismTitle": "Tourism Art",
    "tourismBody": "In the interpretation of the errormii project, tourism-art is not merely the aesthetic recycling of sights, but a radical, ritual intervention that transforms the empty spaces of tourist consumption into a laboratory of “cosmonomadic” presence. This approach replaces spectacular emptiness with ritual weight, where art itself becomes the deconstructed moment: a digital and physical craquelure in which the monumental weight of history and the fragile, often absurd mimetics of human existence fuse into a single, medium-independent thought.",
    "tourismMeta": "Ongoing | 2025 – present",
    // Shared labels
    "openGallery": "Click to view gallery",
    "clickLarger": "Click to view larger",
    // Workshop
    "workshop.shanghai": "Shanghai, China",
    "workshop.viewGallery": "Click to view gallery",
    "workshop.jingdezhen": "Jingdezhen, China",
    "workshop.fuzhou": "Fuzhou, China",
    "workshop.trencin": "Trenčín, Slovakia",
    "workshop.instagramView": "View this post on Instagram",
    "workshop.instagramOpen": "Open on Instagram ↗",
    // Performance: 米 (Rice Performance)
    "riceTitle": "米",
    "riceMeta": "21st Open Performance Art Festival · Shanghai · 2025.10.27 · Curator: Chen Jin",
    "riceIntro": "The performance is an improvisational response to the relative value of time, explored through the perspectives of two artists.",
    "riceP1": "Anikó sits at a table, attempting to untangle a ball of thread and wrap it around her hand. The gesture of winding represents cyclicality, a restitution for errors, and simultaneously serves as a rational, measurable element within the performance. In the context of the auction hammer, this act takes on an administrative quality, evoking associations with legal and institutional structures. The static posture emphasizes the significance of these subtle gestures, while incorporating the feminine principle—traditional female practices (such as embroidery) and the experience of inner, subjective time.",
    "riceP2": "In contrast, Rokko’s presence in the space is dynamic. First, he activates a video loop that runs throughout the performance, showcasing an earlier collaborative work. He then spreads a white canvas over the black floor, places a clock upon it, and starts it. The simultaneous initiation of the clock and Rokkó’s movements creates a shared temporal field—the action itself defines time.",
    "riceP3": "The next element Rokko introduces is a measuring tape pulled from his mouth. With this gesture, he incorporates both the surrounding environment and the physical architecture of the body, spanning its external and internal aspects. His movements convey that time is not absolute but relative, defined strictly through action and measurement. Historical, social, and technical structures—symbolized by the measuring tools—determine how time and space are perceived and administered.",
    "riceP4": "As a final visible gesture, Rokko draws a curtain, leaving the clock outside while the sound remains within. Separating visual information (the clock) from audible information (the ticking) signals a division between visible and perceptible time. Ultimately, he removes the sound-producing element from the space behind the curtain. The black clothing and minimalist environment suppress personal traits, thereby foregrounding the bodily movements and the objects used. These actions render the measurable, relative dimension of time visible.",
    "riceP5": "The hammer strikes executed by Anikó—performed after each unit of unwound thread—serve as an auditory reinforcement of the material and quantifiable dimension of time.",
    // Performance: GIVE & TAKE
    "giveTakeCardLabel": "Give & Take performance — press Enter or Space to open image gallery",
    "giveTakeTitle": "GIVE & TAKE",
    "giveTakeMeta": "TAI Gallery, Shanghai · The 8th Cement Park Live Art Festival · December 23, 2025 · approx. 33 min",
    "giveTakeP1": "The central element of our performance—two 19th-century, Ming-style Chinese hardwood chairs from the Qing dynasty—carries dense layers of meaning. According to its original function as seating for officials, mandarins, and scholars (nanguanmaoyi, or \"southern official's hat chair\"), it legitimized the rigid order, hierarchical discipline, and intellectual authority of Confucian society. For us, this chair is a historical relic whose sacrifice constitutes a conscious, boundary-crossing gesture.",
    "giveTakeP2": "Our black-and-white attire, along with the two varieties of rice (black and white) scattered across the space and subsequently onto the surface of the dark wooden table, evokes classical Eastern dualism (yin and yang), as well as the duality of sustenance and economic value. The sea of rice covering the table transforms into an experimental field, where the Sisyphean movements of sorting rice embody the impossible ethical imperative of care, restoration, and creating order within a disintegrating system.",
    "giveTakeP3": "The two bodies seated on either side of the composition are isolated. One of our faces is covered by a stark industrial gas mask—acting as a biopolitical necessity for survival in a poisoned, dystopian environment—while the other's head is wrapped in a long mesh of black cotton yarn, becoming a physical sculpture of communicative incapacity, mental confinement, and fragmented identity. Swinging solitarily at head height between us, a fragile glass globe forms the gravitational center of the space. While the globe oscillates as a metaphor for the planet's vulnerability, Rokko uses an electric engraver to etch the word \"ERROR\" onto its surface. This error is not a fixable software glitch, but the irreversible, material condition of existence in the Anthropocene era.",
    "giveTakeP4": "Black handsaws tied to our legs with red rope—bearing the inscriptions \"Give\" and \"Take\" on their blades—raise the ambiguity of social interactions, economic exchange, and exploitation. Because the tools are fastened to our legs, movement itself becomes a destructive potential: our mere existence is inherently an intervention into the surrounding structures.",
    "giveTakeP5": "The defining turning point of the performance—recorded by the present, documenting, and participating viewers in the space—is when the audience itself saws the chairs apart. In this collaboration, the viewer gives (Give) their strength and cooperation while taking (Take) the physical integrity of the object, receiving a spiritual-aesthetic experience in return. The spectator thus becomes a complicit sculptor, sawing away with their own hands the cultural and political foundation upon which society—and we ourselves—sit.",
    "giveTakeP6": "Here we capture the deepest ontological paradox of the action, destructive genesis: the performance reaches fulfillment not in the preservation of the object, but in its cessation and sacrifice. For a living contemporary artwork to be born, the antique chair representing a closed past must be reduced to raw material, to sawdust. Following the \"death\" of the object, the pieces collected by the audience and signed by us become relics. This gesture is the privatization of responsibility, in which the viewer takes home a physical splinter of collective collapse as a permanent memento of the system's fragility.",
    "giveTakeP7": "The conclusion of the performance is a slow return from complete isolation, which reinterprets the entire process of destruction through an unexpected turn. After removing the gas mask, the constricting yarn, and the swimming cap, our faces are revealed; then, in a silent gesture, we each remove a small vial filled with water from our mouths. This act condenses the metaphysics of hope and survival: we have preserved water—the purest, most precious substance of life—within our own bodies, in our muteness, at the cost of great physical endurance even amid chaos and destruction. When we place the vials before us on the table, amidst the ruins and scattered rice, the possibility of a new beginning emerges at the site of devastation. Our final, quiet withdrawal to the starting point seals the dignity of individual accountability and the ethos of silent survival.",
    // Performance: Trace
    "traceTitle": "2025 | Trace",
    "traceMeta": "DERA ART Community · Varanasi",
    "traceP1": "The performance Trace, set within the crumbling walls of the DERA ART Community in Varanasi, is a material manifestation of human presence and memory. The artistic action begins with a spatial ritual: Anikó Mazán and Rokko Juhász enter two separate, dilapidated rooms, bridging the boundaries of former walls and private domestic units. This entry defines the spatiotemporal framework of the performance.",
    "traceP2": "Upon arriving in the shared space, the artists switch on their headlamps; their cold light amidst the darkening ruins provides a focal point of rationality and pure attention. This is followed by simultaneous actions: Anikó removes her shoes and begins to unroll thirty meters of tulle, establishing a direct connection with the ruined ground through her barefoot stride. Concurrently, Rokko places a massive iron nail in his mouth and begins to wind a long white thread onto it, while tracing the sign of infinity (lemniscate) in the air with his hands. This internal compression (the formation of the thread-heart in the mouth) and external expansion (the unfolding of the tulle) generate the fundamental tension of the performance.",
    // Performance: Days of War
    "daysTitle": "2026 | Days of War (3-in-1 Performance)",
    "daysMeta": "Fuzhou, China · Abandoned industrial site",
    "daysP1": "This performance examines the unprocessable trauma of war through two parallel yet intertwined narratives. Anikó Mazán acts as the “Chronicler”: in a ritual practice spanning four years, she daily documents the time elapsed since the war began. Dressed in pyjamas and a gas mask, she marks the number 3987 amidst shattered ink bottles, symbolizing the fragility of existence and the horror of statistics.",
    "daysP2": "Rokko Juhász acts as the “Reactor”: dressed in a suit, he initially mimics conflict with aggressive gestures (shooting rubber bands), then becomes a carrier of destruction by binding industrial debris found on-site to his legs. Under the accumulating physical burden, he eventually becomes immobilized.",
    "daysP3": "The fusion of these two actions gives birth to a tertiary meaning: war as collective paralysis. When abstract time-keeping (numbers) meets physical crippling (weight), the process culminates in a shared, silent freeze. The empty vial pulled from the mouth serves as a metaphor for unspeakable trauma and ultimate emptiness.",
    "daysReadMore": "Read more about the performance and the festival here",
    // About
    "about.title": "About",
    "principles.title": "Error 米 mii principles",
    "principle.time": "Time Deconstruction",
    "principle.timeText": "The core axis of our performances centers around time and the fragility of human memory. Through ritualistic actions (utilizing temporal instruments and threads), we untie the knots of linear time, confronting the spectator with transience.",
    "principle.space": "Space and Measure (Site-Specificity)",
    "principle.spaceText": "Our works are invariably site-specific. We do not merely utilize space; we account for its history, cultural embeddedness, and geopolitical networks, treating global locations as “energetic anchors.”",
    "principle.participation": "Participation and Collective Body",
    "principle.participationText": "Characterizing both our performances and workshops, spectators transition from passive observers into active participants and fragile co-creators through the gestures of gifting and sharing (the collective “mi”).",
    "principle.digital": "Digital Presence as a Dysfunctional Monument",
    "principle.digitalText": "Our digital interfaces (website, social media) function not as traditional portfolios, but as functionless digital monuments modeling code vulnerability and semiotic entropy.",
    "principle.error": "Error and Humor as Productive Indices",
    "principle.errorText": "System error serves as our primary generative catalyst. Through visual humor and paradoxes, the system chuckles at its own crash, setting a philosophical trap for the illusion of perfection.",
    "principle.ai": "Artificial Intelligence and Technological Experimentation",
    "principle.aiText": "We are not merely users of AI and digital tools, but active experimenters; the algorithm operates within us as a digital agent and co-creator, blurring the boundary between human intent and algorithmic interpretation.",
    "bio.title": "Bio",
    "bio.intro": "errormii is an interdisciplinary artistic collaboration established in 2025 by Anikó Mazán and Rokko Juhász. Operating as a cosmonomad laboratory, their practice synthesizes decades of performance heritage with contemporary research into glitch aesthetics, media philosophy, and relational art.",
    "artist.aniko.title": "Anikó Mazán (b. 1995, Slovakia)",
    "artist.aniko.text1": "Anikó Mazán is a Slovak-Hungarian visual artist and art teacher living and working between Slovakia and Hungary. She graduated from the Hungarian University of Fine Arts in Budapest with a degree in Painting in 2022, followed by a degree in Visual Arts Education in 2023.",
    "artist.aniko.text2": "Her practice moves across painting, installation, research-based projects, and live performance. In her work, she investigates the intersections of time, memory, landscape, and human intervention, frequently synthesizing strict systemic frameworks with organic, ephemeral materials such as natural plant pigments, chemical filter paper, and charcoal. Her ongoing long-term projects include Dies Belli 1 and Textura temporaris et statii, which reflect on contemporary geopolitical conflicts through conceptual and digital forms, alongside ecological research into the plant systems of the Danube region.",
    "artist.aniko.text3": "She is a member of the InSitu artist collective. She regularly participates in international exhibitions, symposiums, and performance art festivals.",
    "artist.rokko.name": "Rokko Juhász",
    "artist.rokko.years": "(b. 1963, Slovakia)",
    "artist.rokko.text": "Rokko Juhász is a prominent performance artist, poet, writer, and cultural instigator based in Esztergom, Hungary. Since 1988, he has been a defining figure in the global performance art scene, executing hundreds of performances across 54 countries and five continents. His practice is rooted in site-specific performance, social interventions, and long-term ephemeral projects that challenge the boundaries between public space and private narrative.",
    "artist.rokko.text2": "As a leading educator, Juhász has conducted specialized workshops and university courses since 2009, fostering the next generation of performance artists in diverse cultural contexts, including Chile, Israel, China, Hong Kong, India, and throughout Europe. Between 1987 and 2007, he led Studio Erté (International Multimedia Art Organizing Company). Under the banner of Transart Communication, he helmed 37 editions of international multimedia and performance art festivals and conferences. In 2000, he co-initiated the Kassák Center for Intermedia Creativity. He has published seven volumes of poetry and two biographical travelogues, including his recent monograph, The Life of a Performer II (2024).",
    // Contact
    "contact.title": "Contact",
    "contact.subtitle": "Collaborations, exhibitions, press and everything in between.",
    "contact.email": "Email",
    "contact.instagram": "Instagram",
    // Footer
    "footer.byline": "Anikó Mazán & Rokko Juhász — SK / HU",
    // Map & dialogs
    "modal.back": "Back",
    "map.reset": "Show all locations",
    "map.openLink": "Open map ↗",
    "map.fallback": "The interactive map could not load. Check your internet connection, or open the site with VS Code Live Server. The locations are listed below.",
    "map.tiles": "The map tiles could not load. Check your internet connection and open the site through a local server (for example VS Code Live Server) instead of double-clicking the file.",
    "map.node.bekes.name": "Békés (Nagyrét tanya), Hungary",
    "map.node.bekes.caption": "Nagyrét tanya, Békés, Hungary",
    "map.node.bubanatvolgy.name": "Búbánatvölgy, Hungary",
    "map.node.bubanatvolgy.caption": "Here sprouted the saplings",
    // Performance: Kala-Sutra
    "kalaTitle": "Kala-Sutra",
    "kalaBody": "The performance explores the social body at the threshold of subjective time and material decay. The 40-meter tensioned axis between the 30-year-old female and the 62-year-old male agent serves as a physical manifestation of generational transfer; the shared rope loop secured at their waists visualizes ontological interdependence. With ritualistic slowness, the participants strip off 10 white shirts each, suspending them onto the rope stretched between the two poles. Following the slow, horizontal transfer of the garments, the artists don each other’s discarded shirts, performing a radical gesture of somatic empathy and identity exchange: the physical appropriation of the “other’s” experiential skin. The layers of turmeric-impregnated plaster on their trousers disintegrate through the continuous erosion of time, rendering the body a vessel for impermanence and inheritance."
  },
  hu: {
    // Header, hero & filters
    "nav.projects": "Projektek",
    "nav.performances": "Performanszok",
    "nav.workshop": "Workshopok",
    "nav.about": "Rólunk",
    "nav.contact": "Kapcsolat",
    "hero.subtitle": "Művészeti kollektíva",
    "hero.creators": "Mazán Anikó & Juhász Rokko",
    "filter.all": "",
    "filter.projects": "Projektek",
    "filter.performance": "",
    "filter.workshop": "",
    "group.projects": "Projektek",
    "group.workshop": "Workshop",
    "group.performances": "",
    // Not Your Tree
    "notYourTree.addTitle": "Not Your Tree (Nem a te fád)",
    "notYourTreeNarrativeP1": "A narratíva négy sérült, vélhetően megtaposott mag kimentésével kezdődött az indiai Bodh Gayából – arról a szent helyről, ahol a hagyomány szerint Buddha elérte a megvilágosodást a <button type=\"button\" class=\"modal-trigger note-trigger\" data-note-open>Pippala / Asvattha fa</button> alatt. Búbánatvölgyi laboratóriumunkban AI-protokollok felhasználásával indítottuk el a magokat a manifesztáció útján. A\nnövekedési mátrixot steril vakondtúrás-föld és szabályozott mikroventiláció segítette. A mesterséges intelligencia ezen integrációján keresztül 119 szent füge (Ficus religiosa) fogant meg; ők nem az érintetlen, vad természet lakói, hanem techno- organikus hibridek.",
    "notYourTreeNarrativeP2": "El kell fogadnunk, hogy ez a fa – a maga sajátos temporális ritmusával és szinguláris igényeivel – egy közös ökoszisztéma szerves része, és egy absztrakt, konceptuális hálózat autonóm csomópontja. Végső soron el kell fogadnod, hogy ez Nem a te fád\n(Not Your Tree). Projektünk nem vevőt, mestert vagy tulajdonost keres; ehelyett egy gondozót – egy partnert egy aszimmetrikus, mégis mélyen kölcsönös kapcsolatban.",
    "notYourTreeFormPrompt": "Itt igényelheted a saját pippala-fádat a Google Form kitöltésével:",
    "notYourTreeFollow": "",
    "notYourTreeOpenHint": "",
    "notYourTree.title": "Not Your Tree (Nem a te fád)",
    "notYourTreeP1": "Egy Európa-szerte növekvő környezeti hálózati projekt.\nA Nem a te fád helyeket, embereket és növényeket kapcsol össze egy élő térképpé.",
    "notYourTreeP2": "Minden csomópont egy olyan helyszín, ahová egy fát, fotót, hangfelvételt vagy egy történetet juttattunk – emlékeztetőül arra, hogy semmi, amit növesztünk, nem tartozik igazán csak hozzánk.",
    "notYourTreeMapLoading": "",
    "notYourTreeMapExpand": "",
    "notYourTreeStatsNodes": "",
    "notYourTreeStatsOngoing": "",
    "notYourTreeNoteClose": "",
    "notYourTreeNoteTitle": "",
    "notYourTreeNoteP1": "",
    "notYourTreeNoteP2": "",
    "notYourTreeNoteP3": "",
    // Tourism Art
    "tourismTitle": "Tourism Art (Turizmus-művészet)",
    "tourismBody": "Az errormii projekt értelmezésében a turizmus-művészet nem csupán a látványosságok esztétikai újrahasznosítása, hanem egy radikális, rituális intervenció, amelyben a turisták által fogyasztott tereket a „kozmonomád” jelenlét laboratóriumává alakítjuk át. Ez a megközelítés a látványos ürességet rituális súllyal\nhelyettesíti, ahol maga a művészet válik dekonstruált momentummá: egy digitális és fizikai krakelázzá (craquelure), amelyben a történelem monumentális súlya és az\nemberi létezés törékeny, gyakran abszurd mimézise egyetlen, médiumfüggetlen gondolattá olvad össze.",
    "tourismMeta": "Folyamatban | 2025 – jelen",
    // Shared labels
    "openGallery": "",
    "clickLarger": "",
    // Workshop
    "workshop.shanghai": "",
    "workshop.viewGallery": "",
    "workshop.jingdezhen": "",
    "workshop.fuzhou": "",
    "workshop.trencin": "",
    "workshop.instagramView": "",
    "workshop.instagramOpen": "",
    // Performance: 米 (Rice Performance)
    "riceTitle": "米 (Rizs-performance)",
    "riceMeta": "21. Open Art Platform Festival · Sanghaj · 2025.10.27 · Kurátor: Chen Jin",
    "riceIntro": "A performance egy improvizációs reflexió az idő relatív értékére, két művész perspektíváján keresztül vizsgálva.",
    "riceP1": "Anikó egy asztalnál ül, megpróbál kibogozni egy fonalgombolyagot, és a kezére tekerni azt. A feltekerés gesztusa a ciklikusságot, a hibák jóvátételét (restitúcióját) képviseli, és egyúttal racionális, mérhető elemként szolgál a performatív térben. Az aukciós kalapács kontextusában ez a cselekvés adminisztratív jelleget ölt, jogi és intézményi struktúrák asszociációit idézve fel. A statikus testhelyzet kiemeli e finom gesztusok jelentőségét, miközben integrálja a női elvet – a tradicionális női gyakorlatokat (például a hímzést) és a belső, szubjektív idő megélését.",
    "riceP2": "Ezzel szemben Rokko jelenléte a térben dinamikus. Elsőként aktivál egy videóloopot, amely a performance egésze alatt fut, egy korábbi együttműködést bemutatva. Ezután egy fehér vásznat terít a fekete padlóra, elhelyez rajta egy órát, és elindítja azt. Az óra és Rokko mozgásának szimultán indítása egy közös temporális mezőt hoz létre – maga az akció definiálja az időt.",
    "riceP3": "A következő elem, amelyet Rokko bevezet, a szájából kihúzott mérőszalag. Ezzel a gesztussal a környező teret és a test fizikai architektúráját egyaránt beemeli, átívelve annak külső és belső aspektusait. Mozdulatai azt közvetítik, hogy az idő nem abszolút, hanem relatív, szigorúan az akció és a mérés által meghatározott. A történelmi, társadalmi és technikai struktúrák – amelyeket a mérőeszközök szimbolizálnak – határozzák meg az idő és a tér észlelését és adminisztrációját.",
    "riceP4": "Végső látható gesztusként Rokko elhúz egy függönyt, az órát kívül hagyva, miközben a hang belül marad. A vizuális információ (az óra) és az auditív információ (a ketyegés) szétválasztása a látható és az érzékelhető idő közötti hasadást jelzi.\nVégül a hangképző elemet is eltávolítja a függöny mögötti térből. A fekete ruházat és a minimalista környezet elnyomja a személyes jegyeket, ezáltal a testi mozdulatokat\nés a használt objektumokat helyezi előtérbe. Ezek az akciók az idő mérhető, relatív dimenzióját teszik láthatóvá.",
    "riceP5": "Az Anikó által – a letekert fonal minden egyes egysége után – végrehajtott kalapácsütések az idő materiális és kvantifikálható (számszerűsíthető) dimenziójának auditív megerősítéseként szolgálnak.",
    // Performance: GIVE & TAKE
    "giveTakeCardLabel": "",
    "giveTakeTitle": "2025 | Give-Take (Adni-Venni)",
    "giveTakeMeta": "TAI Gallery, Sanghaj · A 8. Cement Park Live Art Fesztivál · 2025. december 23. ·\nkb. 33 perc",
    "giveTakeP1": "Anikó Mazán és Rokko Juhász közös performatív akciója a kortárs akcióművészet erejével reflektál a civilizációs rend felbomlására és az egyéni felelősségre. A white cube galériakörnyezet steril, „nullponti” állapota felerősíti az objektumok szakrális\njellegét, a teret a társadalmi struktúrák vizsgálatának klinikai laboratóriumáváalakítva. A rítus középpontjában egy szimbolikus transzformáció áll: egy antik, 19. századi kínai keményfa fotel – a hatalom, a tudós elit és a történelmi kontinuitás trónusának – feláldozása.",
    "giveTakeP2": "",
    "giveTakeP3": "",
    "giveTakeP4": "",
    "giveTakeP5": "",
    "giveTakeP6": "",
    "giveTakeP7": "",
    // Performance: Trace
    "traceTitle": "2026 | Trace (Nyom)",
    "traceMeta": "DERA ART Community · Varanasi",
    "traceP1": "A Trace című performance, amely a varanasii DERA ART Community omladozó falai között játszódik, az emberi jelenlét és emlékezet materiális manifesztációja. A művészeti akció egy térbeli rituáléval kezdődik: Mazán Anikó és Juhász Rokko két\nkülönálló, romos szobába lép be, áthidalva a korábbi falak és a privát lakóegységek határait. Ez a belépés határozza meg a performance téridő-keretét.",
    "traceP2": "A közös térbe érkezve a művészek bekapcsolják fejlámpáikat; azok hideg fénye a sötétedő romok között a racionalitás és a tiszta figyelem fókuszpontját adja. Ezt szimultán akciók követik: Anikó leveszi a cipőjét, és elkezd kigördíteni harminc méter\ntüllt, mezítlábas lépteivel közvetlen kapcsolatot létesítve a romos talajjal. Ezzel párhuzamosan Rokko egy vaskos vasszeget vesz a szájába, és elkezd egy hosszú, fehér fonalat tekerni rá, miközben kezeivel a végtelen jelét (lemniszkáta) rajzolja le a levegőben. Ez a belső sűrűsödés (a szájban képződő fonalszív) és a külső tágulás (a tüll kibontakozása) generálja a performance alapvető feszültségét.",
    // Performance: Days of War
    "daysTitle": "2026 | Days of War / A háború napjai (3-az-1-ben Performance)",
    "daysMeta": "Fuzhou, Kína · Elhagyott ipari létesítmény",
    "daysP1": "Ez a performance a háború feldolgozhatatlan traumáját vizsgálja két párhuzamos, mégis egymásba fonódó narratíván keresztül. Mazán Anikó a „Krónikás” szerepét tölti be: egy négy évet átívelő rituális gyakorlatban naponta dokumentálja a háború kezdete óta eltelt időt. Pizsamában és gázálarcban, összetört tintásüvegek között rögzíti a 1389-es számot, szimbolizálva a létezés törékenységét és a statisztikák borzalmát.",
    "daysP2": "Juhász Rokko a „Reaktor”-ként lép fel: öltönyben, kezdetben agresszív gesztusokkal (gumiszalagok kilövésével) imitálja a konfliktust, majd a pusztítás hordozójává válik azáltal, hogy a helyszínen talált ipari törmeléket a lábára kötözi. A felhalmozódó\nfizikai teher alatt végül mozdulatlanná válik.",
    "daysP3": "E két akció fúziója egy terciális (harmadlagos) jelentést szül: a háborút mint kollektív bénultságot. Amikor az absztrakt időmérés (számok) találkozik a fizikai megnyomorítással (súly), a folyamat egy közös, néma megdermedésben kulminál. A szájból kihúzott üres ampulla a kimondhatatlan trauma és a végső üresség metaforájaként szolgál.",
    "daysReadMore": "",
    // About
    "about.title": "Rólunk",
    "principles.title": "Error 米 mii alapelvek",
    "principle.time": "Idő-dekonstrukció (Time Deconstruction)",
    "principle.timeText": "Performanszaink magja az\nidő és az emberi emlékezet törékenysége körül mozog. Rituális akciókon\nkeresztül (időmérő eszközök és fonalak használatával) kibogozzuk a lineáris\nidő csomóit, szembesítve a nézőt a mulandósággal.",
    "principle.space": "Tér és Mérték / Helyspecifikusság (Site-Specificity)",
    "principle.spaceText": "Munkáink\nkivétel nélkül helyspecifikusak. A teret nem csupán passzívan használjuk;\nszámot vetünk annak történelmével, kulturális beágyazottságával és\ngeopolitikai hálózataival, a globális lokációkat „energetikai horgonyokként”\nkezelve.",
    "principle.participation": "Participáció és Kollektív Test",
    "principle.participationText": "Mind a performanszainkra, mind a\nworkshopjainkra jellemző, hogy a nézők a passzív megfigyelő státuszból aktív\nrésztvevőkké és törékeny társteremtőkké lényegülnek át az ajándékozás és a\nmegosztás gesztusai által (a kollektív „mi”).",
    "principle.digital": "Digitális jelenlét mint diszfunkcionális monumentum",
    "principle.digitalText": "Digitális\nfelületeink (weboldal, közösségi média) nem hagyományos portfólióként\nműködnek, hanem funkciótlan digitális monumentumokként, amelyek a kód\nsebezhetőségét és a szemiotikai entrópiát modellezik.",
    "principle.error": "Hiba és Humor mint produktív indexek",
    "principle.errorText": "A rendszerhiba (error)\nelsődleges generatív katalizátorként szolgál. A vizuális humor és a\nparadoxonok révén a rendszer elmosolyodik saját összeomlásán, filozófiai\ncsapdát állítva a tökéletesség illúziójának.",
    "principle.ai": "Mesterséges Intelligencia és Technológiai Kísérlet",
    "principle.aiText": "Nem pusztán felhasználói vagyunk az AI és a digitális eszközöknek, hanem aktív kísérletezők. Projektjeinkben a humán szándék és az algoritmikus interpretáció viszonyát vizsgáljuk.",
    "bio.title": "Bio",
    "bio.intro": "Az errormii egy interdiszciplináris művészeti együttműködés, amelyet 2025-ben alapított Mazán Anikó és Juhász Rokko. Kozmonomád laboratóriumként működő gyakorlatuk a performance-örökség évtizedeit szintetizálja a glitch-esztétika, a médiafilozófia és a relációs művészet kortárs kutatásaival.",
    "artist.aniko.title": "Mazán Anikó (szül. 1995, Szlovákia)",
    "artist.aniko.text1": "Mazán Anikó képzőművész és művészetpedagógus. 2022-ben diplomázott festőművész szakon a Magyar Képzőművészeti Egyetemen, Budapesten.",
    "artist.aniko.text2": "Gyakorlata fluidan navigál a festészet, az installáció, a kutatásalapú (research-based) projektek és a performance között, gyakran vizsgálva az időt, az\nemlékezetet, valamint a táj és az emberi intervenció kapcsolatát. Folyamatban lévő munkái közé tartoznak a Dies Belli 1 és Dies Belli 2 elnevezésű hosszú távú projektek, amelyek konceptuális és digitális formátumokon keresztül kritikusan reflektálnak a kortárs geopolitikai konfliktusokra. Ökológiai kutatási projekteket is fejleszt a Duna-régió növényi rendszereihez kapcsolódóan.",
    "artist.aniko.text3": "Mazán az InSitu művészkollektíva tagja, aktív résztvevője nemzetközi kiállításoknak, együttműködéseknek és performance-fesztiváloknak.",
    "artist.rokko.name": "Juhász Rokko",
    "artist.rokko.years": "(szül. 1963, Szlovákia)",
    "artist.rokko.text": "Juhász Rokko elismert performance-művész, költő, író és kulturális szervező. 1988 óta a globális akcióművészeti szcéna meghatározó alakja, több száz performance-t mutatott be 54 országban és öt kontinensen. Gyakorlata a helyspecifikus performance-ban, a szociális intervenciókban és az olyan hosszú távú, efemér projektekben gyökerezik, amelyek megkérdőjelezik a nyilvános tér és a magánnarratíva közötti határokat.",
    "artist.rokko.text2": "2009 óta világszerte vezet specializált workshopokat és egyetemi kurzusokat, formálva a performance-művészek következő generációját külünböző kulturális kontextusokban, többek között Chilében, Izraelben, Kínában, Hongkongban, Indiában és Európa-szerte. 1987 és 2007 között a Stúdió Erté (Nemzetközi Multimédia-művészeti Szervező Társaság) vezetője volt. Transart Communication névem 37 alkalommal irányított nemzetközi multimédia- és akcióművészeti fesztiválokat, konferenciákat. 2000-ben társalapítója volt a Kassák Intermediális Kreativitás Központnak. Hét verseskötetet és két életrajzi útinaplót publikált, köztük legutóbbi monográfiáját, a The Life of a Performer II-t (2024).",
    // Contact
    "contact.title": "",
    "contact.subtitle": "",
    "contact.email": "",
    "contact.instagram": "",
    // Footer
    "footer.byline": "",
    // Map & dialogs
    "modal.back": "",
    "map.reset": "",
    "map.openLink": "",
    "map.fallback": "",
    "map.tiles": "",
    "map.node.bekes.name": "",
    "map.node.bekes.caption": "",
    "map.node.bubanatvolgy.name": "",
    "map.node.bubanatvolgy.caption": "",
    // Performance: Kala-Sutra
    "kalaTitle": "2026 | Kala-Sutra",
    "kalaBody": "A performance a szociális testet vizsgálja a szubjektív idő és a materiális bomlás küszöbén. A 30 éves női és a 62 éves férfi ágens között feszülő 40 méteres tengely a generációs transzfer fizikai manifesztációjaként szolgál; a derekukra rögzített\nközös kötéshurok az ontológiai egymásrautaltságot vizualizálja. Rituális lassúsággal a résztvevők egyenként 10 fehér inget vetnek le, és akasztanak a két pólus között kifeszített kötélre. A ruhák lassú, horizontális transzferét követve a művészek felöltik\negymás elvetett ingeit, a szomatikus empátia és az identitáscsere radikális gesztusát hajtva végre: a másik „tapasztalati bőrének” fizikai elsajátítását. A nadrágjukon lévő kurkumával impregnált gipszrétegek az idő folyamatos eróziója során dezintegrálódnak (szétesnek), a testet a mulandóság és az örökség edényévé változtatva."
  },
  sk: {
    // Header, hero & filters
    "nav.projects": "Projekty",
    "nav.performances": "Performancie",
    "nav.workshop": "Workshopy",
    "nav.about": "O nás",
    "nav.contact": "Kontakt",
    "hero.subtitle": "Umelecký kolektív",
    "hero.creators": "Anikó Mazán & Rokko Juhász",
    "filter.all": "",
    "filter.projects": "Projekty",
    "filter.performance": "",
    "filter.workshop": "",
    "group.projects": "Projekty",
    "group.workshop": "",
    "group.performances": "",
    // Not Your Tree
    "notYourTree.addTitle": "Not Your Tree (Nie tvoj strom)",
    "notYourTreeNarrativeP1": "Rozprávanie sa začalo záchranou štyroch poškodených, pravdepodobne pošliapaných semien z indického Bódhgaja – posvätného miesta, kde podľa tradície Budha dosiahol osvietenie pod <button type=\"button\" class=\"modal-trigger note-trigger\" data-note-open>stromom Pippala / Asvattha</button>. V Búbánatvölgy sme tieto semená nasmerovali na cestu k manifestácii pomocou protokolov generovaných umelou inteligenciou, za použitia sterilizovanej pôdy získanej z krtincov a kontrolovanej mikroventilácie. Prostredníctvom tejto integrácie umelej inteligencie bolo počatých 119 fikusov náboženských; nie sú to obyvateľia nedotknutej, divokej prírody, ale skôr techno-organické hybridy.",
    "notYourTreeNarrativeP2": "Človek musí prijať, že tento strom Bodhi – riadený vlastným časovým rytmom a špecifickými potrebami – je integrálnou súčasťou zdieľaného ekosystému a autonómnym uzlom v rámci abstraktnej, konceptuálnej siete. V konečnom dôsledku musíte prijať, že to Nie je váš strom (Not Your Tree). Náš projekt nehľadá kupca, pána ani vlastníka; namiesto toho hľadá správcu uzla / ko-operátora – partnera v asymetrickom, no hlboko recipročnom vzťahu.",
    "notYourTreeFormPrompt": "O svoj vlastný posvätný strom môžete požiadať vyplnením Google formulára:",
    "notYourTreeFollow": "",
    "notYourTreeOpenHint": "",
    "notYourTree.title": "Not Your Tree",
    "notYourTreeP1": "Projekt environmentálnej siete rastúcej naprieč Európou.",
    "notYourTreeP2": "Not Your Tree spája miesta, ľudí a rastliny do živej mapy. Každý uzol je miestom, kde bolo zasadené semeno, nahrávka alebo príbeh – pripomienka toho, že nič, čo vypestujeme, v skutočnosti nepatrí len nám samým.",
    "notYourTreeMapLoading": "Načítava sa mapa…",
    "notYourTreeMapExpand": "Rozbaliť mapu",
    "notYourTreeStatsNodes": "aktívne uzly",
    "notYourTreeStatsOngoing": "prebieha",
    "notYourTreeNoteClose": "",
    "notYourTreeNoteTitle": "",
    "notYourTreeNoteP1": "",
    "notYourTreeNoteP2": "",
    "notYourTreeNoteP3": "",
    // Tourism Art
    "tourismTitle": "Tourism Art (Turistické umenie)",
    "tourismBody": "V interpretácii projektu errormii nie je tourism-art iba estetickou recykláciou pamiatok, ale radikálnym, rituálnym zásahom, ktorý transformuje prázdne priestory turistickej konzumácie na laboratórium „kozmonomádskej“ prítomnosti. Tento prístup nahrádza spektakulárnu prázdnotu rituálnou váhou, kde sa samotné umenie stáva dekonštruovaným momentom: digitálnou a fyzickou krakelážou (craquelure), v ktorej sa monumentálna váha histórie a krehká, často absurdná mimetika ľudskej existencie pretavujú do jedinej, od média nezávislej myšlienky.",
    "tourismMeta": "Prebiehajúce | 2025 – súčasnosť",
    // Shared labels
    "openGallery": "",
    "clickLarger": "",
    // Workshop
    "workshop.shanghai": "",
    "workshop.viewGallery": "",
    "workshop.jingdezhen": "",
    "workshop.fuzhou": "",
    "workshop.trencin": "",
    "workshop.instagramView": "",
    "workshop.instagramOpen": "",
    // Performance: 米 (Rice Performance)
    "riceTitle": "米 (Ryžová performance)",
    "riceMeta": "21. otvorený festival performance artu · Šanghaj · 27.10.2025 · Kurátor: Chen Jin",
    "riceIntro": "Performance je improvizačnou reakciou na relatívnu hodnotu času, skúmanú prostredníctvom perspektív dvoch umelcov.",
    "riceP1": "Anikó sedí za stolom a pokúša sa rozpliesť klbko nite a navinúť si ho okolo ruky. Gesto navíjania predstavuje cyklickosť, reštitúciu chýb a súčasne slúži ako racionálny, merateľný prvok v rámci performance. V kontexte aukčného kladivka nadobúda tento akt administratívnu kvalitu, evokujúcu asociácie s právnymi a inštitucionálnymi štruktúrami. Statický postoj podčiarkuje význam týchto jemných gest, pričom integruje ženský princíp – tradičné ženské praktiky (ako vyšívanie) a prežívanie vnútorného, subjektívneho času.",
    "riceP2": "Naproti tomu Rokkova prítomnosť v priestore je dynamická. Najprv aktivuje video slučku, ktorá beží počas celej performance a zobrazuje staršie spoločné dielo. Potom na čiernu podlahu rozprestrie biele plátno, položí naň hodiny a spustí ich. Súčasné spustenie hodín a Rokkových pohybov vytvára zdieľané temporálne pole – samotná akcia definuje čas.",
    "riceP3": "Ďalším prvkom, ktorý Rokko uvádza, je meracie pásmo vytiahnuté z úst. Týmto gestom začleňuje tak okolité prostredie, ako i fyzickú architektúru tela, prekleňujúc jeho vonkajšie a vnútorné aspekty. Jeho pohyby tlmočia, že čas nie je absolútny, ale relatívny, definovaný striktne prostredníctvom akcie a merania. Historické, sociálne a technické štruktúry – symbolizované meracími nástrojmi – určujú, ako sú čas a priestor vnímané a spravované.",
    "riceP4": "Ako záverečné viditeľné gesto Rokko zatiahne záves, pričom hodiny nechá vonku, zatiaľ čo zvuk zostáva vo vnútri. Oddelenie vizuálnej informácie (hodín) od informácie auditívnej (tikania) signalizuje rozdelenie medzi viditeľným a vnímateľným časom. Nakoniec odstráni zvukotvorný prvok z priestoru za závesom. Čierne oblečenie a minimalistické prostredie potláčajú osobné črty, čím do popredia vystupujú telesné pohyby a použité objekty. Tieto akcie zviditeľňujú merateľný, relatívny rozmer času.",
    "riceP5": "Údery kladivkom, ktoré vykonáva Anikó po každej odvinutej jednotke nite, slúžia ako auditívne posilnenie materiálneho a kvantifikovateľného rozmeru času.",
    // Performance: GIVE & TAKE
    "giveTakeCardLabel": "",
    "giveTakeTitle": "2025 | Give-Take (Dať-Vziať)",
    "giveTakeMeta": "TAI Gallery, Šanghaj · 8. Cement Park Live Art Festival · 23. december 2025 · cca 33 min",
    "giveTakeP1": "Spoločná performance Anikó Mazán a Rokka Juhásza je silnou reflexiou v súčasnom akčnom umení o dezintegrácii civilizačného poriadku a individuálnej zodpovednosti. Sterilný stav „nulového bodu“ v prostredí galérie typu biela kocka (white cube) zdôrazňuje sakrálnu povahu objektov a transformuje priestor na klinické laboratórium na skúmanie sociálnych štruktúr. V srdci rituálu leží symbolická transformácia: obetovanie starožitného čínskeho kresla z tvrdého dreva z 19. storočia – trónu moci, učeneckej elity a historickej kontinuity.",
    "giveTakeP2": "",
    "giveTakeP3": "",
    "giveTakeP4": "",
    "giveTakeP5": "",
    "giveTakeP6": "",
    "giveTakeP7": "",
    // Performance: Trace
    "traceTitle": "2025 | Trace (Stopa)",
    "traceMeta": "DERA ART Community · Váránasí",
    "traceP1": "Performance Trace, situovaná v rozpadajúcich sa múroch komunity DERA ART vo Váránasí, je materiálnou manifestáciou ľudskej prítomnosti a pamäte. Umelecká akcia sa začína priestorovým rituálom: Anikó Mazán a Rokko Juhász vstupujú do dvoch samostatných, schátraných miestností, čím prekleňujú hranice bývalých múrov a súkromných obytných jednotiek. Tento vstup definuje časovo-priestorový rámec performance.",
    "traceP2": "Po príchode do zdieľaného priestoru si umelci zapnú čelovky; ich chladné svetlo uprostred tmavnúcich ruín poskytuje ohnisko racionality a čistej pozornosti. Nasledujú simultánne akcie: Anikó si vyzuje topánky a začne rozvíjať tridsať metrov tylu, čím prostredníctvom svojej bosej chôdze nadväzuje priame spojenie so zničenou zemou. Súčasne si Rokko vloží do úst masívny železný klinec a začne naň navíjať dlhú bielu niť, pričom rukami vo vzduchu opisuje znak nekonečna (lemniskátu). Táto vnútorná kompresia (formovanie srdca z nite v ústach) a vonkajšia expanzia (roztváranie tylu) generujú základné napätie performance.",
    // Performance: Days of War
    "daysTitle": "2026 | Days of War / Dni vojny (Performance 3 v 1)",
    "daysMeta": "Fuzhou, Čína · Opustený priemyselný areál",
    "daysP1": "Táto performance skúma nespracovateľnú traumu vojny prostredníctvom dvoch paralelných, no prepojených naratívov. Anikó Mazán vystupuje ako „Kronikárka“: v rituálnej praxi trvajúcej štyri roky denne dokumentuje čas uplynulý od začiatku vojny. Oblečená v pyžame a plynovej maske zaznamenáva číslo 3987 uprostred rozbitých fliaš s atramentom, čo symbolizuje krehkosť existencie a hrôzu štatistík.",
    "daysP2": "Rokko Juhász vystupuje ako „Reaktor“: oblečený v obleku najprv imituje konflikt agresívnymi gestami (strieľanie gumičiek), potom sa stáva nositeľom deštrukcie tým, že si k nohám priväzuje priemyselný odpad nájdený na mieste. Pod akumulujúcim sa fyzickým bremenom nakoniec zostáva imobilizovaný.",
    "daysP3": "Fúzia týchto dvoch akcií rodí terciárny význam: vojna ako kolektívna paralýza. Keď sa abstraktné meranie času (čísla) stretne s fyzickým zmrzačením (váha), proces vyusťuje do zdieľaného, tichého zamrznutia. Prázdna liekovka vytiahnutá z úst slúži ako metafora pre nevysloviteľnú traumu a absolútnu prázdnotu.",
    "daysReadMore": "",
    // About
    "about.title": "O nás",
    "principles.title": "Error 米 mii základné princípy",
    "principle.time": "Dekonštrukcia času (Time Deconstruction)",
    "principle.timeText": "Hlavná os našich performancií sa sústreďuje okolo času a krehkosti ľudskej pamäte. Prostredníctvom rituálnych akcií (využívajúcich časové nástroje a nite) rozväzujeme uzly lineárneho času a konfrontujeme diváka s pominuteľnosťou.",
    "principle.space": "Priestor a miera / Miestna špecifickosť (Site-Specificity)",
    "principle.spaceText": "Naše diela sú bez výnimky site-specific (viazané na konkrétne miesto). Priestor nevyužívame iba pasívne; berieme do úvahy jeho históriu, kultúrnu zakotvenosť a geopolitické siete, pričom globálne lokácie vnímame ako „energetické kotvy“.",
    "principle.participation": "Participácia a kolektívne telo",
    "principle.participationText": "Pre naše performancie aj workshopy je charakteristické, že diváci prechádzajú z pozície pasívnych pozorovateľov do roly aktívnych účastníkov a krehkých spolutvorcov prostredníctvom gest darovania a zdieľania (kolektívne „mi“).",
    "principle.digital": "Digitálna prítomnosť som bizarne nefunkčný monument",
    "principle.digitalText": "Naše digitálne rozhrania (webstránka, sociálne médiá) nefungujú ako tradičné portfóliá, ale ako nefunkčné digitálne monumenty modelujúce zraniteľnosť kódu a semiotickú entropiu.",
    "principle.error": "Chyba a humor ako produktívne indexy",
    "principle.errorText": "Systémová chyba slúži ako náš primárny generatívny katalyzátor. Prostredníctvom vizuálneho humoru a paradoxov sa systém usmieva nad vlastným kolapsom, čím nastavuje filozofickú pascu ilúzii dokonalosti.",
    "principle.ai": "Umelá inteligencia a technologické experimentovanie",
    "principle.aiText": "Umelá inteligencia a technologický experiment Nie sme len používateľmi AI a digitálnych nástrojov, ale aktívnymi experimentátormi. V našich projektoch skúmame vzťah medzi ľudským zámerom a algoritmickou interpretáciou.",
    "bio.title": "Bio",
    "bio.intro": "errormii je interdisciplinárna umelecká kolaborácia, ktorú v roku 2025 založili Anikó Mazán a Rokko Juhász. Fungujúc ako kozmonomádske laboratórium, ich prax syntetizuje desaťročia dedičstva performance artu so súčasným výskumom estetiky glitchu (glitch aesthetics), filozofie médií a relačného umenia.",
    "artist.aniko.title": "Anikó Mazán (nar. 1995, Slovensko)",
    "artist.aniko.text1": "Anikó Mazán je vizuálna umelkyňa a pedagogička. V roku 2022 absolvovala odbor maľba na Maďarskej univerzite výtvarných umení v Budapešti.",
    "artist.aniko.text2": "Jej prax sa plynule pohybuje medzi maľbou, inštaláciou, projektmi založenými na výskume (research-based) a performanciou, pričom často skúma čas, pamäť a vzťah medzi krajinou a ľudským zásahom. Medzi jej prebiehajúce práce patria dlhodobé projekty Dies Belli 1 and Dies Belli 2, ktoré kriticky reflektujú súčasné geopolitické konflikty prostredníctvom konceptuálnych a digitálnych formátov. Vyvíja tiež ekologické výskumné projekty súvisiace s rastlinnými systémami v podunajskej oblasti.",
    "artist.aniko.text3": "Mazán je členkou umeleckého kolektívu InSitu a aktívne sa zúčastňuje na medzinárodných výstavách, kolaboratívnych projektoch a festivaloch performance.",
    "artist.rokko.name": "Rokko Juhász",
    "artist.rokko.years": "(nar. 1963, Slovensko)",
    "artist.rokko.text": "Rokko Juhász je významný performer, básnik, spisovateľ a kultúrny operátor. Od roku 1988 je kľúčovou osobnosťou globálnej scény performance artu, pričom zrealizoval stovky performancií v 54 krajinách a na piatich kontinentoch. Jeho prax je zakotvená v site-specific performancii, sociálnych intervenciách a dlhodobých efemérnych projektoch, ktoré spochybňujú hranice medzi verejným priestorom a súkromným naratívom.",
    "artist.rokko.text2": "Juhász od roku 2009 vedie špecializované workshopy a univerzitné kurzy, pričom formuje novú generáciu umelcov performance v rôznych kultúrnych kontextoch vrátane Čile, Izraela, Číny, Hongkongu, Indie a celej Európy. V rokoch 1987 až 2007 viedol Štúdio Erté (Medzinárodná spoločnosť pre organizovanie multimediálneho umenia). Pod hlavičkou Transart Communication viedol 37 ročníkov medzinárodných festivalov a konferencií multimediálneho umenia a performance. V roku 2000 spoluinicioval Kassákovo centrum intermediálnej kreativity. Publikoval sedem zbierok poézie a dva biografické cestopisy, vrátane svojej nedávnej monografie Život performera II / The Life of a Performer II (2024).",
    // Contact
    "contact.title": "",
    "contact.subtitle": "",
    "contact.email": "",
    "contact.instagram": "",
    // Footer
    "footer.byline": "",
    // Map & dialogs
    "modal.back": "Späť",
    "map.reset": "Zobraziť všetky miesta",
    "map.openLink": "Otvoriť mapu ↗",
    "map.fallback": "",
    "map.tiles": "",
    "map.node.bekes.name": "Békés (Nagyrét tanya), Maďarsko",
    "map.node.bekes.caption": "Nagyrét tanya, Békés, Maďarsko",
    "map.node.bubanatvolgy.name": "Búbánatvölgy, Maďarsko",
    "map.node.bubanatvolgy.caption": "Tu vyklíčili sadenice",
    // Performance: Kala-Sutra
    "kalaTitle": "2025 | Kala-Sutra",
    "kalaBody": "Performance skúma sociálne telo na prahu subjektívneho času a materiálneho rozpadu. 40-metrová napnutá os medzi 30-ročnou ženskou a 62-ročným mužským aktérom slúži ako fyzická manifestácia generačného transferu; zdieľaná lanová slučka upevnená okolo ich pásu vizualizuje ontologickú vzájomnú závislosť. S rituálnou pomalosťou si účastníci vyzlečú po 10 bielych košieľ a zavesia ich na lano natiahnuté medzi dvoma pólmi. Po pomalom, horizontálnom transfere odevov si umelci oblečú navzájom svoje odložené košele, čím vykonajú radikálne gesto somatickej empatie a výmeny identity: fyzické privlastnenie si „kože skúsenosti“ toho druhého. Vrstvy sadry impregnovanej kurkumou na ich nohaviciach sa v dôsledku nepretržitej erózie času rozpadajú, čím menia telo na nádobu pominuteľnosti a dedičstva."
  }
};

// Workshop principles ("7 co-"), same slot structure as above.
const workshopPrinciples = {
  en: {
    title: "The 7 Elements Structuring Our Workshops – 7 co-",
    theoryLabel: "Theory",
    practiceLabel: "Practice",
    items: [
      {
        title: "Co-ntext: The Body as a Radical Image",
        summary: "Performance is not merely an action, but a search for meaning within a specific time and space. The genre emerged as a defining force in the 1960s (e.g., Fluxus, Viennese Actionism), breaking away from static artworks. In Rokko Juhasz’s approach, a radical image is not necessarily a visual shock, but the sheer intensity of presence.",
        theory: "Contextualization allows artists to frame their ideas within performance history. Understanding the boundary between private and public space is essential: how a single gesture transforms when executed in a gallery versus on the street.",
        practice: "Site-specific exercises reacting to environmental conditions using personal objects carrying individual narratives."
      },
      {
        title: "Co-operation: Shared Trust and Group Dynamics",
        summary: "While performance art can often be a solitary practice, the workshop setting is built on collective creation. Historically, collective actions (e.g., early works by Marina Abramović and Ulay) relied on invisible energies generated between participants.",
        theory: "Team building rests on mutual trust, allowing individual boundaries to be crossed. Group dynamics activate Joseph Beuys’ concept of \"Social Sculpture.\"",
        practice: "Trust-building and group dynamic exercises where participants learn how an individual idea evolves into a shared collective experience."
      },
      {
        title: "Co-mposition: The Relation Between Space, Body, and Object",
        summary: "In performance, composition is not a traditional fine-art arrangement, but a physical system of relationships between the body, space, and objects (such as 50–100 cm wooden sticks or a glass of water).",
        theory: "Using the body in performance means pushing boundaries. Objects are not props; they act as extensions or counterpoints to the body. Photo-performance becomes crucial here: condensing a temporal process into a single, potent visual statement.",
        practice: "1-minute miniature performances exploring the physical dialogue between the body and a chosen fist-sized personal object."
      },
      {
        title: "Co-reography: Articulating Movement and Presence",
        summary: "Choreography here does not refer to dance steps, but to conscious movement and precise articulation of intent. Performance operates on Michael Kirby’s principle of \"non-matrixed acting\": the artist does not play a role, but is present as themselves.",
        theory: "Through articulation, participants learn to translate abstract concepts into physical gestures. The goal is to reach the state of the \"here and now,\" where the artist’s presence commands the space.",
        practice: "Physical exercises testing bodily limits and possibilities, helping articulate and convey an individual message."
      },
      {
        title: "Co-ntinuity: Time and the Role of Documentation",
        summary: "Performance is an ephemeral art form; therefore, the relationship to duration and the remaining trace (documentation) is fundamental.",
        theory: "Long durational performance tests endurance and shifts time perception. Documentation (photo/video) is not merely archival—it is the artwork’s afterlife, often becoming the artwork itself.",
        practice: "Time-based exercises to understand the \"Body of Time,\" paired with a methodological overview of performance documentation (how the radical image persists after the action)."
      },
      {
        title: "Co-nsultation: Refining the Individual Vision",
        summary: "Consultation is the most intimate phase of the workshop, bridging theoretical knowledge and personal intuition. It connects raw ideas with professional execution.",
        theory: "In art education, critique is not judgment, but dialogue. It helps participants discover their unique artistic language, stripping away decorative clutter so only the \"radical image\" remains.",
        practice: "One-on-one sessions with the facilitator (Rokko Juhasz) to contextualize ideas, defining how the chosen object with a personal story seamlessly integrates into the performance."
      },
      {
        title: "Co-llective Memory: The Digital Archive as a Co-Creator",
        summary: "Integrating Artificial Intelligence into performance design adds a new conceptual layer, offering access to decades of art history databases, exhibition catalogues, and theoretical texts.",
        theory: "AI acts as a creative assistant, uncovering connections (e.g., between a ritual gesture and a contemporary social phenomenon) that might be missed in traditional research. Through multi-step iterative prompting, concepts are built layer by layer rather than accepting immediate answers.",
        practice: "Participants feed keywords from the previous 6 principles (Context, Cooperation, Composition, Choreography, Continuity, Consultation) alongside personal narratives into AI, refining their concepts through historical parallels and structural analogies."
      }
    ]
  },
  hu: {
    title: "A 7 elem, amelyre a workshopjaink épülnek – 7 ko-",
    theoryLabel: "",
    practiceLabel: "",
    items: [
      {
        title: "Ko-ntextus: A test mint radikális kép",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-operáció: A közös bizalom és a csoportdinamika",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-mpozíció: Tér, test és az objektum viszonya",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-reográfia: A mozdulat és a jelenlét artikulációja",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-ntinuitás: Az idő és a dokumentáció szerepe",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-nzultáció: Az egyéni vízió csiszolása",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-llektív emlékezet: A digitális archívum mint alkotótárs",
        summary: "",
        theory: "",
        practice: ""
      }
    ]
  },
  sk: {
    title: "7 prvkov, na ktorých sú postavené naše workshopy – 7 ko-",
    theoryLabel: "",
    practiceLabel: "",
    items: [
      {
        title: "Ko-ntext: Telo ako radikálny obraz",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-operácia: Spoločná dôvera a skupinová dynamika",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-mpozícia: Vzťah priestoru, tela a objektu",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-reografia: Artikulácia pohybu a prítomnosti",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-ntinuita: Úloha času a dokumentácie",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-nzultácia: Brúsenie individuálnej vízie",
        summary: "",
        theory: "",
        practice: ""
      },
      {
        title: "Ko-lektívna pamäť: Digitálny archív ako spoluautor",
        summary: "",
        theory: "",
        practice: ""
      }
    ]
  }
};

const supportedLanguages = ['en', 'hu', 'sk'];
const fallbackLanguage = 'en';
const defaultLanguage = 'hu';
let currentLanguage = defaultLanguage;

try {
  const stored = localStorage.getItem('errormii-language');
  currentLanguage = supportedLanguages.includes(stored) ? stored : defaultLanguage;
} catch (error) {
  currentLanguage = defaultLanguage;
}

// Returns the dedicated text for the current language; an empty slot falls back to English.
function t(key, lang = currentLanguage) {
  const value = translations[lang] && translations[lang][key];
  if (value) return value;
  return (translations[fallbackLanguage] && translations[fallbackLanguage][key]) || '';
}

function getTranslateKey(element) {
  return element.dataset.i18n || element.dataset.translate || element.getAttribute('data-i18n') || element.getAttribute('data-translate');
}

function renderWorkshopPrinciples(lang) {
  const container = document.getElementById('workshopPrinciples');
  const heading = document.getElementById('workshopPrinciplesTitle');
  const content = workshopPrinciples[lang];
  const fallback = workshopPrinciples[fallbackLanguage];
  if (!container || !heading || !content || !fallback) return;

  heading.textContent = content.title || fallback.title;
  const fragment = document.createDocumentFragment();
  fallback.items.forEach((fallbackItem, index) => {
    const item = content.items[index] || {};
    const article = document.createElement('article');
    article.className = 'workshop-principle';

    const title = document.createElement('h5');
    title.className = 'workshop-principle-title';
    const number = document.createElement('span');
    number.className = 'workshop-principle-number';
    number.textContent = `${String(index + 1).padStart(2, '0')}.`;
    const name = document.createElement('span');
    name.textContent = item.title || fallbackItem.title;
    title.append(number, name);

    article.append(title);

    fragment.append(article);
  });
  container.replaceChildren(fragment);
}

function setLanguage(lang) {
  const safeLang = supportedLanguages.includes(lang) ? lang : defaultLanguage;
  currentLanguage = safeLang;

  try {
    localStorage.setItem('errormii-language', currentLanguage);
  } catch (error) {
    // Ignore storage errors in restricted browsers.
  }

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll('[data-i18n], [data-translate]').forEach((element) => {
    const text = t(getTranslateKey(element));
    if (text) element.textContent = text;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const html = t(element.dataset.i18nHtml);
    if (html) element.innerHTML = html;
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const label = t(element.dataset.i18nAriaLabel);
    if (label) element.setAttribute('aria-label', label);
  });

  renderWorkshopPrinciples(currentLanguage);

  document.querySelectorAll('.lang-btn').forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  document.dispatchEvent(new CustomEvent('errormii:languagechange', { detail: { lang: currentLanguage } }));
}

function bindLanguageButtons() {
  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.lang || defaultLanguage);
    });
  });
}

bindLanguageButtons();
setLanguage(currentLanguage);

const pippalaNoteDialog = document.getElementById('pippalaNoteDialog');
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-note-open]');
  if (trigger) {
    event.preventDefault();
    pippalaNoteDialog.showModal();
  }
});
pippalaNoteDialog.addEventListener('click', (event) => {
  if (event.target === pippalaNoteDialog || event.target.closest('.modal-close')) {
    pippalaNoteDialog.close();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && pippalaNoteDialog.open) {
    event.preventDefault();
    pippalaNoteDialog.close();
  }
});
