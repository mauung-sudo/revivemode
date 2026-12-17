# ROM checklist (for testing)

Commercial games are bring-your-own-ROM: use copies you own (dumped from your own cartridges or discs). The site never uploads them; they stay in the browser.

On a game's page, press **LOAD YOUR ROM** (or **Start game → Load your copy**) and pick the file below.

## Ready to load

| # | Game | System | File to pick |
|---|------|--------|--------------|
| 1 | Super Mario Bros | NES | `.nes` |
| 2 | Pac Man | NES | `.nes` |
| 3 | Tetris | NES | `.nes` |
| 4 | Metroid | NES | `.nes` |
| 5 | The Legend of Zelda | NES | `.nes` |
| 6 | Mega Man 2 | NES | `.nes` |
| 7 | Contra | NES | `.nes` |
| 8 | Castlevania | NES | `.nes` |
| 9 | Kirby's Adventure | NES | `.nes` |
| 10 | Punch-Out!! | NES | `.nes` |
| 11 | Super Mario World | SNES | `.sfc` or `.smc` |
| 12 | Street Fighter II (1992) | SNES | `.sfc` or `.smc` |
| 13 | Street Fighter II (1991) | SNES | `.sfc` or `.smc` |
| 14 | Mega Man X | SNES | `.sfc` or `.smc` |
| 15 | Chrono Trigger | SNES | `.sfc` or `.smc` |
| 16 | Mortal Kombat II | SNES | `.sfc` or `.smc` |
| 17 | Sonic the Hedgehog | Sega Genesis | `.md`, `.gen` or `.bin` |
| 18 | Sonic the Hedgehog 2 | Sega Genesis | `.md`, `.gen` or `.bin` |
| 19 | Mortal Kombat | Sega Genesis | `.md`, `.gen` or `.bin` |
| 20 | Castlevania: Symphony of the Night | PlayStation | one `.chd` or `.pbp` file |
| 21 | Crash Bandicoot | PlayStation | one `.chd` or `.pbp` file |
| 22 | Final Fantasy VII | PlayStation | one `.pbp` (all 3 discs) or disc 1 `.chd` |
| 23 | Tekken 3 | PlayStation | one `.chd` or `.pbp` file |
| 24 | Space Invaders | Atari 2600 | `.a26` or `.bin` |
| 25 | Street Fighter Alpha | Arcade (FinalBurn Neo) | `sfa.zip` |
| 26 | Marvel vs. Capcom | Arcade (FinalBurn Neo) | `mvsc.zip` |
| 27 | Darkstalkers | Arcade (FinalBurn Neo) | `dstlk.zip` |

Notes:
- **PlayStation:** a `.cue` + `.bin` pair won't load from a single pick; convert it to one `.chd` (chdman) or `.pbp` first.
- **Arcade:** use the FinalBurn Neo romset zip and keep its original file name. The emulator identifies the game by that name.

## Not playable yet

| Game | System | Why |
|------|--------|-----|
| Metal Slug (`mslug.zip`) | Neo Geo | Needs the `neogeo.zip` BIOS placed next to the game; not wired up yet |
| King of Fighters '98 (`kof98.zip`) | Neo Geo | Same |
| Samurai Shodown II (`samsho2.zip`) | Neo Geo | Same |
| Soulcalibur | Arcade | Runs on Namco System 12, which FinalBurn Neo doesn't emulate |

## Already hosted (nothing to download)

Free homebrew that plays straight away (licenses and sources in `web/public/games/licenses/`):

- µCity (Game Boy)
- Concentration Room, Thwaite (NES)
- Libbet and the Magic Floor (Game Boy)
- Super Sudoku (SNES)
- KłełeAtoms, Retail Clerk '89 (Sega Genesis)
- Berta and Butterflies (Atari 2600)
- Test Pattern (NES, a test ROM)
