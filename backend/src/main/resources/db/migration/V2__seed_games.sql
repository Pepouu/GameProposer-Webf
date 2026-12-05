INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'The Witcher 3: Wild Hunt',
       'Nyílt világú sötét fantasy akció-szerepjáték döntésekkel és vadászküldetésekkel.',
       2015, 9.3, 'IGDB', 'seed-witcher-3'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-witcher-3');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Hades',
       'Gyors tempójú mitológiai roguelike dungeon crawler folyamatosan fejlődő történettel.',
       2020, 9.0, 'Metacritic', 'seed-hades'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-hades');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Civilization VI',
       'Körökre osztott stratégiai játék, amelyben évszázadokon át vezetsz egy civilizációt.',
       2016, 8.8, 'PC Gamer', 'seed-civ-6'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-civ-6');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Hollow Knight',
       'Hangulatos, kihívásokkal teli metroidvania-indie kaland egy süllyedt rovarbirodalomban.',
       2017, 9.1, 'IGDB', 'seed-hollow-knight'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-hollow-knight');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Baldur''s Gate 3',
       'Történetközpontú taktikai szerepjáték D&D szabályrendszerrel és szabad problémamegoldással.',
       2023, 9.6, 'Metacritic', 'seed-bg-3'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-bg-3');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Slay the Spire',
       'Pakliépítős roguelike stratégia procedurális toronymászással és szinergiákkal.',
       2019, 8.9, 'IGDB', 'seed-sts'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-sts');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Resident Evil 4',
       'Feszült túlélőhorror és akció modernizált irányítással és sűrű atmoszférával.',
       2023, 9.2, 'Metacritic', 'seed-re-4'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-re-4');

INSERT INTO games (title, description, release_year, rating, rating_source, external_id)
SELECT 'Stardew Valley',
       'Nyugodt farm- és életszimulátor közösségépítéssel, bányászattal és felfedezéssel.',
       2016, 8.9, 'Steam', 'seed-stardew'
    WHERE NOT EXISTS (SELECT 1 FROM games WHERE external_id = 'seed-stardew');

INSERT INTO game_genres (game_id, genre)
SELECT g.id, v.genre
FROM games g
         JOIN (VALUES
                   ('seed-witcher-3', 'RPG'), ('seed-witcher-3', 'ACTION'), ('seed-witcher-3', 'ADVENTURE'),
                   ('seed-hades', 'ROGUELIKE'), ('seed-hades', 'ACTION'), ('seed-hades', 'INDIE'),
                   ('seed-civ-6', 'STRATEGY'), ('seed-civ-6', 'SIMULATION'),
                   ('seed-hollow-knight', 'INDIE'), ('seed-hollow-knight', 'ACTION'), ('seed-hollow-knight', 'ADVENTURE'),
                   ('seed-bg-3', 'RPG'), ('seed-bg-3', 'STRATEGY'),
                   ('seed-sts', 'ROGUELIKE'), ('seed-sts', 'STRATEGY'), ('seed-sts', 'INDIE'),
                   ('seed-re-4', 'HORROR'), ('seed-re-4', 'ACTION'),
                   ('seed-stardew', 'SIMULATION'), ('seed-stardew', 'INDIE')
) AS v(ext_id, genre) ON g.external_id = v.ext_id
WHERE NOT EXISTS (
    SELECT 1 FROM game_genres gg WHERE gg.game_id = g.id AND gg.genre = v.genre
);

INSERT INTO game_platforms (game_id, platform)
SELECT g.id, v.platform
FROM games g
         JOIN (VALUES
                   ('seed-witcher-3', 'PC'), ('seed-witcher-3', 'PS5'), ('seed-witcher-3', 'XBOX_SERIES'), ('seed-witcher-3', 'NINTENDO_SWITCH'),
                   ('seed-hades', 'PC'), ('seed-hades', 'PS5'), ('seed-hades', 'XBOX_SERIES'), ('seed-hades', 'NINTENDO_SWITCH'),
                   ('seed-civ-6', 'PC'), ('seed-civ-6', 'PS5'), ('seed-civ-6', 'XBOX_SERIES'), ('seed-civ-6', 'NINTENDO_SWITCH'), ('seed-civ-6', 'MOBILE'),
                   ('seed-hollow-knight', 'PC'), ('seed-hollow-knight', 'PS5'), ('seed-hollow-knight', 'XBOX_SERIES'), ('seed-hollow-knight', 'NINTENDO_SWITCH'),
                   ('seed-bg-3', 'PC'), ('seed-bg-3', 'PS5'), ('seed-bg-3', 'XBOX_SERIES'),
                   ('seed-sts', 'PC'), ('seed-sts', 'PS5'), ('seed-sts', 'XBOX_SERIES'), ('seed-sts', 'NINTENDO_SWITCH'), ('seed-sts', 'MOBILE'),
                   ('seed-re-4', 'PC'), ('seed-re-4', 'PS5'), ('seed-re-4', 'XBOX_SERIES'),
                   ('seed-stardew', 'PC'), ('seed-stardew', 'PS5'), ('seed-stardew', 'XBOX_SERIES'), ('seed-stardew', 'NINTENDO_SWITCH'), ('seed-stardew', 'MOBILE')
) AS v(ext_id, platform) ON g.external_id = v.ext_id
WHERE NOT EXISTS (
    SELECT 1 FROM game_platforms gp WHERE gp.game_id = g.id AND gp.platform = v.platform
);