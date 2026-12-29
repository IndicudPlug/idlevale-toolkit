<p align="center"><img src="images/banner.png" alt="IdleVale Toolkit: three tools for IdleVale in one userscript" width="840"></p>
<p align="center"><a href="https://raw.githubusercontent.com/IndicudPlug/idlevale-toolkit/main/idlevale-toolkit.user.js"><img src="images/install.png" alt="Install IdleVale Toolkit" height="44"></a></p>
<p align="center"><sub>Needs the Tampermonkey extension. The steps are under <a href="#install">Install</a>.</sub></p>

A Tampermonkey userscript for [IdleVale](https://idlevale.gg) with three tools in one:

- **Loot Tracker** counts your kills and loot, with drop odds and rarities.
- **XP Tracker** shows XP per hour, profit and time to your next level.
- **Style** moves, hides and recolors the game's interface.

Each tool has its own button on the game's bar and can be turned off on its own.

<p align="center"><img src="images/in-game.png" alt="IdleVale during a raid, with the plugin's buttons on the bar and the Style window open" width="840"></p>

*This is a fan-made tool. It is not made by or connected to IdleVale.*

## Install

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension in your browser.
   - In Chrome or Edge, also open Tampermonkey's extension details and turn on **Allow user scripts**. If you don't see it, turn on **Developer mode** on the extensions page.
2. Open **[idlevale-toolkit.user.js](https://raw.githubusercontent.com/IndicudPlug/idlevale-toolkit/main/idlevale-toolkit.user.js)** and click **Install**.
3. Open or reload [idlevale.gg](https://idlevale.gg) and log in. A short welcome page shows you around.

New versions install by themselves through Tampermonkey.

It is made and tested with Tampermonkey in Firefox and Edge. Other browsers and script managers may work, but aren't tested.

## What it does

| Your raid or monster | Your loot | Your XP |
| :---: | :---: | :---: |
| <img src="images/loot-overview.png" alt="Loot Tracker, Overview tab: clears per hour, run times and drop chances for a raid" width="240"> | <img src="images/loot-boxes.png" alt="Loot Tracker, Loot tab: everything received from a raid, with rarity glow" width="240"> | <img src="images/xp-tracker.png" alt="XP Tracker: XP per hour, profit and items for Woodcutting" width="240"> |

### Loot Tracker
- Kills, kills per hour, and the supplies you use, for the monster or raid you're on.
- Everything you've received, grouped by monster, with odds, rarity glow, search and pictures.
- Raid clears, run times and points, with a small score on screen during a raid. The raid log has the points of every room.
- About how much of each item you get in an hour.
- Rare drops you're still missing, and how long it has been since the last one.
- An alert for rare drops. You choose the rarity, and can mute any item.
- Your loot as a CSV file.

### XP Tracker
- XP per hour and time to the next level or your own goal, for every skill. Each one you train has its own card.
- Items gained and used, and your profit per hour, with prices you can change.
- How long your materials will last.
- Outfits, tools and pets you own but aren't using.

### Style
- Move the game's bar, status box and chat, and the raid score, and hide what you don't need.
- Colors, transparency and size for the chat and for all windows.
- The same for windows of other plugins: click **Add a window** under **Pop-ups**, then click the one you want to change.
- Extra chat tabs for your drops and your own messages, repeated lines counted as one, and highlighted words.
- Your own hotkeys, and several layouts to switch between.

<p align="center"><img src="images/style-editor.png" alt="Style's editor: every part of the interface can be dragged, hidden and recolored" width="840"></p>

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

- What you do while the game is closed counts when you come back in the same browser. It can't time what you do in another browser or on another computer.
- Odds and values come from the IdleVale Wiki (December 2026). After a game update they may be out of date until the script is updated.
- Style can't change every window of another plugin. It tells you when one can't be added.
- The game saves about every 15 seconds, so loot can show up a little later.

## Something doesn't work?

1. Click the gear in any of the windows, then **Copy problem report** under Help. It has no names, chat or game data in it.
2. Send it in one of these ways, and say what you did and what you saw:
   - Open a [new issue](https://github.com/IndicudPlug/idlevale-toolkit/issues/new/choose) here on GitHub. The form asks for the report.
   - Or send a direct message to **Indicud** on Discord.

## License

MIT. Free to use, copy and modify. Provided as is, with no warranty. See [LICENSE](LICENSE).
