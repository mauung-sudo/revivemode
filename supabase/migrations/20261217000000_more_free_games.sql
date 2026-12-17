-- More free, redistributable homebrew hosted on the site (see
-- web/public/games/licenses/README.txt for each license and source link).
-- Every row records its license, author and source, as the checks from
-- 20261113000000_free_games.sql require.

insert into public.games (id, title, platform, genre, year, players, cover_url, rom_url, rom_license, publisher, source_url) values
  ('concentration-room', 'Concentration Room', 'NES', 'Puzzle', 2010, 2, '/assets/covers/concentration-room.webp', '/games/concentration-room.nes', 'GPL-3.0-or-later', 'Damian Yerrick (pinobatch)', 'https://github.com/pinobatch/croom-nes'),
  ('thwaite', 'Thwaite', 'NES', 'Shooter', 2011, 2, '/assets/covers/thwaite.webp', '/games/thwaite.nes', 'GPL-3.0-or-later', 'Damian Yerrick (pinobatch)', 'https://github.com/pinobatch/thwaite-nes'),
  ('libbet', 'Libbet and the Magic Floor', 'Game Boy', 'Puzzle', 2018, 1, '/assets/covers/libbet.webp', '/games/libbet.gb', 'Zlib', 'Damian Yerrick (pinobatch)', 'https://github.com/pinobatch/libbet'),
  ('super-sudoku', 'Super Sudoku', 'SNES', 'Puzzle', 2019, 1, '/assets/covers/super-sudoku.webp', '/games/super-sudoku.sfc', 'MIT', 'Raphaël Assenat (raphnet)', 'https://github.com/raphnet/super_sudoku'),
  ('kleleatoms', 'KłełeAtoms', 'Sega Genesis', 'Puzzle', 2022, 4, '/assets/covers/kleleatoms.webp', '/games/kleleatoms.md', 'MIT', 'Nightwolf-47', 'https://github.com/Nightwolf-47/KleleAtoms-MD'),
  ('retail-clerk-89', 'Retail Clerk ’89', 'Sega Genesis', 'Adventure', 2020, 1, '/assets/covers/retail-clerk-89.webp', '/games/retail-clerk-89.md', 'MIT code; story and art CC BY-SA 4.0', 'Hugues Johnson', 'https://github.com/huguesjohnson/RetailClerk89'),
  ('berta-and-butterflies', 'Berta and Butterflies', 'Atari', 'Action', 2024, 1, '/assets/covers/berta-and-butterflies.webp', '/games/berta-and-butterflies.a26', 'MIT', 'vandalton', 'https://github.com/vandalton/BertaAndButterflies')
on conflict (id) do update set
  title = excluded.title, platform = excluded.platform, genre = excluded.genre, year = excluded.year,
  players = excluded.players, cover_url = excluded.cover_url, rom_url = excluded.rom_url,
  rom_license = excluded.rom_license, publisher = excluded.publisher, source_url = excluded.source_url;
