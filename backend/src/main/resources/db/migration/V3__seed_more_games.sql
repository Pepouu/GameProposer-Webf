INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Elden Ring',
       'Sötét fantasy akció-szerepjáték hatalmas, összefüggő nyílt világgal és kíméletlen főellenfelekkel.',
       2022, 9.6, 'Metacritic', 'seed3-elden-ring'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-elden-ring');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Cyberpunk 2077',
       'Futurisztikus akció-szerepjáték Night City sűrű, neonfényes világában és többszálú történettel.',
       2020, 8.6, 'PC Gamer', 'seed3-cp2077'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-cp2077');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Red Dead Redemption 2',
       'Történelmi akció-kalandjáték a vadnyugat alkonyán, részletgazdag világgal és erős karakterdrámával.',
       2018, 9.7, 'IGN', 'seed3-rdr2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-rdr2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'God of War Ragnarök',
       'Északi mitológiára épülő akció-kalandjáték Kratos és Atreus utazásának lezárásával.',
       2022, 9.4, 'Metacritic', 'seed3-gow-ragnarok'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-gow-ragnarok');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Hades II',
       'Mitológiai roguelike folytatás új fegyverekkel, varázslatokkal és fejlődő történettel.',
       2024, 9.4, 'PC Gamer', 'seed3-hades-2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-hades-2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Celeste',
       'Precíziós platform- és indie kalandjáték érzelmes történettel és feszes irányítással.',
       2018, 9.2, 'Metacritic', 'seed3-celeste'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-celeste');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Portal 2',
       'Kreatív logikai és fejtörőjáték portálmechanikával, humorral és kétfős kooperatív móddal.',
       2011, 9.5, 'IGN', 'seed3-portal-2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-portal-2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Half-Life 2',
       'Ikonikus sci-fi akció- és kalandjáték fizikai rejtvényekkel és sűrű atmoszférával.',
       2004, 9.6, 'Metacritic', 'seed3-hl2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-hl2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Mass Effect 2',
       'Történetközpontú űropera szerepjáték csapatépítéssel és átívelő döntésekkel.',
       2010, 9.5, 'IGN', 'seed3-me2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-me2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Dragon Age: Origins',
       'Klasszikus taktikai szerepjáték sötét fantasy világban és karakterközpontú történettel.',
       2009, 9.1, 'IGDB', 'seed3-dao'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-dao');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Persona 5 Royal',
       'Stílusos japán szerepjáték és életszimulátor modern tokiói környezetben.',
       2019, 9.5, 'Metacritic', 'seed3-p5r'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-p5r');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'NieR: Automata',
       'Filozofikus akció-szerepjáték látványos harcrendszerrel és több végkifejlettel.',
       2017, 9.0, 'Metacritic', 'seed3-nier-automata'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-nier-automata');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Sekiro: Shadows Die Twice',
       'Pontos hárításra és kardforgatásra épülő akciójáték a feudális Japánban.',
       2019, 9.1, 'IGN', 'seed3-sekiro'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-sekiro');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Bloodborne',
       'Gótikus, lovecrafti horror-elemekkel átszőtt akció-szerepjáték gyors harcokkal.',
       2015, 9.2, 'Metacritic', 'seed3-bloodborne'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-bloodborne');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Dark Souls III',
       'Sötét fantasy akció-szerepjáték emlékezetes főellenfelekkel és összekapcsolt pályákkal.',
       2016, 8.9, 'IGDB', 'seed3-ds3'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-ds3');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Dishonored 2',
       'Lopódzós és akció-kalandjáték természetfeletti képességekkel és szabad megközelítéssel.',
       2016, 8.8, 'PC Gamer', 'seed3-dishonored-2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-dishonored-2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Deus Ex: Mankind Divided',
       'Kiberpunk akció-szerepjáték és lopódzós kaland morális választásokkal.',
       2016, 8.4, 'IGN', 'seed3-deus-ex-md'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-deus-ex-md');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Disco Elysium',
       'Nyomozós, párbeszédközpontú szerepjáték és indie gyöngyszem mély karakterrendszerrel.',
       2019, 9.6, 'Metacritic', 'seed3-disco-elysium'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-disco-elysium');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Divinity: Original Sin 2',
       'Körökre osztott taktikai szerepjáték interaktív környezettel és kooperatív kampánnyal.',
       2017, 9.4, 'Metacritic', 'seed3-dos2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-dos2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Factorio',
       'Automatizálásra épülő szimulációs és stratégiai játék egyre összetettebb gyártósorokkal.',
       2020, 9.1, 'PC Gamer', 'seed3-factorio'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-factorio');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'XCOM 2',
       'Körökre osztott taktikai stratégiai játék ellenállási kampánnyal és bázisfejlesztéssel.',
       2016, 8.8, 'Metacritic', 'seed3-xcom2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-xcom2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Subnautica',
       'Víz alatti túlélő- és felfedező kalandjáték egy idegen óceánbolygón.',
       2018, 9.0, 'Steam', 'seed3-subnautica'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-subnautica');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Outer Wilds',
       'Időhurkos űrkaland és rejtélyjáték egy kézzel készített, apró naprendszerben.',
       2019, 9.3, 'IGDB', 'seed3-outer-wilds'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-outer-wilds');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Control',
       'Természetfeletti akció-kalandjáték egy rejtélyes, átalakuló épületben.',
       2019, 8.5, 'Metacritic', 'seed3-control'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-control');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Alan Wake 2',
       'Túlélő horror és pszichológiai thriller két párhuzamos főszereplői szállal.',
       2023, 9.2, 'Metacritic', 'seed3-alan-wake-2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-alan-wake-2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Yakuza: Like a Dragon',
       'Humorral és drámával átszőtt körökre osztott szerepjáték modern városi környezetben.',
       2020, 8.6, 'IGN', 'seed3-lad7'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-lad7');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Monster Hunter: World',
       'Szörnyvadász akció-szerepjáték élő ökoszisztémákkal és kooperatív vadászatokkal.',
       2018, 8.8, 'IGDB', 'seed3-mhw'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-mhw');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Sea of Thieves',
       'Kooperatív kalózos kalandjáték hajózással, kincskereséssel és tengeri ütközetekkel.',
       2018, 8.2, 'IGN', 'seed3-sea-of-thieves'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-sea-of-thieves');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'It Takes Two',
       'Kifejezetten kétfős kooperatív kalandjáték változatos játékmechanikákkal.',
       2021, 9.0, 'Metacritic', 'seed3-it-takes-two'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-it-takes-two');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Dead Cells',
       'Gyors tempójú roguelike és metroidvania akciójáték folyamatosan változó pályákkal.',
       2018, 8.9, 'IGDB', 'seed3-dead-cells'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-dead-cells');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Inscryption',
       'Sötét hangulatú pakliépítős roguelike és pszichológiai horror-kaland.',
       2021, 8.8, 'PC Gamer', 'seed3-inscryption'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-inscryption');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Cities: Skylines II',
       'Részletes városépítő szimulációs játék közlekedési és gazdasági rendszerekkel.',
       2023, 7.8, 'PC Gamer', 'seed3-cities-skylines-2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-cities-skylines-2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'RimWorld',
       'Sci-fi kolóniaszimulátor és stratégiai történetgenerátor váratlan eseményekkel.',
       2018, 9.1, 'Steam', 'seed3-rimworld'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-rimworld');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Silent Hill 2',
       'Lélektani túlélőhorror klasszikus nyomasztó atmoszférával és rejtélyekkel.',
       2024, 8.7, 'Metacritic', 'seed3-silent-hill-2'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-silent-hill-2');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Ori and the Will of the Wisps',
       'Látványos kaland- és platformjáték érzelmes történettel és folyékony mozgással.',
       2020, 9.0, 'Metacritic', 'seed3-ori-wotw'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-ori-wotw');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Balatro',
       'Póker-alapú pakliépítős roguelike és indie játék láncreakciókra épülő kombókkal.',
       2024, 9.0, 'IGN', 'seed3-balatro'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed3-balatro');

INSERT INTO game_genres (game_id, genre)
SELECT g.id, v.genre
FROM games g
         JOIN (VALUES
                   ('seed3-elden-ring', 'RPG'), ('seed3-elden-ring', 'ACTION'), ('seed3-elden-ring', 'ADVENTURE'),
                   ('seed3-cp2077', 'RPG'), ('seed3-cp2077', 'ACTION'),
                   ('seed3-rdr2', 'ACTION'), ('seed3-rdr2', 'ADVENTURE'),
                   ('seed3-gow-ragnarok', 'ACTION'), ('seed3-gow-ragnarok', 'ADVENTURE'),
                   ('seed3-hades-2', 'ROGUELIKE'), ('seed3-hades-2', 'ACTION'), ('seed3-hades-2', 'INDIE'),
                   ('seed3-celeste', 'INDIE'), ('seed3-celeste', 'ADVENTURE'),
                   ('seed3-portal-2', 'ADVENTURE'),
                   ('seed3-hl2', 'ACTION'), ('seed3-hl2', 'ADVENTURE'),
                   ('seed3-me2', 'RPG'), ('seed3-me2', 'ACTION'),
                   ('seed3-dao', 'RPG'), ('seed3-dao', 'STRATEGY'),
                   ('seed3-p5r', 'RPG'), ('seed3-p5r', 'SIMULATION'),
                   ('seed3-nier-automata', 'RPG'), ('seed3-nier-automata', 'ACTION'),
                   ('seed3-sekiro', 'ACTION'), ('seed3-sekiro', 'ADVENTURE'),
                   ('seed3-bloodborne', 'RPG'), ('seed3-bloodborne', 'ACTION'), ('seed3-bloodborne', 'HORROR'),
                   ('seed3-ds3', 'RPG'), ('seed3-ds3', 'ACTION'),
                   ('seed3-dishonored-2', 'ACTION'), ('seed3-dishonored-2', 'ADVENTURE'),
                   ('seed3-deus-ex-md', 'RPG'), ('seed3-deus-ex-md', 'ACTION'),
                   ('seed3-disco-elysium', 'RPG'), ('seed3-disco-elysium', 'INDIE'),
                   ('seed3-dos2', 'RPG'), ('seed3-dos2', 'STRATEGY'),
                   ('seed3-factorio', 'SIMULATION'), ('seed3-factorio', 'STRATEGY'),
                   ('seed3-xcom2', 'STRATEGY'),
                   ('seed3-subnautica', 'ADVENTURE'), ('seed3-subnautica', 'SIMULATION'),
                   ('seed3-outer-wilds', 'ADVENTURE'), ('seed3-outer-wilds', 'INDIE'),
                   ('seed3-control', 'ACTION'), ('seed3-control', 'ADVENTURE'),
                   ('seed3-alan-wake-2', 'HORROR'), ('seed3-alan-wake-2', 'ADVENTURE'),
                   ('seed3-lad7', 'RPG'), ('seed3-lad7', 'ADVENTURE'),
                   ('seed3-mhw', 'RPG'), ('seed3-mhw', 'ACTION'),
                   ('seed3-sea-of-thieves', 'ADVENTURE'),
                   ('seed3-it-takes-two', 'ADVENTURE'),
                   ('seed3-dead-cells', 'ROGUELIKE'), ('seed3-dead-cells', 'ACTION'), ('seed3-dead-cells', 'INDIE'),
                   ('seed3-inscryption', 'ROGUELIKE'), ('seed3-inscryption', 'HORROR'), ('seed3-inscryption', 'INDIE'),
                   ('seed3-cities-skylines-2', 'SIMULATION'), ('seed3-cities-skylines-2', 'STRATEGY'),
                   ('seed3-rimworld', 'SIMULATION'), ('seed3-rimworld', 'STRATEGY'),
                   ('seed3-silent-hill-2', 'HORROR'),
                   ('seed3-ori-wotw', 'ADVENTURE'), ('seed3-ori-wotw', 'INDIE'),
                   ('seed3-balatro', 'ROGUELIKE'), ('seed3-balatro', 'INDIE')
) AS v(ext_id, genre) ON g.external_id = v.ext_id
WHERE NOT EXISTS (
    SELECT 1 FROM game_genres gg WHERE gg.game_id = g.id AND gg.genre = v.genre
);

INSERT INTO game_platforms (game_id, platform)
SELECT g.id, v.platform
FROM games g
         JOIN (VALUES
                   ('seed3-elden-ring', 'PC'), ('seed3-elden-ring', 'PS5'), ('seed3-elden-ring', 'XBOX_SERIES'),
                   ('seed3-cp2077', 'PC'), ('seed3-cp2077', 'PS5'), ('seed3-cp2077', 'XBOX_SERIES'),
                   ('seed3-rdr2', 'PC'), ('seed3-rdr2', 'PS5'), ('seed3-rdr2', 'XBOX_SERIES'),
                   ('seed3-gow-ragnarok', 'PC'), ('seed3-gow-ragnarok', 'PS5'),
                   ('seed3-hades-2', 'PC'), ('seed3-hades-2', 'NINTENDO_SWITCH'),
                   ('seed3-celeste', 'PC'), ('seed3-celeste', 'PS5'), ('seed3-celeste', 'XBOX_SERIES'), ('seed3-celeste', 'NINTENDO_SWITCH'),
                   ('seed3-portal-2', 'PC'), ('seed3-portal-2', 'XBOX_SERIES'),
                   ('seed3-hl2', 'PC'),
                   ('seed3-me2', 'PC'),
                   ('seed3-dao', 'PC'),
                   ('seed3-p5r', 'PC'), ('seed3-p5r', 'PS5'), ('seed3-p5r', 'XBOX_SERIES'), ('seed3-p5r', 'NINTENDO_SWITCH'),
                   ('seed3-nier-automata', 'PC'), ('seed3-nier-automata', 'PS5'), ('seed3-nier-automata', 'XBOX_SERIES'), ('seed3-nier-automata', 'NINTENDO_SWITCH'),
                   ('seed3-sekiro', 'PC'), ('seed3-sekiro', 'PS5'), ('seed3-sekiro', 'XBOX_SERIES'),
                   ('seed3-bloodborne', 'PS5'),
                   ('seed3-ds3', 'PC'), ('seed3-ds3', 'PS5'), ('seed3-ds3', 'XBOX_SERIES'),
                   ('seed3-dishonored-2', 'PC'), ('seed3-dishonored-2', 'PS5'), ('seed3-dishonored-2', 'XBOX_SERIES'),
                   ('seed3-deus-ex-md', 'PC'), ('seed3-deus-ex-md', 'PS5'), ('seed3-deus-ex-md', 'XBOX_SERIES'),
                   ('seed3-disco-elysium', 'PC'), ('seed3-disco-elysium', 'PS5'), ('seed3-disco-elysium', 'XBOX_SERIES'), ('seed3-disco-elysium', 'NINTENDO_SWITCH'),
                   ('seed3-dos2', 'PC'), ('seed3-dos2', 'PS5'), ('seed3-dos2', 'XBOX_SERIES'), ('seed3-dos2', 'NINTENDO_SWITCH'),
                   ('seed3-factorio', 'PC'), ('seed3-factorio', 'NINTENDO_SWITCH'),
                   ('seed3-xcom2', 'PC'), ('seed3-xcom2', 'PS5'), ('seed3-xcom2', 'XBOX_SERIES'), ('seed3-xcom2', 'NINTENDO_SWITCH'),
                   ('seed3-subnautica', 'PC'), ('seed3-subnautica', 'PS5'), ('seed3-subnautica', 'XBOX_SERIES'), ('seed3-subnautica', 'NINTENDO_SWITCH'),
                   ('seed3-outer-wilds', 'PC'), ('seed3-outer-wilds', 'PS5'), ('seed3-outer-wilds', 'XBOX_SERIES'), ('seed3-outer-wilds', 'NINTENDO_SWITCH'),
                   ('seed3-control', 'PC'), ('seed3-control', 'PS5'), ('seed3-control', 'XBOX_SERIES'), ('seed3-control', 'NINTENDO_SWITCH'),
                   ('seed3-alan-wake-2', 'PC'), ('seed3-alan-wake-2', 'PS5'), ('seed3-alan-wake-2', 'XBOX_SERIES'),
                   ('seed3-lad7', 'PC'), ('seed3-lad7', 'PS5'), ('seed3-lad7', 'XBOX_SERIES'),
                   ('seed3-mhw', 'PC'), ('seed3-mhw', 'PS5'), ('seed3-mhw', 'XBOX_SERIES'),
                   ('seed3-sea-of-thieves', 'PC'), ('seed3-sea-of-thieves', 'PS5'), ('seed3-sea-of-thieves', 'XBOX_SERIES'),
                   ('seed3-it-takes-two', 'PC'), ('seed3-it-takes-two', 'PS5'), ('seed3-it-takes-two', 'XBOX_SERIES'), ('seed3-it-takes-two', 'NINTENDO_SWITCH'),
                   ('seed3-dead-cells', 'PC'), ('seed3-dead-cells', 'PS5'), ('seed3-dead-cells', 'XBOX_SERIES'), ('seed3-dead-cells', 'NINTENDO_SWITCH'), ('seed3-dead-cells', 'MOBILE'),
                   ('seed3-inscryption', 'PC'), ('seed3-inscryption', 'PS5'), ('seed3-inscryption', 'XBOX_SERIES'), ('seed3-inscryption', 'NINTENDO_SWITCH'),
                   ('seed3-cities-skylines-2', 'PC'),
                   ('seed3-rimworld', 'PC'),
                   ('seed3-silent-hill-2', 'PC'), ('seed3-silent-hill-2', 'PS5'),
                   ('seed3-ori-wotw', 'PC'), ('seed3-ori-wotw', 'XBOX_SERIES'), ('seed3-ori-wotw', 'NINTENDO_SWITCH'),
                   ('seed3-balatro', 'PC'), ('seed3-balatro', 'PS5'), ('seed3-balatro', 'XBOX_SERIES'), ('seed3-balatro', 'NINTENDO_SWITCH'), ('seed3-balatro', 'MOBILE')
) AS v(ext_id, platform) ON g.external_id = v.ext_id
WHERE NOT EXISTS (
    SELECT 1 FROM game_platforms gp WHERE gp.game_id = g.id AND gp.platform = v.platform
);