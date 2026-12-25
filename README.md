# IdleVale Toolkit

A Tampermonkey userscript for [IdleVale](https://idlevale.gg) with three tools in one:

- **Loot Tracker** counts your kills and loot, with drop odds and rarities.
- **Skilling Tracker** shows XP per hour, profit and time to your next level.
- **Style** moves, hides and recolors the game's interface.

Each tool has its own button on the game's bar and can be turned off on its own.

This is a fan-made tool. It is not made by or connected to IdleVale.

## Install

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension in your browser.
   - In Chrome or Edge, also open Tampermonkey's extension details and turn on **Allow user scripts**. If you don't see it, turn on **Developer mode** on the extensions page.
2. Open **[idlevale-toolkit.user.js](https://raw.githubusercontent.com/IndicudPlug/idlevale-toolkit/main/idlevale-toolkit.user.js)** and click **Install**.
3. Open or reload [idlevale.gg](https://idlevale.gg) and log in. A short welcome page shows you around.

New versions install by themselves through Tampermonkey.

It is made and tested with Tampermonkey in Firefox and Edge. Other browsers and script managers may work, but aren't tested.

### Coming from IdleVale Loot Tracker?

Install the Toolkit in the same browser, turn off **IdleVale Loot Tracker** in Tampermonkey, and reload the game. Your kills and loot are still there. To be safe, use **Data → Export backup** in the old tracker first.

## What it does

### Loot Tracker
- Kills, kills per hour, and the supplies you use, for the monster or raid you're on.
- Everything you've received, grouped by monster, with odds, rarity glow, search and pictures.
- Raid clears, run times and a raid log.
- Rare drops you're still missing, and how long it has been since the last one.
- An alert for rare drops. You choose the rarity, and can mute any item.
- Backups, and your loot as a CSV file.

### Skilling Tracker
- XP per hour and time to the next level or your own goal, for every skill. Combat skills and Slayer have their own page.
- Items gained and used, and your profit per hour, with prices you can change.
- How long your materials will last.
- Outfits, tools and pets you own but aren't using.

### Style
- Move the game's bar, status box and chat, and hide what you don't need.
- Colors, transparency and size for the chat and for all windows.
- Extra chat tabs for your drops and your own messages, repeated lines counted as one, and highlighted words.
- Your own hotkeys, and several layouts to switch between.

### For all of them
- Every character has its own totals.
- Optional alerts when you've stopped working, when supplies run low and when a raid ends. Sounds are off until you turn them on.
- Resets can be undone for 8 seconds, and safety copies are made automatically.

The gear in any of these windows opens the settings, backups and help.

## Privacy and the game's server

- **It never plays for you.** It only reads your game and never changes your save.
- **It sends nothing anywhere.** Your totals and settings stay in your browser.
- **It downloads one thing from the game's website: item pictures.** Each is a small file that's downloaded once, when you first see that item, and then kept in your browser. To download none at all, turn off **Icons** in the Loot tab's options.
- **It never contacts the Wiki.** Drop odds and item values are built in.
- Tampermonkey checks GitHub for new versions. You can turn that off in Tampermonkey.

## Back up your data

Clearing your browser's data, or moving to another browser or computer, loses your totals. Now and then, click the gear in any of the windows and choose **Save to a file**. **Load a file** on the same page brings everything back.

## Known limits

- It can only count what happens while the game is open in this browser. Kills, loot and XP from while the game was closed are not added to your session yet.
- Odds and values come from the IdleVale Wiki (December 2026). After a game update they may be out of date until the script is updated.
- The game saves about every 15 seconds, so loot can show up a little later.

## Something doesn't work?

1. Click the gear in any of the windows, then **Copy problem report** under Help. It has no names, chat or game data in it.
2. Open a [new issue](https://github.com/IndicudPlug/idlevale-toolkit/issues/new), paste the report, and say what you did and what you saw.

## License

MIT. Free to use, copy and modify. Provided as is, with no warranty. See [LICENSE](LICENSE).
