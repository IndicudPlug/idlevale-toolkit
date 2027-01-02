// ==UserScript==
// @name         IdleVale Toolkit
// @namespace    https://idlevale.gg/
// @author       IndicudPlug
// @license      MIT
// @version      1.10.0
// @description  Loot tracker, XP tracker and interface styles in one. It only reads the game and never plays for you
// @homepageURL  https://github.com/IndicudPlug/idlevale-toolkit
// @supportURL   https://github.com/IndicudPlug/idlevale-toolkit/issues
// @updateURL    https://raw.githubusercontent.com/IndicudPlug/idlevale-toolkit/main/idlevale-toolkit.user.js
// @downloadURL  https://raw.githubusercontent.com/IndicudPlug/idlevale-toolkit/main/idlevale-toolkit.user.js
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NiA5NiIgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2Ij48cmVjdCB4PSIzIiB5PSIzIiB3aWR0aD0iOTAiIGhlaWdodD0iOTAiIHJ4PSIyMCIgZmlsbD0iIzFjMjAyOSIgc3Ryb2tlPSIjM2E0MjUyIiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNMzUgMjZ2LTZjMC01IDMtOCA4LThoMTBjNSAwIDggMyA4IDh2NiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOGY5YmIwIiBzdHJva2Utd2lkdGg9IjYiLz48cGF0aCBkPSJNMTQgNDRjMC0xMiA2LTIwIDE2LTIwaDM2YzEwIDAgMTYgOCAxNiAyMHoiIGZpbGw9IiNiMDNhNDgiLz48cGF0aCBkPSJNMTQgNDRjMC0xMiA2LTIwIDE2LTIwaDE4djIweiIgZmlsbD0iI2Q5NTU2MyIvPjxyZWN0IHg9IjE0IiB5PSI0NCIgd2lkdGg9IjY4IiBoZWlnaHQ9IjE3IiBmaWxsPSIjM2EwZjE4Ii8+PHBhdGggZD0iTTE0IDU5aDY4djE0YTcgNyAwIDAgMS03IDdIMjFhNyA3IDAgMCAxLTctN3oiIGZpbGw9IiM5YTJmM2QiLz48cGF0aCBkPSJNMTQgNTloMzR2MjFIMjFhNyA3IDAgMCAxLTctN3oiIGZpbGw9IiNjNzQ4NTYiLz48cGF0aCBkPSJNMTcgNDNoOWwtNC41IDl6IiBmaWxsPSIjZjZmMGRlIi8+PHBhdGggZD0iTTI4IDQzaDlsLTQuNSA5eiIgZmlsbD0iI2Y2ZjBkZSIvPjxwYXRoIGQ9Ik0zOSA0M2g5bC00LjUgOXoiIGZpbGw9IiNmNmYwZGUiLz48cGF0aCBkPSJNNTAgNDNoOWwtNC41IDl6IiBmaWxsPSIjZjZmMGRlIi8+PHBhdGggZD0iTTYxIDQzaDlsLTQuNSA5eiIgZmlsbD0iI2Y2ZjBkZSIvPjxwYXRoIGQ9Ik03MCA0M2g5bC00LjUgOXoiIGZpbGw9IiNmNmYwZGUiLz48cGF0aCBkPSJNMjIgNjJoOWwtNC41LTh6IiBmaWxsPSIjZjZmMGRlIi8+PHBhdGggZD0iTTYwIDYyaDlsLTQuNS04eiIgZmlsbD0iI2Y2ZjBkZSIvPjxwYXRoIGQ9Ik02OSA2Mmg5bC00LjUtOHoiIGZpbGw9IiNmNmYwZGUiLz48cGF0aCBkPSJNMzYgNTVoMTh2MThjMCA2LTMgOS05IDlzLTktMy05LTl6IiBmaWxsPSIjZjA3MDhhIi8+PHBhdGggZD0iTTQ1IDU2djE4IiBzdHJva2U9IiNjOTRmNmIiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iMzQiIGN5PSIzNCIgcj0iNi41IiBmaWxsPSIjZjdjZjRkIi8+PGNpcmNsZSBjeD0iNjIiIGN5PSIzNCIgcj0iNi41IiBmaWxsPSIjZjdjZjRkIi8+PGVsbGlwc2UgY3g9IjM1IiBjeT0iMzQiIHJ4PSIyIiByeT0iNC44IiBmaWxsPSIjMTQxODFmIi8+PGVsbGlwc2UgY3g9IjYxIiBjeT0iMzQiIHJ4PSIyIiByeT0iNC44IiBmaWxsPSIjMTQxODFmIi8+PC9zdmc+
// @match        https://idlevale.gg/*
// @run-at       document-idle
// @grant        GM_notification
// @grant        unsafeWindow
// @noframes
// ==/UserScript==

/**
 * IdleVale Toolkit
 *
 * Loot Tracker, XP Tracker and Style for https://idlevale.gg.
 * It reads the game's save and chat, and never changes the save or plays the game.
 * Every part runs on its own and can be turned off in the settings.
 *
 * Copyright (c) 2026 IndicudPlug, MIT License
 * https://github.com/IndicudPlug/idlevale-toolkit
 */

(() => {
  'use strict';
  const PARTS = [];
  // The page's own window, whatever the script manager puts in its place.
  const PAGE = (typeof unsafeWindow === 'object' && unsafeWindow) || window;

  // ------------------------------------------------------------
  // Shared by all parts
  // ------------------------------------------------------------

  const VALUES_RAW = `
        coins:1;adamant_arrowtips:25;adamant_bolts_unf:19;adamant_limbs:384;adamantite_bar:1000;adamantite_ore:400;aragogs_heartsilk:500000:Aragog’s heartsilk;arrow_shaft:1;big_bones:15;bird_nest:100;black_dragon_leather:1400;black_dragonhide:1250;black_tourmaline_core:50000;blue_dragon_leather:650;blue_dragonhide:560;bones:1;magic_fang:120000:Bright fang;broad_arrowheads:30;bronze_arrowtips:1;bronze_bar:12;brood_eye:150000;burnt_fish:1;burnt_meat:1;carapace_shard:150000;caviar:120;clotted_heart:5000;coal:45;compost:25;copper_ore:5;cowhide:3;crushed_nest:120;dark_fishing_bait:6;diamond:3000;draconic_visage:50000;dragon_arrowtips:500;dragon_bar:20000;dragon_bolts_unf:800;dragon_bones:900;dragon_harpoon:30000;dragon_head:5000;dragon_metal_shard:1200;drakebone_limbs:60000
        lantadyme_seed:3202:Emberbane seed;emerald:600;torstol_seed:4340:Fangbane seed;feather:1;kwuarm_seed:1887:Furyroot seed;gold_bar:300;gold_ore:150;grand_star_idol:40000;green_dragon_leather:440;green_dragonhide:380;hardleather:12:Hard leather;headless_arrow:1;heartwood_logs:1500;tanzanite_fang:150000:Hollow fang;hydra_eye:20000:Hydra’s eye;hydra_fang:20000:Hydra’s fang;hydra_heart:20000:Hydra’s heart;imbued_heart:25000;iron_arrowtips:2;iron_bar:28;iron_ore:17;tarromin_seed:91:Keenleaf seed;dagannoth_bones:1500:Krakhorn bones;leaping_salmon:40;leaping_sturgeon:80;leaping_trout:20;leather:6;logs:4;magic_logs:600;malzareths_eye:600000:Malzareth's eye;maple_logs:40;mithril_arrowtips:10;mithril_bar:400;mithril_bolts_unf:8;mithril_limbs:156;mithril_ore:162;serpentine_visage:100000:Nagrath’s crest;zulrahs_venom:400:Nagrath’s venom gland;oak_logs:10;onyx:25000;potato_cactus:30
        raw_anchovies:8;raw_anglerfish:400;raw_beef:2;raw_chicken:2;raw_dark_crab:450;raw_karambwan:40:Raw inkfish;raw_lobster:35;raw_monkfish:140;raw_salmon:20;raw_shark:300;raw_shrimp:3;raw_swordfish:120;raw_trout:12;red_dragon_leather:960;red_dragonhide:840;rock_hammer:500;roe:30;ruby:1200;rune_arrowtips:100;rune_bolts_unf:192;rune_essence:4;rune_limbs:3840;runite_bar:5000:Runic bar;runite_ore:2000:Runic ore;sandworms:3;sapphire:300;seaweed:3;silk:60;silverhawk_feather:200;snapdragon_seed:2311;guam_seed:6:Sparleaf seed;ectoplasm:60:Spectral ectoplasm;star_idol:12000;starmetal_arrowtips:750;starmetal_bar:12000;starmetal_bolts_unf:1200;starmetal_ore:2500;steel_arrowtips:4;steel_bar:150;steel_bolts_unf:3;steel_limbs:60;steel_studs:150;supercompost:150;swiftsilk_skein:150000;tin_ore:5;toadflax_seed:871;uncut_diamond:500;uncut_emerald:100;uncut_onyx:10000;uncut_ruby:200;uncut_sapphire:50;broad_bolts_unf:40:Unfinished broad bolts;ranarr_seed:619:Vesperwort seed;willow_logs:16;wolf_bones:15;yew_logs:160
        anchovies:10;anglerfish:600;bread:12;saradomin_brew:167:Brimful brew;cake:50;cooked_beef:4;cooked_chicken:4;karambwan:80:Cooked inkfish;dark_crab:650;lobster:60;monkfish:210;salmon:32;shark:450;shrimp:5;swordfish:180;trout:20
        lantadyme:75:Emberbane;eye_of_newt:3;torstol:250:Fangbane;kwuarm:90:Furyroot;grimy_lantadyme:60:Grimy emberbane;grimy_torstol:200:Grimy fangbane;grimy_kwuarm:70:Grimy furyroot;grimy_tarromin:10:Grimy keenleaf;grimy_snapdragon:120;grimy_guam:3:Grimy sparleaf;grimy_toadflax:30;grimy_ranarr:45:Grimy vesperwort;tarromin:15:Keenleaf;limpwurt_root:20;snapdragon:140;snape_grass:20;guam_leaf:6:Sparleaf;toadflax:40;ranarr_weed:60:Vesperwort;vial_of_water:5;white_berries:30
        air_rune:4;chaos_rune:90;death_rune:200;earth_rune:5;fire_rune:5;mind_rune:3:Focus rune;nature_rune:30:Life rune;zulrahs_scales:15:Nagrath’s scales;law_rune:60:Path rune;water_rune:5
        anti_dragon_shield:1500:Anti-dragon shield;anti_venom:400:Anti-venom;antidote_pp:133:Antidote++;antifire_potion:133;combat_potion:27;elder_overload:400;greater_combat_potion:67;greater_prayer_potion:200;lesser_combat_potion:10;magic_potion:50;overload:167;prayer_potion:53;ranging_potion:40;super_restore:100
        adamant_arrow:60;adamant_bolts:32;bone_bolts:3;broad_arrow:40;broad_bolts:60;bronze_arrow:2;dragon_arrow:600;dragon_bolts:1000;iron_arrow:4;iron_rivets:6;mithril_arrow:25;mithril_bolts:13;rune_arrow:250;rune_bolts:320;starmetal_arrow:1000;starmetal_bolts:1500;steel_arrow:10;steel_bolts:5
        adamant_axe:1280;adamant_pickaxe:3200;barbarian_rod:60;bronze_axe:25;bronze_pickaxe:25;dragon_axe:40000;dragon_pickaxe:50000;fly_fishing_rod:25;harpoon:45;karambwan_vessel:120:Inkfish pot;iron_axe:56;iron_pickaxe:140;lobster_pot:40;mithril_axe:520;mithril_pickaxe:1300;rune_axe:12800;rune_pickaxe:32000;small_net:10:Small fishing net;steel_axe:200;steel_pickaxe:500
        emerald_amulet_e:1764:Amulet of defence;onyx_amulet_e:49588:Amulet of fury;sapphire_amulet_e:1176:Amulet of magic;diamond_amulet_e:6468:Amulet of power;ruby_amulet_e:2940:Amulet of strength;sapphire_necklace_e:1092:Angler’s charm;aragogs_ring:1500000:Aragog’s ring;archers_ring:80000;archers_ring_i:80000;berserker_ring:100000;berserker_ring_i:100000;bone_amulet:40;brimstone_ring:150000;chieftains_war_horn:150:Chieftain’s war horn;berserker_necklace:40000:Cinderkin necklace;diamond_amulet:4620;diamond_necklace:4290;diamond_ring:3960;dodgy_necklace:1500;emerald_amulet:1260;emerald_necklace:1170;emerald_ring:1080;forgeheart_ring:400;gold_amulet:420;gold_necklace:390;gold_ring:360;golem_core_amulet:350:Golem-core amulet;granite_ring:80000;gutrots_signet:120:Gutrot’s signet;ruby_necklace_e:2730:Miner’s charm;onyx_amulet:35420;onyx_necklace:32890;onyx_ring:30360;diamond_necklace_e:6006:Phoenix necklace;diamond_ring_e:5544:Ring of balance;ruby_ring_e:2520:Ring of might;onyx_ring_e:42504:Ring of stone;emerald_ring_e:1512:Ring of the archer;briar_ring:600:Ring of the briar;sapphire_ring_e:1008:Ring of the magus;ruby_amulet:2100;ruby_necklace:1950;ruby_ring:1800;sapphire_amulet:840;sapphire_necklace:780;sapphire_ring:720;seers_ring:80000;seers_ring_i:80000;spectral_veil:500;occult_necklace:30000:Veyl’s pendant;warrior_ring:60000;warrior_ring_i:60000;emerald_necklace_e:1638:Woodsman’s charm
        adamant_kiteshield:5440;azure_riftward:250000;briar_grimoire:4000;bronze_kiteshield:68;dragon_defender:20000;dragon_kiteshield:120000;dragonfire_shield:150000;dragonhide_buckler:120000;iron_kiteshield:238;kingsguard_ward:250000;mages_book:1500:Mage's book;mirror_shield:5000;mithril_kiteshield:2210;rosethorn_defender:600000;rune_kiteshield:30000;steel_kiteshield:850;tome_of_the_drowned:40000;verdant_riftward:250000;wooden_shield:20
        abyssal_whip:120000:Abyssal lash;adamant_crossbow:960;adamant_dagger:800;adamant_scimitar:2560;adamant_sword:2080;adept_wand:25000;ancient_staff:40000;apprentice_wand:5000;ahrims_staff:120000:Ashra’s staff;bloodsteel_spire:2500000;bone_crossbow:300;bronze_dagger:10;bronze_scimitar:32;bronze_sword:26;chainbreaker_claws:800000;tzhaar_ket_om:60000:Cinderkin maul;dark_bow:150000;dragon_battleaxe:130000;dragon_longsword:110000;dragon_scimitar:100000;drakebone_crossbow:250000;dharoks_greataxe:120000:Dravik’s greataxe;guthans_warspear:120000:Gorrick’s warspear;granite_hammer:120000;granite_maul:70000;gutrots_cleaver:600:Gutrot’s cleaver;heartwood_shortbow:6000;horned_skull_staff:20000;iron_dagger:35;iron_scimitar:112;iron_sword:91;ironjaw_hammer:2000:Ironjaw’s hammer;ironjaw_riveter:3000:Ironjaw’s riveter;karils_crossbow:120000:Kael’s crossbow;leaf_bladed_battleaxe:90000:Leaf-bladed battleaxe;leaf_bladed_shortsword:3000:Leaf-bladed shortsword;leaf_bladed_sword:30000:Leaf-bladed sword;thornblade:60000:Leaf-bladed thornblade;magic_shortbow:3200;malzareths_staff:1000000:Malzareth's staff;maple_shortbow:400;master_wand:120000;mithril_crossbow:390;mithril_dagger:325;mithril_scimitar:1040;mithril_sword:845;mud_battlestaff:30000;oak_shortbow:120;rune_crossbow:9600;rune_dagger:8000;rune_scimitar:20000;rune_sword:10000;shortbow:50;smoke_battlestaff:120000;staff:15;staff_of_air:1500;staff_of_earth:1500;staff_of_fire:1500;staff_of_water:1500;steel_crossbow:150;steel_dagger:125;steel_scimitar:400;steel_sword:325;torags_hammers:120000:Torvald’s hammers;tourmaline_maul:150000;twistroot_bow:2000000;veracs_flail:120000:Varek’s flail;willow_shortbow:250;yew_shortbow:1100
        adamant_boots:1500;adamant_full_helm:3520;adamant_gloves:2500;adamant_med_helm:1920;adamant_platebody:12800;adamant_platelegs:6400;ashen_hunter_body:600000:Ashen Hunter body;ashen_hunter_chaps:450000:Ashen Hunter chaps;ashen_hunter_hood:300000:Ashen Hunter hood;ahrims_hood:60000:Ashra’s hood;ahrims_robeskirt:110000:Ashra’s robeskirt;ahrims_robetop:150000:Ashra’s robetop;splitbark_top:2400:Barkweave body;splitbark_hat:1200:Barkweave helm;splitbark_bottom:1800:Barkweave legs;black_dhide_body:6720;black_dhide_boots:2240;black_dhide_chaps:4480;black_dhide_coif:2240;black_dhide_vambraces:2240;black_mask:500;blue_dhide_body:3120;blue_dhide_boots:1040;blue_dhide_chaps:2080;blue_dhide_coif:1040;blue_dhide_vambraces:1040;bronze_full_helm:44;bronze_gloves:38;bronze_med_helm:24;bronze_platebody:160;bronze_platelegs:80;brood_sac_boots:200000:Brood-sac boots;broodguard_boots:200000;barrows_gloves:30000:Brothers’ gloves;coif:24;cooking_gauntlets:6000;dragon_boots:60000;dragon_chainbody:150000;dragon_full_helm:80000;dragon_gloves:15000;dragon_med_helm:60000;dragon_platebody:200000;dragon_platelegs:120000;dragonfire_boots:6000;dharoks_helm:60000:Dravik’s helm;dharoks_platebody:150000:Dravik’s platebody;dharoks_platelegs:110000:Dravik’s platelegs;earmuffs:200;face_mask:200;ferocious_gloves:120000;goblin_scout_hood:400:Goblin scout’s hood;guthans_chainskirt:110000:Gorrick’s chainskirt;guthans_helm:60000:Gorrick’s helm;guthans_platebody:150000:Gorrick’s platebody;granite_boots:80000;granite_gloves:90000;granite_legs:60000;green_dhide_body:2112;green_dhide_boots:704;green_dhide_chaps:1408;green_dhide_coif:704;green_dhide_vambraces:704;hard_leather_body:80:Hardleather body;iron_full_helm:154;iron_gloves:125;iron_med_helm:84;iron_platebody:560;iron_platelegs:280;karils_coif:60000:Kael’s coif;karils_leatherskirt:110000:Kael’s leatherskirt;karils_leathertop:150000:Kael’s leathertop;kingsguard_helm:200000;kingsguard_platebody:400000;kingsguard_platelegs:300000;leather_body:30;leather_boots:12;leather_chaps:26;leather_gloves:15;leather_vambraces:18;ancestral_hat:240000:Malzareth's hat;ancestral_bottom:360000:Malzareth's robe bottom;ancestral_top:480000:Malzareth's robe top;mithril_boots:700;mithril_full_helm:1430;mithril_gloves:1000;mithril_med_helm:780;mithril_platebody:5200;mithril_platelegs:2600;obsidian_helmet:20000;obsidian_platebody:60000;obsidian_platelegs:45000
        red_dhide_body:4608;red_dhide_boots:1536;red_dhide_chaps:3072;red_dhide_coif:1536;red_dhide_vambraces:1536;rune_boots:12000;rune_full_helm:20000;rune_gloves:6250;rune_med_helm:10000;rune_platebody:50000;rune_platelegs:30000;silkstride_boots:200000;silverhawk_boots:2000;mystic_boots:3000:Starweave boots;mystic_hat:5000:Starweave hat;mystic_bottom:7500:Starweave robe bottom;mystic_top:10000:Starweave robe top;steel_boots:300;steel_full_helm:550;steel_gloves:375;steel_med_helm:300;steel_platebody:2000;steel_platelegs:1000;studded_body:850;studded_chaps:750;threefold_boots:800000;torags_helm:60000:Torvald’s helm;torags_platebody:150000:Torvald’s platebody;torags_platelegs:110000:Torvald’s platelegs;veracs_brassard:150000:Varek’s brassard;veracs_helm:60000:Varek’s helm;veracs_plateskirt:110000:Varek’s plateskirt;veyl_hat:46000:Veyl's hat;veyl_bottom:69000:Veyl's robe bottom;veyl_top:92000:Veyl's robe top;infinity_boots:9000:Voidweave boots;infinity_bottom:27000:Voidweave bottoms;infinity_hat:18000:Voidweave hat;infinity_top:36000:Voidweave top;xerician_hat:240:Warlock’s hat;xerician_bottom:360:Warlock’s robe;xerician_top:480:Warlock’s top;wizard_boots:1000;wizard_hat:20;wizard_bottom:30:Wizard robe skirt;wizard_top:40:Wizard robe top
    `;
  const ITEM_NAMES = new Map(); // Only ids whose name can't be read from the id
  for (const line of VALUES_RAW.split(/[;\n]+/)) {
    const [id, , name] = line.trim().split(':');
    if (id) ITEM_NAMES.set(id, name || '');
  }
  for (const [id, name] of [
    ['mud_battlestaff', 'Alchemist’s mudstaff'],
    ['smoke_battlestaff', 'Alchemist’s smokestaff'],
    ['hunters_cloak', 'Hunter’s cloak'],
  ])
    ITEM_NAMES.set(id, name); // Renamed on the Wiki, or not in the list

  function itemName(id) {
    const s =
      ITEM_NAMES.get(id) ||
      id
        .replace(/_/g, ' ')
        .replace(/\bmed\b/, 'medium')
        .replace(/\bdhide\b/, 'd’hide')
        .replace(/ unf$/, ' (unf)')
        .replace(/ i$/, ' (i)');
    return s.charAt(0).toUpperCase() + s.slice(1).replace(/'/g, '’');
  }

  // Close icon, shared by all windows and text fields.
  const CROSS =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>';

  // Styles shared by all windows.
  const LOOK = {
    all: `
#panel { overflow: hidden; }
#close, #aio-gear { flex: none; display: grid; place-items: center; width: 34px; height: 34px; min-height: 0; padding: 0; background: #262c37; border: 1px solid #3a4252; border-radius: 9px; color: #e6eaf2; cursor: pointer; }
#close:hover, #aio-gear:hover { background: #303846; }
#close svg { width: 18px; height: 18px; }
.clr-x, .clr button { position: absolute; right: 3px; top: 3px; transform: none; display: grid; place-items: center; width: 32px; height: 32px; min-height: 0; padding: 0; background: none; border: 0; border-radius: 8px; color: #a7afbe; cursor: pointer; }
.clr-x:hover, .clr button:hover { background: #303846; color: #e6eaf2; }
.clr-x svg, .clr button svg { width: 13px; height: 13px; }
.clr-x.hidden, .clr button.hidden { display: none; }
.tab.on, .tab.on:hover { background: #f2eee6; color: #252b3b; }`,
    loot: `
#panel { color: #e6eaf2; font-weight: 500; line-height: 1.45; }
#header { padding: 10px 10px 0 16px; border-bottom: 0; }
#tabs { flex: none; flex-wrap: nowrap; gap: 2px; margin: 0; padding: 6px 10px; border-bottom: 2px solid #262c37; }
#tabs .chip { flex: 1 1 auto; min-height: 36px; padding: 0 6px; background: none; border: 1px solid transparent; border-radius: 9px; color: #e6eaf2; font-weight: 600; }
#tabs .chip:hover { background: #303846; }
#tabs .chip.on, #tabs .chip.on:hover { background: #f2eee6; color: #252b3b; }
#content { padding: 12px 14px 14px; scrollbar-color: #59627a transparent; }
.caps { color: inherit; font-size: 14px; font-weight: 700; letter-spacing: 0; text-transform: none; }
.action { height: 36px; border-color: #3a4252; border-radius: 9px; color: #e6eaf2; font-size: 14px; font-weight: 600; }
.action:hover { background: #303846; }
#search, #loot-search, .field, select { height: 38px; padding: 0 10px; background: #14181f; border: 1px solid #3a4252; border-radius: 9px; color: #e6eaf2; font-size: 14px; font-weight: 500; }
#search:focus, #loot-search:focus { border-color: #3a4252; }
#search::placeholder, #loot-search::placeholder, .field::placeholder { color: #757575; }
option { background: #14181f; color: #e6eaf2; }
.clr-wrap > input, .row2 .clr-wrap > .field { width: 100%; padding-right: 36px; }
button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid #f2c14e; outline-offset: 2px; }
.stat, .lb, .lbh, .monster, .loot-row, .drow { border-radius: 9px; }
.stat, .lb, .monster, .loot-row, .drow { border-color: transparent; }
.muted, .hint, .now-state, .now-act, .lbc, .lbs, .lbm, .lbx, .drow .sub, .drow .x, .monster span:not(:first-child):not(:last-child) { color: #a7afbe; }
.hint { margin: 6px 0 0; font-size: 13px; }
.list-header { padding: 12px 14px 0 !important; }
.list-header span, .list-header span:first-child { color: #a7afbe !important; font-size: 13px !important; font-weight: 500 !important; letter-spacing: 0; text-transform: none !important; }`,
  };
  // Window colors as CSS variables, so that Style can change them.
  const SKIN = {
    '#1c2029': 'bg',
    '#262c37': 'tile',
    '#303846': 'hover',
    '#14181f': 'field',
    '#3a4252': 'line',
    '#2e3440': 'line',
    '#0c0e13': 'shadow',
    '#e6eaf2': 'ink',
    '#e4e8ef': 'ink',
    '#eceff4': 'ink',
    '#c3cad6': 'muted',
    '#a7afbe': 'muted',
    '#8d96a7': 'muted',
    '#7c879a': 'muted',
    '#6fd07e': 'good',
    '#f29b9b': 'bad',
    '#8fb8ff': 'link',
  };
  const skin = css =>
    css
      .replace(/(^|[;{\s])color:\s*(#(?:f2c14e|f7c948|f5c542|f7cf4d))\b/gi, '$1color: var(--w-gold,$2)')
      .replace(/(?<!,)#[0-9a-f]{6}\b/gi, c =>
        SKIN[c.toLowerCase()] ? 'var(--w-' + SKIN[c.toLowerCase()] + ',' + c + ')' : c,
      );
  const SKINNED = `
#panel { border-radius: var(--w-r, 16px); text-shadow: var(--w-glow, none); }
#panel :is(.tab.on, .main, .chip.on, .key.wait, .sure), #panel :is(input, select, option) { text-shadow: none; }
option { background: var(--w-solid, #14181f); }
[style^="color:"] { filter: var(--w-tint, none); }
.now-sup[aria-expanded=true], .now-sup:hover:not([aria-pressed=true]) { color: var(--w-ink, #ffffff); }
#now-undo-text { color: var(--w-bad, #ffb4b4); }
.action.reset:hover { background: var(--w-hover, #3b2a30); }
.ui.box, .edit, .msg, #reset-bar, #now-undo, .hdr-reset { ${[...new Set([...Object.values(SKIN), 'gold', 'solid', 'glow', 'tint'])].map(k => '--w-' + k + ': initial;').join(' ')} }`;

  // Adds the shared styles and icons to a window.
  function dress(root, id) {
    const style = document.createElement('style');
    for (const s of root.querySelectorAll('style')) s.textContent = skin(s.textContent);
    style.textContent = skin(LOOK.all + (LOOK[id] || '')) + SKINNED;
    root.append(style);
    for (const b of root.querySelectorAll('button')) if (b.textContent.trim() === '✕') b.innerHTML = CROSS;
  }

  // Reads the current activity, skill and kill count from the status box.
  function leapingFish(up) {
    return (
      up.includes('fishing') &&
      up.includes('strength') &&
      !['attack', 'defence', 'ranged', 'hitpoints', 'slayer'].some(k => up.includes(k))
    );
  }

  function doing() {
    const box = document.getElementById('status'),
      row = box && box.querySelector('.st-row');
    if (!row) return { what: '', skill: '', fight: false, kills: null };
    const b = row.querySelector('b'),
      xp = box.querySelector('.st-xp2'),
      all = row.textContent;
    const what = (b ? b.textContent : all.split(/\d/)[0]).trim(),
      n = all.replace(b ? b.textContent : '', '').match(/([\d,]+)\s+kills?\s+this\s+trip/i);
    return {
      what,
      skill: /^fishing\b/i.test(what) ? 'fishing' : xp ? xp.textContent.split('·')[0].trim().toLowerCase() : '',
      fight: /^fighting\b/i.test(what),
      kills: n ? Number(n[1].replace(/,/g, '')) : null,
    };
  }

  // "3:45 PM" today, "Sat 3:45 AM" within the next six days, "Jan 4, 3:45 AM" after that.
  function clockTime(ms) {
    const t = new Date(ms),
      s = t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    const days = Math.round((new Date(ms).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
    if (!days) return s;
    if (days > 0 && days < 7) return t.toLocaleDateString('en-US', { weekday: 'short' }) + ' ' + s;
    return (
      t.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(days > 300 ? { year: 'numeric' } : {}) }) +
      ', ' +
      s
    );
  }

  // Daily totals, kept for five weeks.
  const dayOf = ms => {
    const d = new Date(ms);
    return (
      d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    );
  };
  const dayKey = (back = 0) => dayOf(new Date().setDate(new Date().getDate() - back));

  function today(days) {
    const k = dayKey();
    if (!days[k]) {
      days[k] = {};
      const old = dayKey(35);
      for (const d in days) if (d < old) delete days[d];
    }
    return days[k];
  }

  // Draws a bar chart of the last seven days.
  function weekBars(box, days, field, tip) {
    const of = i => Number((days[dayKey(i)] || {})[field]) || 0,
      last = [6, 5, 4, 3, 2, 1, 0],
      top = Math.max(1, ...last.map(of));
    const sig = JSON.stringify([dayKey(), last.map(i => days[dayKey(i)])]);
    if (box.dataset.sig === sig) return;
    box.dataset.sig = sig;
    box.replaceChildren(
      ...last.map(i => {
        const col = document.createElement('span'),
          bar = document.createElement('i'),
          name = document.createElement('small'),
          d = new Date();
        d.setDate(d.getDate() - i);
        bar.style.height = (of(i) ? Math.max(3, Math.round((44 * of(i)) / top)) : 1) + 'px';
        name.textContent = i ? d.toLocaleDateString([], { weekday: 'short' }) : 'Today';
        col.title =
          d.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' }) +
          '\n' +
          tip(days[dayKey(i)] || {});
        col.append(bar, name);
        return col;
      }),
    );
  }

  const weekSum = (days, field, from) =>
    [0, 1, 2, 3, 4, 5, 6].reduce((a, i) => a + (Number((days[dayKey(from + i)] || {})[field]) || 0), 0);

  // ------------------------------------------------------------
  // Loot Tracker
  // ------------------------------------------------------------
  PARTS.push({
    id: 'loot',
    name: 'Loot Tracker',
    old: 'IdleVale Loot Tracker',
    host: 'idlevale-kill-tracker',
    keys: ['idlevale-kill-tracker-v1', 'idlevale-kill-tracker-wiki'],
    solo: ['idlevale-kill-tracker-v1', 'idlevale-kill-tracker-wiki'],
    marks: '',
    run({
      onStop,
      gameSave,
      saveNo,
      awayBetween,
      arriving,
      countItems,
      onLast,
      onChat,
      newCount,
      saveCopy,
      backups,
      addWindow,
      alerts,
      alarm,
      canCall,
      localStorage,
      console,
      setInterval,
      setTimeout,
      clearTimeout,
      requestAnimationFrame,
      MutationObserver,
      ResizeObserver,
      onWindow,
      onDocument,
    }) {
      const TRACKER_KEY = 'idlevale-kill-tracker-v1';
      const POLL_INTERVAL = 500;
      const CHEST_DISPLAY_TIME = 5 * 60 * 1000;
      const CLUE_DISPLAY_TIME = 20 * 60 * 1000;

      const STORAGE_VERSION = 1.8;

      let previous = null;

      let shadow = null;
      const $ = id => (shadow ? shadow.getElementById(id) : null);

      // ------------------------------------------------------------
      // Wiki drop data and rarity
      // ------------------------------------------------------------

      const WIKI_DATE = '2026-12-20';
      const WIKI_DROPS = {
        chicken: ['Chicken', 'Raw chicken|1|A;Feather|2|C;Silverhawk feather|100|R'],
        cow: ['Cow', 'Raw beef|1|A;Cowhide|1|A;Limpwurt root|13|U'],
        goblin: [
          'Goblin',
          'Bronze dagger|20|U;Bronze medium helm|30|U;Bronze scimitar|40|U;Goblin war paint|60|R;Staff of air|120|R;Bone amulet|120|R',
        ],
        scorpion: ['Ridge scorpion', 'Iron ore|7|C'],
        bandit: [
          'Ridge bandit',
          'Shrimp|13|U;Iron dagger|18|U;Iron bar|18|U;Iron medium helm|26|U;Iron scimitar|52|R;Staff of fire|105|R',
        ],
        sand_crab: [
          'Sand crab',
          'Seaweed|6|C;Raw shrimp|10|U;Snape grass|12|U;Potato cactus|21|U;Raw lobster|62|R;Staff of water|124|R',
        ],
        boar: ['Thornback boar', 'Raw beef|1|A;Cowhide|11|U;Willow logs|14|U;Limpwurt root|14|U;White berries|23|U'],
        dark_wizard: ['Dark wizard', 'Warlock’s hat|50|U;Warlock’s robe|67|R;Warlock’s top|100|R;Barkweave helm|200|R'],
        wolf: ['Bramble wolf', 'White berries|13|U;Iron bar|18|U;Iron kiteshield|54|R'],
        dwarf: [
          'Dwarf',
          'Coal|1.67|C;Mithril ore|11|U;Iron bar|13|U;Steel bar|18|U;Steel medium helm|27|U;Adamantite ore|36|U;Steel scimitar|54|R;Mithril dagger|107|R',
        ],
        animated_tome: [
          'Animated tome',
          'Tome of the drowned|128|R;Adept wand|200|R;Master wand|800|V;Veyl’s pendant|1000|V',
        ],
        green_dragon: [
          'Green dragon',
          'Green dragonhide|1|A;Mithril bar|19|U;Adamantite ore|23|U;Steel platelegs|29|U;Mithril kiteshield|58|R;Adamant full helm|115|R;Obsidian cape|200|R;Dragon head|200|R',
        ],
        warlock: [
          'Warlock',
          'Barkweave helm|45|U;Barkweave legs|54|R;Barkweave body|67|R;Starweave hat|67|R;Starweave robe bottom|89|R;Starweave boots|120|R;Starweave robe top|134|R;Adept wand|150|R;Voidweave boots|300|V;Voidweave hat|400|V;Voidweave bottoms|600|V;Voidweave top|800|V',
        ],
        blue_dragon: [
          'Blue dragon',
          'Blue dragonhide|1|A;Adamantite bar|22|U;Mithril platelegs|27|U;Runic ore|36|U;Adamant kiteshield|54|R;Rune medium helm|100|R;Rune dagger|108|R;Dragon head|150|R;Obsidian cape|200|R',
        ],
        red_dragon: [
          'Red dragon',
          'Red dragonhide|1|A;Dragon metal shard|18|U;Adamantite bar|18|U;Adamant platebody|35|U;Runic ore|53|R;Rune medium helm|53|R;Rune full helm|100|R;Rune kiteshield|100|R;Rune platelegs|100|R;Dragon head|100|R;Rune scimitar|106|R;Obsidian cape|200|R;Rune platebody|200|R;Dragonhide buckler|256|V',
        ],
        black_dragon: [
          'Black dragon',
          'Black dragonhide|1|A;Dragon metal shard|1|A;Runic ore|23|U;Magic logs|23|U;Runic bar|31|U;Rune full helm|46|U;Rune kiteshield|46|U;Rune platelegs|93|R;Dragon scimitar|128|R;Obsidian cape|200|R;Dragon medium helm|256|V',
        ],
        gutrot: [
          'Gutrot',
          'Bronze platebody|8|C;Iron dagger|16|U;Chieftain’s war horn|21|U;Gutrot’s signet|32|U;Chieftain’s horned helm|64|R;Goblin scout’s hood|64|R;Gutrot’s cleaver|128|R;Gutrot Jr.|1500|V',
        ],
        ironjaw: [
          'Old Ironjaw',
          'Iron ore|1|A;Iron rivets|3|C;Iron bar|8|C;Iron platebody|16|U;Iron kiteshield|16|U;Golem-core amulet|26|U;Forgeheart ring|43|U;Rusted crown|64|R;Ironjaw’s riveter|64|R;Ironjaw’s hammer|128|R;Dragon pickaxe|256|V;Pebble|1500|V',
        ],
        briar_witch: [
          'The Briar Witch',
          'Willow logs|1|A;Lobster|9|C;Iron platebody|13|U;Ring of the briar|43|U;Briar wreath|64|R;Briar grimoire|64|R;Leaf-bladed thornblade|128|R;Dragon axe|256|V;Sproutling|1500|V',
        ],
        dreadnoth: [
          'Dreadnoth the Jellied',
          'Clotted heart|8|C;Mithril bar|13|U;Adamantite bar|16|U;Uncut sapphire|21|U;Uncut emerald|21|U;Uncut ruby|21|U;Horned skull staff|64|R;Clotted quiver|64|R;Granite hammer|64|R;Jellyling|1500|V',
        ],
        archmage_veyl: [
          'Archmage Veyl',
          'Magic logs|17|U;Master wand|120|R;Ancient staff|128|R;Veyl’s pendant|160|R;Veyl’s hat|200|R;Veyl’s robe bottom|240|V;Veyl’s mantle|240|V;Veyl’s robe top|300|V;Little Archmage|1500|V',
        ],
        king_black_dragon: [
          'Elder Black Dragon',
          'Black dragonhide|1|A;Dragon metal shard|1|A;Adamantite bar|13|U;Runic bar|17|U;Raw shark|17|U;Magic logs|21|U;Rune platelegs|35|U;Rune kiteshield|35|U;Dragon medium helm|96|R;Dragon longsword|144|R;Dragon battleaxe|144|R;Draconic visage|375|V;Dragon full helm|384|V;Dragon platelegs|480|V;Dragon kiteshield|600|V;Dragon platebody|960|V;Elder Drakeling|1500|V',
        ],
        dagannoth_rex: [
          'Krakhorn Rex',
          'Runic ore|6|C;Raw shark|6|C;Runic bar|10|C;Uncut diamond|10|C;Rune platelegs|25|U;Berserker ring|160|R;Warrior ring|160|R;Dragon axe|160|R;Kingsguard platebody|160|R;Rex Jr.|2250|V',
        ],
        dagannoth_prime: [
          'Krakhorn Prime',
          'Raw shark|7|C;Uncut diamond|9|C;Seers ring|160|R;Alchemist’s mudstaff|160|R;Dragon axe|160|R;Kingsguard platelegs|160|R;Kingsguard ward|160|R;Prime Jr.|2250|V',
        ],
        dagannoth_supreme: [
          'Krakhorn Supreme',
          'Magic logs|7|C;Yew logs|7|C;Raw shark|7|C;Runic bar|9|C;Uncut diamond|9|C;Archers ring|160|R;Dragon axe|160|R;Kingsguard helm|160|R;Supreme Jr.|2250|V',
        ],
        ozryx: [
          'Ozryx',
          'Runic ore|9|C;Magic logs|11|U;Uncut diamond|15|U;Riftseer cape|128|R;Azure riftward|128|R;Verdant riftward|128|R;Peeper|1500|V',
        ],
        dusk: [
          'Dusk',
          'Runic ore|8|C;Adamantite bar|8|C;Magic logs|12|U;Uncut diamond|15|U;Granite maul|120|R;Granite gloves|160|R;Granite ring|160|R;Granite boots|200|R;Black tourmaline core|300|V;Noon|1500|V',
        ],
        aragog: [
          'Aragog',
          'Runic bar|10|C;Magic logs|10|C;Raw shark|10|C;Silk|12|U;Runic ore|12|U;Uncut diamond|12|U;Aragog’s quiver|160|R;Carapace shard|160|R;Swiftsilk skein|160|R;Brood eye|160|R;Aragog’s heartsilk|512|V;Broodling|2250|V',
        ],
        vexis: [
          'Vexis',
          'Runic bar|7|C;Magic logs|8|C;Raw anglerfish|8|C;Uncut diamond|10|U;Uncut onyx|81|R;Ferocious gloves|180|R;Hydra’s eye|180|R;Hydra’s fang|180|R;Hydra’s heart|180|R;Vexling|2250|V',
        ],
        zulrah: [
          'Nagrath',
          'Nagrath’s scales|1|A;Nagrath’s venom gland|5|C;Runic ore|12|U;Magic logs|12|U;Raw shark|12|U;Uncut diamond|16|U;Hollow fang|128|R;Bright fang|128|R;Nagrath’s crest|128|R;Uncut onyx|512|V;Jar of swamp|600|V;Snakeling|1500|V',
        ],
        fight_caves: ['The Cinder Cave', 'Fire cape|1|A;Dragon defender|20|U;Little Ignarok|225|V'],
        tempoross: ['The Maelstrom', 'Dragon harpoon|200|R;Whirlet|900|V'],
        bloom: ['The Bloom Tyrant', 'Bottomless compost bucket|35|U;Magic secateurs|50|U;Bloomling|1125|V'],
        gargoyle: [
          'Gargoyle',
          'Adamantite bar|10|C;Steel bar|10|C;Runic ore|16|U;Uncut ruby|25|U;Uncut diamond|49|U;Rune full helm|98|R;Starweave robe top|150|R;Dragon boots|200|R;Granite maul|400|V',
        ],
        crawling_hand: ['Crawling hand', 'Leather gloves|14|U;Crawling hand|113|R;Steel boots|128|R'],
        cave_crawler: [
          'Cave crawler',
          'Iron ore|9|C;Shrimp|21|U;Limpwurt root|26|U;Staff of earth|128|R;Black mask|128|R;Steel boots|128|R',
        ],
        banshee: ['Banshee', 'Uncut sapphire|46|U;Mithril boots|128|R'],
        spectre: [
          'Aberrant spectre',
          'Spectral ectoplasm|9|C;Iron bar|13|U;Anchovies|13|U;Iron full helm|43|U;Black mask|65|R;Spectral veil|130|R',
        ],
        rockslug: [
          'Gravelslug',
          'Iron ore|8|C;Coal|10|C;Copper ore|12|U;Tin ore|12|U;Uncut sapphire|33|U;Uncut emerald|49|U;Mithril boots|128|R',
        ],
        cockatrice: [
          'Cockatrice',
          'Feather|10|C;Uncut sapphire|29|U;Uncut emerald|57|R;Mithril full helm|114|R;Adamant boots|128|R',
        ],
        pyrefiend: [
          'Emberfiend',
          'Steel bar|12|U;Mithril ore|17|U;Uncut sapphire|25|U;Uncut emerald|49|U;Staff of fire|99|R;Adamant boots|128|R',
        ],
        basilisk: [
          'Basilisk',
          'Adamantite ore|14|U;Mithril bar|14|U;Uncut emerald|29|U;Uncut ruby|57|R;Adamant full helm|57|R;Rune boots|128|R;Starweave hat|300|V',
        ],
        infernal_mage: ['Infernal mage', 'Staff of fire|46|U;Uncut ruby|46|U;Starweave boots|128|R'],
        bloodveld: ['Bloodmaw', 'Iron ore|12|U;Steel bar|12|U;Uncut ruby|31|U;Rune medium helm|93|R'],
        turoth: [
          'Leafback',
          'Uncut ruby|35|U;Adamant kiteshield|53|R;Uncut diamond|106|R;Rune boots|128|R;Leaf-bladed sword|300|V',
        ],
        dagannoth: ['Krakhorn', 'Raw shark|8|C;Raw swordfish|10|C;Seaweed|12|U;Uncut ruby|33|U;Adamant platebody|99|R'],
        kurask: [
          'Leafhulk',
          'Adamantite bar|19|U;Uncut ruby|37|U;Rune medium helm|111|R;Uncut diamond|111|R;Dragon boots|200|R;Leaf-bladed sword|250|V;Leaf-bladed battleaxe|400|V',
        ],
        dust_devil: [
          'Dust devil',
          'Adamantite bar|10|C;Mithril bar|12|U;Runic ore|19|U;Uncut diamond|32|U;Rune medium helm|49|U;Dragon chainbody|600|V',
        ],
        nechryael: ['Gravecaller', 'Uncut diamond|30|U;Rune full helm|45|U;Rune boots|60|R;Dragon boots|120|R'],
        abyssal_demon: [
          'Abyssal demon',
          'Runic bar|25|U;Magic logs|25|U;Adamant platebody|33|U;Uncut diamond|33|U;Rune medium helm|49|U;Abyssal lash|350|V',
        ],
        skeletal_wyvern: [
          'Skeletal wyvern',
          'Adamantite bar|10|C;Runic ore|12|U;Uncut diamond|32|U;Rune full helm|49|U;Granite legs|256|V;Dragon platelegs|512|V',
        ],
        smoke_devil: [
          'Smoke devil',
          'Runic bar|14|U;Magic logs|14|U;Uncut diamond|21|U;Alchemist’s smokestaff|256|V;Veyl’s pendant|300|V',
        ],
        dark_beast: [
          'Dark beast',
          'Runic ore|10|C;Adamantite bar|10|C;Uncut diamond|20|U;Rune platelegs|40|U;Dark bow|512|V',
        ],
        drake: [
          'Drake',
          'Runic ore|8|C;Runic bar|13|U;Uncut diamond|20|U;Rune kiteshield|39|U;Drakebone limbs|250|V;Draconic visage|300|V',
        ],
      };

      const RARITY_RANK = {
        Gold: -1,
        'Very rare': 0,
        Rare: 1,
        Uncommon: 2,
        Common: 3,
        Always: 4,
      };
      const RARITY_COLORS = {
        Common: '#b8c0cc',
        Uncommon: '#55c878',
        Rare: '#55a8ff',
        'Very rare': '#c084fc',
        Gold: '#f5c542',
      };
      const TIER_NAMES = {
        A: 'Always',
        C: 'Common',
        U: 'Uncommon',
        R: 'Rare',
        V: 'Very rare',
      };

      function normalizeItemName(name) {
        return String(name || '')
          .trim()
          .toLowerCase()
          .replace(/[‘’]/g, '’')
          .replace(/[']/g, '’')
          .replace(/\s+/g, ' ');
      }

      // Canonical key for matching one item across sources.
      function canonKey(name) {
        return String(name || '')
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');
      }

      // Items that start out without an alert and hidden from Recent rare drops.
      function startQuiet(t) {
        if (t.quiet >= 1) return;
        for (const name of (
          'Iron scimitar;Iron kiteshield;Steel scimitar;Steel boots;Mithril dagger;Mithril kiteshield;Mithril full helm;Mithril boots;' +
          'Adamant kiteshield;Adamant full helm;Adamant platebody;Adamant boots;Rune dagger;Rune scimitar;Rune medium helm;Rune full helm;Rune kiteshield;' +
          'Rune platelegs;Rune platebody;Rune boots;Runic ore;Uncut emerald;Uncut ruby;Uncut diamond;Silverhawk feather;' +
          'Staff of air;Staff of water;Staff of earth;Staff of fire'
        ).split(';'))
          t.muted[canonKey(name)] = t.unlisted[canonKey(name)] = true;
        t.quiet = 1;
      }

      function idToName(id) {
        return String(id || '')
          .replace(/_/g, ' ')
          .replace(/\bmed\b/g, 'medium')
          .trim();
      }

      // Sources in the save's loot table that are not monsters.
      const SAVE_LOOT_EXCLUDE = /chest|casket|clue|barrows|^pets$/i;

      const BARROWS_GOLD_ITEMS = new Set(
        [
          'dravik’s helm',
          'dravik’s platebody',
          'dravik’s platelegs',
          'dravik’s greataxe',
          'varek’s helm',
          'varek’s brassard',
          'varek’s plateskirt',
          'varek’s flail',
          'gorrick’s helm',
          'gorrick’s platebody',
          'gorrick’s chainskirt',
          'gorrick’s warspear',
          'torvald’s helm',
          'torvald’s platebody',
          'torvald’s platelegs',
          'torvald’s hammers',
          'ashra’s hood',
          'ashra’s robetop',
          'ashra’s robeskirt',
          'ashra’s staff',
          'kael’s coif',
          'kael’s leathertop',
          'kael’s leatherskirt',
          'kael’s crossbow',
          'brothers’ gloves',
        ].map(normalizeItemName),
      );

      // Chest rewards are always Gold.
      const BARROWS_GOLD_KEYS = new Map([...BARROWS_GOLD_ITEMS].map(name => [canonKey(name), name]));

      // Lookup tables built from the drop data.
      const DROP_SOURCES = new Map();
      const WIKI_NAMES = new Map(); // Item key -> the Wiki's spelling
      const ITEM_ENTRIES = new Map();

      const typicalCache = new Map();
      const sourceMatchCache = new Map();
      const tableCache = new Map();

      const CORRECTIONS = {
        names: {
          malzareth: 'The Vaults of Malzareth',
          dagannoth_rex: 'Krakhorn Rex',
          dagannoth_prime: 'Krakhorn Prime',
          dagannoth_supreme: 'Krakhorn Supreme',
          dagannoth: 'Krakhorn',
          bloodveld: 'Bloodmaw',
          pyrefiend: 'Emberfiend',
          rockslug: 'Gravelslug',
          zulrah: 'Nagrath',
          spectre: 'Aberrant spectre',
          mayor: 'Mayor Grumblewick',
          raids: 'Raids',
          fight_caves: 'The Cinder Cave',
          crimson_depths: 'The Crimson Depths',
          tz_kih: 'Cinder bat',
          tz_kek: 'Magma blob',
          tz_kek_sm: 'Magma droplet',
          yt_hurkot: 'Ember mender',
          tok_xil: 'Slag slinger',
          yt_mejkot: 'Slag brute',
          ket_zek: 'Flame caller',
          tztok_jad: 'Ignarok',
          ahrim: 'Ashra',
          karil: 'Kael',
          torag: 'Torvald',
          verac: 'Varek',
          dharok: 'Dravik',
          guthan: 'Gorrick',
        },
        sourceAliases: {
          tztok_jad: 'fight_caves',
          bloodveld: 'bloodmaw',
          vaults: 'malzareth',
          vaults_of_malzareth: 'malzareth',
          raid: 'malzareth',
        },
        gameNames: {
          small_net: 'Small fishing net',
          bronze_med_helm: 'Bronze medium helm',
          mind_rune: 'Focus rune',
          nature_rune: 'Life rune',
          law_rune: 'Path rune',
          grimy_guam: 'Grimy sparleaf',
          guam_leaf: 'Sparleaf',
          grimy_tarromin: 'Grimy keenleaf',
          tarromin: 'Keenleaf',
          grimy_ranarr: 'Grimy vesperwort',
          ranarr_weed: 'Vesperwort',
          grimy_kwuarm: 'Grimy furyroot',
          kwuarm: 'Furyroot',
          grimy_torstol: 'Grimy fangbane',
          torstol: 'Fangbane',
          ectoplasm: 'Spectral ectoplasm',
          iron_med_helm: 'Iron medium helm',
          ironjaw_hammer: 'Ironjaw’s hammer',
          thornblade: 'Leaf-bladed thornblade',
          briar_ring: 'Ring of the briar',
          tzrek_jad: 'Little Ignarok',
          slayer_helm: 'Slayer helmet',
          crawling_hand_trophy: 'Crawling hand',
          moose_staff: 'ÄLG',
          hardleather: 'Hard leather',
          hard_leather_body: 'Hardleather body',
          abyssal_whip: 'Abyssal lash',
          runite_ore: 'Runic ore',
          runite_bar: 'Runic bar',
          chainling: 'The Chainling',
          raw_karambwan: 'Raw inkfish',
          karambwan: 'Cooked inkfish',
          karambwan_vessel: 'Inkfish pot',
          dragon_med_helm: 'Dragon medium helm',
          prince_black_dragon: 'Elder Drakeling',
          tiny_tempor: 'Whirlet',
          occult_necklace: 'Veyl’s pendant',
          broad_bolts_unf: 'Unfinished broad bolts',
          grimy_lantadyme: 'Grimy emberbane',
          lantadyme: 'Emberbane',
          saradomin_brew: 'Brimful brew',
          tzhaar_ket_om: 'Cinderkin maul',
          berserker_necklace: 'Cinderkin necklace',
          zulrahs_scales: 'Nagrath’s scales',
          tanzanite_fang: 'Hollow fang',
          magic_fang: 'Bright fang',
          serpentine_visage: 'Nagrath’s crest',
          zulrahs_venom: 'Nagrath’s venom gland',
          toxic_blowpipe: 'Bogpipe',
          trident_of_the_swamp: 'Nagrath’s trident',
          serpentine_helm: 'Nagrath’s helm',
          antidote_pp: 'Antidote++',
          compost_bucket: 'Bottomless compost bucket',
          tangleroot: 'Knotroot',
          small_pouch: 'Small essence pouch',
          medium_pouch: 'Medium essence pouch',
          large_pouch: 'Large essence pouch',
          giant_pouch: 'Giant essence pouch',
          spar_dummy: 'Sparring dummy',
          barrows_spirit: 'Buried Brothers spirit',
          clue_scroll_herald: 'Herald clue scroll',
          golden_spade: 'Giant golden spade',
          team_cape_red: 'Red team cape',
          team_cape_blue: 'Blue team cape',
          team_cape_green: 'Green team cape',
          team_cape_yellow: 'Yellow team cape',
          amulet_of_glory: 'Wayfarer’s amulet',
          vale_forged_robe: 'Vale-forged robe top',
          trainee_sword: "Trainee's sword",
          trainee_bow: "Trainee's bow",
          trainee_staff: "Trainee's staff",
          goblin_scout_hood: 'Goblin scout’s hood',
          ironjaw_riveter: 'Ironjaw’s riveter',
          mystic_boots: 'Starweave boots',
          infinity_boots: 'Voidweave boots',
          dagannoth_bones: 'Krakhorn bones',
          hydra_eye: 'Hydra’s eye',
          hydra_fang: 'Hydra’s fang',
          hydra_heart: 'Hydra’s heart',
          eternal_slayer_helm: 'Eternal Slayer helmet',
          slayer_idol: 'uWu',
          lamp_1h: '1-hour bonus XP lamp',
          lamp_3h: '3-hour bonus XP lamp',
          frost_pet: 'Grumpling',
          sous_chef_rat: 'Sous-chef rat',
          mud_battlestaff: 'Alchemist’s mudstaff',
          smoke_battlestaff: 'Alchemist’s smokestaff',
          golden_ticket: 'Golden raffle ticket',
          squeak_mallet: 'Grumplin squeaker',
          guam_seed: 'Sparleaf seed',
          tarromin_seed: 'Keenleaf seed',
          ranarr_seed: 'Vesperwort seed',
          kwuarm_seed: 'Furyroot seed',
          torstol_seed: 'Fangbane seed',
          lantadyme_seed: 'Emberbane seed',
          herald_satchel: 'Herald’s satchel',
          herald_gilding: 'Herald’s gilding',
          candy_scythe: 'Candy cane scythe',
        },
        idAliases: {
          '*': {
            ancestral_hat: 'Malzareth’s hat',
            ancestral_top: 'Malzareth’s robe top',
            ancestral_bottom: 'Malzareth’s robe bottom',
            veyl_hat: 'Veyl’s hat',
            veyl_top: 'Veyl’s robe top',
            veyl_bottom: 'Veyl’s robe bottom',
            xerician_hat: 'Warlock’s hat',
            xerician_top: 'Warlock’s top',
            xerician_bottom: 'Warlock’s robe',
            mystic_hat: 'Starweave hat',
            mystic_top: 'Starweave robe top',
            mystic_bottom: 'Starweave robe bottom',
            mystic_boots: 'Starweave boots',
            splitbark_hat: 'Barkweave helm',
            splitbark_top: 'Barkweave body',
            splitbark_bottom: 'Barkweave legs',
            infinity_hat: 'Voidweave hat',
            infinity_top: 'Voidweave top',
            infinity_bottom: 'Voidweave bottoms',
            infinity_boots: 'Voidweave boots',
            gutrots_seal: 'Gutrot’s signet',
            ironjaw_riveter: 'Ironjaw’s riveter',
            tanzanite_fang: 'Hollow fang',
            magic_fang: 'Bright fang',
            serpentine_visage: 'Nagrath’s crest',
            zulrahs_scales: 'Nagrath’s scales',
            zulrahs_venom: 'Nagrath’s venom gland',
            runite_bar: 'Runic bar',
            runite_ore: 'Runic ore',
            soapbox: 'The Soapbox',
            lamp_1h: '1-hour bonus XP lamp',
            clue_scroll_herald: 'Herald clue scroll',
            a_herald_clue: 'Herald clue scroll',
          },
          dark_wizard: {
            xerician_hat: 'Warlock’s hat',
            xerician_top: 'Warlock’s top',
            xerician_bottom: 'Warlock’s robe',
          },
        },
        drops: {
          malzareth: [
            'Chainbreaker claws|100|R',
            'Malzareth’s eye|100|R',
            'Malzareth’s hat|167|R',
            'Malzareth’s robe top|167|R',
            'Malzareth’s robe bottom|167|R',
            'Twistroot bow|500|V',
            'The Chainling|400|V',
          ],
          crimson_depths: [
            'Rosethorn defender|90|R',
            'Bloodflame cape|90|R',
            'Ashen Hunter hood|151|R',
            'Ashen Hunter body|151|R',
            'Ashen Hunter chaps|151|R',
            'Bloodsteel Spire|690|V',
            'Lil Gorgulch|350|V',
          ],
          raids: [
            'Chainbreaker claws|100|R',
            'Malzareth’s eye|100|R',
            'Malzareth’s hat|167|R',
            'Malzareth’s robe top|167|R',
            'Malzareth’s robe bottom|167|R',
            'Twistroot bow|500|V',
            'The Chainling|400|V',
            'Rosethorn defender|90|R',
            'Bloodflame cape|90|R',
            'Ashen Hunter hood|151|R',
            'Ashen Hunter body|151|R',
            'Ashen Hunter chaps|151|R',
            'Bloodsteel Spire|690|V',
            'Lil Gorgulch|350|V',
          ],
          mayor: [
            'Lil Wick|750|V',
            'The Soapbox|300|V',
            'Campaign trail|300|V',
            'Landslide name|300|V',
            '1-hour bonus XP lamp|30|R',
            'Herald clue scroll|20|R',
          ],
        },
        tiers: {
          'Raw lobster': 'U',
        },
        items: {
          'Hunter’s cloak': { rarity: 'Very rare', note: '1/100 from superior slayer monsters · Very rare' },
          'Giant golden spade': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Squeaky mallet': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Bottomless teacup': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          Halo: { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Red team cape': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Blue team cape': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Green team cape': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Yellow team cape': { rarity: 'Rare', note: '1/96 per easy casket · Rare' },
          'Magic shortbow': { rarity: 'Rare', note: '1/68 per hard casket · Rare' },
          'Rune crossbow': { rarity: 'Rare', note: '1/68 per hard casket · Rare' },
          'Ranger boots': { rarity: 'Rare', note: '1/68 per hard casket · Rare' },
          'Robin hood hat': { rarity: 'Rare', note: '1/68 per hard casket · Rare' },
          'Wayfarer’s amulet': { rarity: 'Rare', note: '1/135 per hard casket · Rare' },
          'Vale-forged pickaxe': { rarity: 'Rare', note: '1/160 per master casket · Rare' },
          'Vale-forged axe': { rarity: 'Rare', note: '1/160 per master casket · Rare' },
          'Vale-forged hood': { rarity: 'Rare', note: '1/80 per master casket · Rare' },
          'Vale-forged robe top': { rarity: 'Rare', note: '1/80 per master casket · Rare' },
          'Vale-forged robe bottom': { rarity: 'Rare', note: '1/80 per master casket · Rare' },
          'Wayfarer’s cloak': { rarity: 'Very rare', note: '1/250 per master casket · Very rare' },
          'Herald’s satchel': { rarity: 'Very rare', note: '1/75 per Herald casket · Very rare' },
          '3-hour bonus XP lamp': { rarity: 'Rare', note: '1/30 per Herald casket · Rare' },
          'Herald’s gilding': { rarity: 'Rare', note: '1/20 per Herald casket · Rare' },
          'Lantern of lost trails': { rarity: 'Very rare', note: '1/300 per secret cache · Very rare' },
          'Ring of fortune': { rarity: 'Very rare', note: '1/10,000 from every boss · Very rare' },
          'Candy cane scythe': { rarity: 'Rare', note: '1/150 per Frostfall gift box · Rare' },
          'Black Santa hat': { rarity: 'Rare', note: '1/60 per Frostfall gift box · Rare' },
          Rocky: { rarity: 'Very rare', note: '1/40,000 per steal · Very rare' },
          'Giant squirrel': { rarity: 'Very rare', note: '1/3,000 per rooftop lap · Very rare' },
          Heron: { rarity: 'Very rare', note: '1/8,000 per catch in the Fishing Guild · Very rare' },
          Riftling: { rarity: 'Very rare', note: '1/120,000 per essence · Very rare' },
          'Sparring dummy': { rarity: 'Very rare', note: '1/5,000 per kill in an Attack style · Very rare' },
          'Ogre whelp': { rarity: 'Very rare', note: '1/5,000 per kill in a Strength style · Very rare' },
          'Tortoise knight': { rarity: 'Very rare', note: '1/5,000 per kill in a Defence style · Very rare' },
          'Spectral archer': { rarity: 'Very rare', note: '1/5,000 per kill with Ranged · Very rare' },
          Familiar: { rarity: 'Very rare', note: '1/5,000 per kill with Magic · Very rare' },
          'Halo moth': { rarity: 'Very rare', note: '1/10,000 per bone · Very rare' },
          'Potion toad': { rarity: 'Very rare', note: '1/6,000 per kill · Very rare' },
          'Abyssal imp': { rarity: 'Very rare', note: '1/6,000 per Slayer task kill · Very rare' },
          'Sous-chef rat': { rarity: 'Very rare', note: '1/35,000 per dish · Very rare' },
          'Anvil pup': { rarity: 'Very rare', note: '1/4,000 per item smithed · Very rare' },
          Woodpecker: { rarity: 'Very rare', note: '1/30,000 per item fletched · Very rare' },
          'Gem beetle': { rarity: 'Very rare', note: '1/35,000 per item crafted · Very rare' },
          'Herb bee': { rarity: 'Very rare', note: '1/50,000 per potion or herb · Very rare' },
          Canary: { rarity: 'Very rare', note: '1/30,000 per ore · Very rare' },
          Stumpy: { rarity: 'Very rare', note: '1/15,000 per log · Very rare' },
          'Buried Brothers spirit': { rarity: 'Very rare', note: '1/750 per chest · Very rare' },
          Truffle: { rarity: 'Very rare', note: '1/1,000 per master casket, 1/2,500 per hard one · Very rare' },
          Grumpling: { rarity: 'Very rare', note: '1/400 from the Grumplin, Frostfall 2026 · Very rare' },
          Knotroot: { rarity: 'Rare', note: '1/100 per herb patch · Rare' },
          'Star sprite': { rarity: 'Always', note: 'for 15,000 stardust, not a drop' },
          'Purse mimic': { rarity: 'Always', note: 'bought from Herbert, not a drop' },
          Glitchbug: { rarity: 'Always', note: 'for beta testers, not a drop' },
          'Imbued heart': { rarity: 'Very rare', note: '1/100 from superior slayer monsters · Very rare' },
          'Eternal gem': { rarity: 'Very rare', note: '1/100 from superior slayer monsters · Very rare' },
          'Clue scroll easy': { rarity: 'Rare', note: 'Rare' },
          'Clue scroll hard': { rarity: 'Rare', note: 'Rare' },
          'Clue scroll master': { rarity: 'Rare', note: 'Rare' },
          'Herald clue scroll': { rarity: 'Rare', note: 'Rare' },
        },
      };
      // Pets have no icon file; their pictures come from the Collection log.
      const PETS = new Set(
        `gutrotjr pebble sproutling littleignarok thechainling elderdrakeling whirlet littlearchmage broodling noon rocky
        giantsquirrel heron snakeling bloomling knotroot riftling sparringdummy ogrewhelp tortoiseknight spectralarcher familiar halomoth
        potiontoad abyssalimp souschefrat anvilpup woodpecker gembeetle herbbee canary stumpy buriedbrothersspirit truffle lilwick
        lilgorgulch peeper jellyling rexjr primejr supremejr vexling starsprite glitchbug pursemimic grumpling`.split(
          /\s+/,
        ),
      );
      const PAW =
        'data:image/svg+xml,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="#e8d9b8" stroke="#14181f" stroke-width="1.2"><ellipse cx="5" cy="11" rx="2.3" ry="3"/><ellipse cx="9.4" cy="6.6" rx="2.4" ry="3.2"/><ellipse cx="14.6" cy="6.6" rx="2.4" ry="3.2"/><ellipse cx="19" cy="11" rx="2.3" ry="3"/><path d="M12 11.4c3.2 0 6 3.6 6 6.3 0 2-1.6 2.9-3.2 2.9-1.100 0-1.800-.5-2.800-.5s-1.700.5-2.800.5C7.600 20.600 6 19.700 6 17.700c0-2.700 2.800-6.300 6-6.300z"/></g></svg>',
        );
      const ANY_PET = { rarity: 'Very rare', n: 0, note: 'pet, odds not known here' };
      // One in 20 pets is golden, until you have that one in gold.
      const GOLD_ODDS = 20;
      const goldKey = pet => 'golden' + pet.replace(/^the/, '');
      const GOLD_PETS = new Map([...PETS].map(pet => [goldKey(pet), pet]));
      const GOLD_PAW = PAW.replace(encodeURIComponent('#e8d9b8'), encodeURIComponent('#f2c14e'));
      const goldName = pet => 'Golden ' + capital(displayName(pet).replace(/^the /i, ''));

      function goldEntry(pet) {
        if (!pet) return { rarity: 'Very rare', n: 0, note: '1 in ' + GOLD_ODDS + ' pets · Very rare', golden: true };
        if (pet.n > 0) return { rarity: 'Very rare', n: pet.n * GOLD_ODDS, golden: true };
        const odds = /1\/[\d,]+/.test(pet.note || '');
        return {
          rarity: 'Very rare',
          n: 0,
          golden: true,
          note: !odds
            ? '1 in ' + GOLD_ODDS + ' of these pets · Very rare'
            : pet.note
                .replace(/1\/([\d,]+)/g, (all, n) => '1/' + formatNumber(Number(n.replace(/,/g, '')) * GOLD_ODDS))
                .replace(/ · [^·]*$/, ' · Very rare'),
        };
      }

      const FIXED_ITEMS = new Map(
        Object.entries(CORRECTIONS.items).map(([name, e]) => [
          canonKey(name),
          { rarity: e.rarity, n: 0, note: e.note },
        ]),
      );
      for (const [id, name] of Object.entries(CORRECTIONS.gameNames)) {
        if (!(id in CORRECTIONS.idAliases['*'])) CORRECTIONS.idAliases['*'][id] = name;
      }
      const correctionNotes = [];

      // Builds the lookup tables from the drop data.
      function buildIndex(drops) {
        DROP_SOURCES.clear();
        WIKI_NAMES.clear();
        ITEM_ENTRIES.clear();
        typicalCache.clear();
        sourceMatchCache.clear();
        tableCache.clear();

        const tables = new Map();
        for (const [source, [name, text]] of Object.entries(drops)) {
          const t = { name, drops: new Map(), names: new Map() };
          for (const token of text.split(';')) {
            const [item, n, tier] = token.split('|');
            const key = canonKey(item);
            t.drops.set(key, { n: Number(n), rarity: TIER_NAMES[tier] });
            t.names.set(key, item);
          }
          tables.set(source, t);
        }

        correctionNotes.length = 0;
        for (const [item, tier] of Object.entries(CORRECTIONS.tiers)) {
          const key = canonKey(item);
          let found = false,
            same = true;
          for (const t of tables.values()) {
            const e = t.drops.get(key);
            if (!e) continue;
            found = true;
            if (e.rarity !== TIER_NAMES[tier]) {
              e.rarity = TIER_NAMES[tier];
              same = false;
            }
          }
          if (found && same) correctionNotes.push(item + ' → ' + TIER_NAMES[tier]);
        }
        for (const [source, list] of Object.entries(CORRECTIONS.drops)) {
          let t = tables.get(source);
          if (!t) {
            t = { name: CORRECTIONS.names[source] || idToName(source), drops: new Map(), names: new Map() };
            tables.set(source, t);
          }
          let same = true;
          for (const token of list) {
            const [item, n, tier] = token.split('|');
            const key = canonKey(item);
            const old = t.drops.get(key);
            if (!old || old.n !== Number(n) || old.rarity !== TIER_NAMES[tier]) same = false;
            t.drops.set(key, { n: Number(n), rarity: TIER_NAMES[tier] });
            t.names.set(key, item);
          }
          if (same) correctionNotes.push(CORRECTIONS.names[source] || source);
        }

        for (const [source, t] of tables) {
          DROP_SOURCES.set(source, { name: t.name, drops: t.drops });
          for (const [key, entry] of t.drops) {
            if (!WIKI_NAMES.has(key)) WIKI_NAMES.set(key, t.names.get(key));
            if (!ITEM_ENTRIES.has(key)) ITEM_ENTRIES.set(key, []);
            ITEM_ENTRIES.get(key).push(entry);
          }
        }
      }

      function typicalEntry(key) {
        if (typicalCache.has(key)) return typicalCache.get(key);

        let result = null;
        const list = ITEM_ENTRIES.get(key);
        if (list) {
          const counts = {};
          for (const e of list) counts[e.rarity] = (counts[e.rarity] || 0) + 1;
          const rarity = Object.keys(counts).sort(
            (a, b) => counts[b] - counts[a] || RARITY_RANK[a] - RARITY_RANK[b],
          )[0];
          const ns = list
            .filter(e => e.rarity === rarity)
            .map(e => e.n)
            .sort((a, b) => a - b);
          result = { rarity, n: ns[Math.floor(ns.length / 2)], typical: true };
        }

        typicalCache.set(key, result);
        return result;
      }

      // Readable name for a stored loot key.
      const MORE_NAMES = new Map();
      for (const id of ITEM_NAMES.keys()) {
        const name = itemName(id),
          plain = idToName(id);
        if (name.toLowerCase() !== plain.toLowerCase()) MORE_NAMES.set(canonKey(plain), name);
      }

      function displayName(key) {
        if (GOLD_PETS.has(key)) return goldName(GOLD_PETS.get(key));
        return (
          GAME_NAME_BY_KEY.get(aliasKey('', key)) ||
          WIKI_NAMES.get(aliasKey('', key)) ||
          BARROWS_GOLD_KEYS.get(key) ||
          MORE_NAMES.get(key) ||
          tracker.lootNames[key] ||
          key
        );
      }

      // True when entry a is rarer than entry b (higher tier, or longer odds).
      function isRarer(a, b) {
        const ra = RARITY_RANK[a.rarity];
        const rb = RARITY_RANK[b.rarity];
        return ra < rb || (ra === rb && a.n > b.n);
      }

      const ID_ALIASES = CORRECTIONS.idAliases;
      const GAME_NAME_BY_KEY = new Map();
      for (const name of Object.values(CORRECTIONS.idAliases['*'])) GAME_NAME_BY_KEY.set(canonKey(name), name);
      const ALIAS_BY_KEY = { '*': new Map() };
      for (const [scope, map] of Object.entries(ID_ALIASES)) {
        const m = (ALIAS_BY_KEY[scope] = ALIAS_BY_KEY[scope] || new Map());
        for (const [id, wikiName] of Object.entries(map)) m.set(canonKey(id), canonKey(wikiName));
      }

      // The Wiki key an item id stands for in this monster's table, or the id's own key.
      function aliasKey(source, key) {
        const scoped = ALIAS_BY_KEY[source];
        return (scoped && scoped.get(key)) || ALIAS_BY_KEY['*'].get(key) || key;
      }

      function nameTokens(name) {
        return String(name)
          .toLowerCase()
          .replace(/[’']/g, '')
          .split(/[^a-z0-9]+/)
          .filter(Boolean)
          .map(t => (t === 'med' ? 'medium' : t))
          .map(t => (t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t))
          .filter(t => t !== 'of' && t !== 'the' && t !== 'a' && t !== 'an');
      }

      // The odds an item has in this monster's own Wiki table.
      function sourceEntry(source, key) {
        const ov =
          tracker.rarityOverrides[key] ||
          tracker.rarityOverrides[aliasKey(source, key)] ||
          tracker.rarityOverrides[canonKey(displayName(key))];
        if (ov) return ov;
        if (GOLD_PETS.has(key)) return goldEntry(sourceEntry(source, GOLD_PETS.get(key)));

        const table = tableFor(source);
        const exact = table && table.drops.get(aliasKey(source, key));
        if (exact) return exact;

        const fixed = FIXED_ITEMS.get(aliasKey(source, key));
        if (fixed) return fixed;
        if (source === 'pets') return ANY_PET;
        if (!table) return null;

        const cacheKey = source + '|' + key;
        if (sourceMatchCache.has(cacheKey)) return sourceMatchCache.get(cacheKey);

        let found = null;
        const mine = nameTokens(tracker.lootNames[key] || key);

        if (mine.length >= 2) {
          const hits = [];
          for (const [otherKey, entry] of table.drops) {
            const taken = tracker.lootSources[otherKey];
            if (taken && taken[source] > 0) continue;

            const theirs = nameTokens(WIKI_NAMES.get(otherKey) || '');
            const [small, big] = mine.length <= theirs.length ? [mine, theirs] : [theirs, mine];
            if (small.length >= 2 && small.every(t => big.includes(t))) hits.push(entry);
          }
          if (hits.length === 1) found = hits[0];
        }

        sourceMatchCache.set(cacheKey, found);
        return found;
      }

      const MONSTER_NAMES = CORRECTIONS.names;
      const SOURCE_ALIASES = CORRECTIONS.sourceAliases;

      // The Wiki table for a save monster id: its own slug, an alias, or a table with the same name.
      function tableFor(source) {
        if (!source) return null;
        const direct = DROP_SOURCES.get(source);
        if (direct) return direct;
        if (tableCache.has(source)) return tableCache.get(source);

        let found = DROP_SOURCES.get(SOURCE_ALIASES[source]) || null;
        if (!found) {
          const want = canonKey(MONSTER_NAMES[source] || idToName(source));
          for (const t of DROP_SOURCES.values()) {
            if (canonKey(t.name) === want) {
              found = t;
              break;
            }
          }
        }
        tableCache.set(source, found);
        return found;
      }

      try {
        localStorage.removeItem('idlevale-kill-tracker-wiki');
      } catch (e) {}

      buildIndex(WIKI_DROPS);

      function lootRarityInfo(key) {
        const total = tracker.lootItems[key] || 0;
        const parts = [];
        let counted = 0;

        for (const [source, qty] of Object.entries(tracker.lootSources[key] || {})) {
          if (!(qty > 0)) continue;
          counted += qty;
          parts.push({
            source,
            qty,
            entry: sourceEntry(source, key) || typicalEntry(aliasKey(source, key)),
          });
        }

        if (total > counted) {
          parts.push({
            source: '',
            qty: total - counted,
            entry: sourceEntry('', key) || typicalEntry(aliasKey('', key)),
          });
        }
        parts.sort((a, b) => b.qty - a.qty);

        let best = null;
        for (const p of parts) {
          if (p.entry && (!best || isRarer(p.entry, best))) best = p.entry;
        }
        if (BARROWS_GOLD_KEYS.has(key)) best = { rarity: 'Gold', n: 129 };

        return { rarity: best ? best.rarity : null, n: best ? best.n : 0, parts };
      }

      function fmtOdds(n) {
        return n >= 10 ? Math.round(n).toLocaleString() : String(+n.toFixed(1));
      }

      // Tooltip of a loot row.
      function lootTooltip(info) {
        return info.parts
          .map(p => {
            let where;
            if (p.source === '#chest') where = 'Chest';
            else if (p.source === '#casket') where = 'Clue casket';
            else if (p.source.startsWith('#casket:')) where = sourceName(p.source).replace(/s$/, '');
            else if (!p.source) where = 'Earlier loot';
            else where = sourceName(p.source);

            const e = p.entry;
            const odds = !e
              ? ''
              : e.note
                ? ' · ' + e.note
                : e.typical
                  ? ` · usually ${e.rarity}`
                  : e.rarity === 'Always'
                    ? ' · always'
                    : ` · 1/${fmtOdds(e.n)} ${e.rarity}`;
            return `${where}: ${formatNumber(p.qty)}${odds}`;
          })
          .join('\n');
      }

      // ------------------------------------------------------------
      // Game data
      // ------------------------------------------------------------

      const RAID_SAVE_KEYS = { malzareth: 'raid', crimson_depths: 'raid2' };
      const RAID_LOOT_KEYS = { malzareth: 'raids', crimson_depths: 'raids2' };

      function readRaids(data) {
        const out = {};
        for (const [id, key] of Object.entries(RAID_SAVE_KEYS)) {
          const r = data[key];
          if (!r || typeof r !== 'object') continue;
          out[id] = {
            done: Number(r.done) || 0,
            runs: Number(r.runs) || 0,
            fails: Number(r.fails) || 0,
            uniques: Number(r.uniques) || 0,
            inRun: !!r.run,
            secs: r.last && r.last.how === 'clear' ? Math.floor((Number(r.last.ticks) || 0) * 0.6 + 1e-6) : 0,
            last: r.last ? JSON.stringify([r.last.how, r.last.ticks, r.last.pts, r.last.got]) : '',
            best: (Number(r.best) || 0) * 0.6,
          };
        }
        return out;
      }

      function readGameData() {
        try {
          const data = gameSave();
          if (!data) return null;

          return {
            total: Number(data.stats?.kills) || 0,
            monsters: data.c?.kills || {},
            loot: data.loot && typeof data.loot === 'object' ? data.loot : null,
            gold: data.petGold && typeof data.petGold === 'object' ? data.petGold : null,
            raids: readRaids(data),
            storm:
              data.tempo && typeof data.tempo === 'object'
                ? {
                    done: Number(data.tempo.done) || 0,
                    best: Math.floor((Number(data.tempo.fastest) || 0) * 0.6 + 1e-6),
                    mins: Number((data.tempo.last || {}).mins) || 0,
                  }
                : null,
            data,
          };
        } catch (e) {
          return null;
        }
      }

      // ------------------------------------------------------------
      // Tracker storage
      // ------------------------------------------------------------

      function loadTracker() {
        let saved = {};

        try {
          saved = JSON.parse(localStorage.getItem(TRACKER_KEY)) || {};
        } catch (e) {}

        const tracker = {
          trackerVersion: STORAGE_VERSION,
          aio: 1,

          sessionKills: saved.sessionKills || 0,
          monsterKills: saved.monsterKills || {},

          sessionChests: saved.sessionChests || 0,
          sessionClues: saved.sessionClues || 0,
          sessionStarted: saved.sessionStarted || Date.now(),
          chestStarted: saved.chestStarted || Date.now(),
          clueStarted: saved.clueStarted || Date.now(),
          lastChestTime: saved.lastChestTime || 0,
          lastClueTime: saved.lastClueTime || 0,

          lootItems: saved.lootItems || {},
          lootNames: saved.lootNames || {},
          lootSources: saved.lootSources || {},
          totalLootQuantity: saved.totalLootQuantity || 0,
          lootKills:
            saved.lootKills ||
            Object.assign(
              {},
              saved.monsterKills || {},
              saved.sessionChests ? { '#chest': saved.sessionChests } : {},
              saved.sessionClues ? { '#casket': saved.sessionClues } : {},
            ),
          lootIds: saved.lootIds || {},
          lootTimes: saved.lootTimes || {},
          lootGroup: saved.lootGroup === 'all' ? 'all' : 'monster',
          lootGlow: ['Off', 'Uncommon', 'Rare', 'Very rare'].includes(saved.lootGlow) ? saved.lootGlow : 'Uncommon',
          lootIcons: saved.lootIcons !== false,
          panelHidden: true,
          lootCollapsed: saved.lootCollapsed || {},
          lootOptsOpen: !!saved.lootOptsOpen,
          lootSort: ['recent', 'rarity', 'quantity', 'name'].includes(saved.lootSort) ? saved.lootSort : 'recent',
          lootSearch: typeof saved.lootSearch === 'string' ? saved.lootSearch.slice(0, 80) : '',
          monsterSort: ['session', 'lifetime', 'name'].includes(saved.monsterSort) ? saved.monsterSort : 'session',
          monsterSearch: typeof saved.monsterSearch === 'string' ? saved.monsterSearch.slice(0, 80) : '',
          activity:
            saved.activity && typeof saved.activity === 'object' && !Array.isArray(saved.activity)
              ? saved.activity
              : {},
          alertTier: ['Off', 'Uncommon', 'Rare', 'Very rare'].includes(saved.alertTier) ? saved.alertTier : 'Rare',
          alertSoundUser: !!saved.alertSoundUser,
          alertSound: !!saved.alertSoundUser && saved.alertSound === true,
          rareLog: Array.isArray(saved.rareLog) ? saved.rareLog.slice(-100) : [],
          raidClears:
            saved.raidClears && typeof saved.raidClears === 'object' && !Array.isArray(saved.raidClears)
              ? saved.raidClears
              : null,
          raidSession:
            saved.raidSession && typeof saved.raidSession === 'object' && !Array.isArray(saved.raidSession)
              ? saved.raidSession
              : {},
          raidRuns: Array.isArray(saved.raidRuns) ? saved.raidRuns.slice(-100).filter(r => r && r.secs > 0) : [],
          stormRuns: Array.isArray(saved.stormRuns) ? saved.stormRuns.slice(-100).filter(r => r && r.secs > 0) : [],
          caveRuns: Array.isArray(saved.caveRuns) ? saved.caveRuns.slice(-100).filter(r => r && r.secs > 0) : [],
          history: Array.isArray(saved.history) ? saved.history.slice(-50) : [],
          rarityOverrides:
            saved.rarityOverrides && typeof saved.rarityOverrides === 'object' && !Array.isArray(saved.rarityOverrides)
              ? saved.rarityOverrides
              : {},

          lootMessageCounts: saved.lootMessageCounts || {},

          supplies: saved.supplies && typeof saved.supplies === 'object' ? saved.supplies : {},
          suppliesOpen: saved.suppliesOpen && typeof saved.suppliesOpen === 'object' ? saved.suppliesOpen : {},
          suppliesGot: saved.suppliesGot && typeof saved.suppliesGot === 'object' ? saved.suppliesGot : {}, // Supplies dropped, by source
          suppliesShown: saved.suppliesShown === true,
          hourShown: saved.hourShown === true,
          raidTell: {
            notify: !!(saved.raidTell && saved.raidTell.notify),
            flash: !!(saved.raidTell && saved.raidTell.flash),
          },
          fights: saved.fights && typeof saved.fights === 'object' && !Array.isArray(saved.fights) ? saved.fights : {},
          suppliesClock: saved.suppliesClock && typeof saved.suppliesClock === 'object' ? saved.suppliesClock : {},

          cardBase:
            saved.cardBase && typeof saved.cardBase === 'object' && !Array.isArray(saved.cardBase)
              ? saved.cardBase
              : {},

          lastDrop:
            saved.lastDrop && typeof saved.lastDrop === 'object' && !Array.isArray(saved.lastDrop)
              ? saved.lastDrop
              : {},
          firstKill: plainObject(saved.firstKill),
          pinned: plainObject(saved.pinned),
          notes: plainObject(saved.notes),
          killGoals: plainObject(saved.killGoals),
          raidLog: Array.isArray(saved.raidLog)
            ? saved.raidLog.filter(r => r && typeof r.raid === 'string' && r.t > 0).slice(-200)
            : [],
          raidLogFrom: plainObject(saved.raidLogFrom), // When a raid's log was cleared
          ...(saved.pointsCopied === true ? { pointsCopied: true } : {}),
          raidStart: plainObject(saved.raidStart),
          days: plainObject(saved.days),
          muted: plainObject(saved.muted),
          unlisted: plainObject(saved.unlisted),
          quiet: Number(saved.quiet) || 0,
          lastRare:
            saved.lastRare && typeof saved.lastRare === 'object' && !Array.isArray(saved.lastRare)
              ? saved.lastRare
              : {},

          lastBackup: Number(saved.lastBackup) > 0 ? Number(saved.lastBackup) : 0,
          backupSnooze: Number(saved.backupSnooze) > 0 ? Number(saved.backupSnooze) : 0,
          welcomed: 'welcomed' in saved ? !!saved.welcomed : Object.keys(saved).length > 0,
          backupNever: !!saved.backupNever,

          position: saved.position || null,
          minimized: !!saved.minimized,
          activeView: saved.activeView || 'dashboard',
        };

        startQuiet(tracker);

        if ((saved.trackerVersion || 0) < STORAGE_VERSION) {
          tracker.sessionChests = 0;
          tracker.sessionClues = 0;
          tracker.chestStarted = Date.now();
          tracker.clueStarted = Date.now();
          tracker.lastChestTime = 0;
          tracker.lastClueTime = 0;
          tracker.lootItems = {};
          tracker.lootSources = {};
          tracker.lootTimes = {};
          tracker.lootKills = {};
          tracker.lastDrop = {};
          tracker.lastRare = {};
          tracker.totalLootQuantity = 0;
          tracker.lootMessageCounts = {};
        }

        const oldNames = tracker.lootNames;
        const mergedLoot = {};
        const mergedNames = {};
        for (const [rawKey, quantity] of Object.entries(tracker.lootItems)) {
          const key = canonKey(rawKey);
          if (!key) continue;
          mergedLoot[key] = (mergedLoot[key] || 0) + (Number(quantity) || 0);
          if (!mergedNames[key]) mergedNames[key] = oldNames[rawKey] || rawKey;
        }
        tracker.lootItems = mergedLoot;
        tracker.lootNames = mergedNames;

        return tracker;
      }

      const tracker = loadTracker();

      // Merges totals that were saved under two names for the same item.
      function migrateKeys(t) {
        const all = new Set([...Object.keys(t.lootItems), ...Object.keys(t.lootSources), ...Object.keys(t.lootNames)]);
        for (const key of all) {
          const nk = aliasKey('', key);
          if (nk === key) continue;
          if (key in t.lootItems) t.lootItems[nk] = (t.lootItems[nk] || 0) + t.lootItems[key];
          if (t.lootSources[key]) {
            const dest = t.lootSources[nk] || (t.lootSources[nk] = {});
            for (const [src, q] of Object.entries(t.lootSources[key])) dest[src] = (dest[src] || 0) + q;
          }
          if (t.lootNames[key] && !t.lootNames[nk]) t.lootNames[nk] = t.lootNames[key];
          if (t.lootIds[key] && !t.lootIds[nk]) t.lootIds[nk] = t.lootIds[key];
          delete t.lootItems[key];
          delete t.lootSources[key];
          delete t.lootNames[key];
          delete t.lootIds[key];
        }
        for (const r of t.rareLog) r.key = aliasKey('', r.key);
        for (const src of Object.values(t.lastDrop)) {
          for (const key of Object.keys(src)) {
            const nk = aliasKey('', key);
            if (nk !== key) {
              if (!(nk in src) || src[key] > src[nk]) src[nk] = src[key];
              delete src[key];
            }
          }
        }
        for (const r of Object.values(t.lastRare)) if (r && r.key) r.key = aliasKey('', r.key);
      }

      migrateKeys(tracker);

      let wiping = false;

      function saveTracker() {
        if (wiping) return;
        try {
          localStorage.setItem(TRACKER_KEY, JSON.stringify(tracker));
        } catch (e) {
          console.error('[IdleVale Tracker] Could not save tracker:', e);
        }
      }

      // ------------------------------------------------------------
      // Formatting
      // ------------------------------------------------------------

      function formatNumber(n) {
        return Math.floor(n || 0).toLocaleString();
      }

      function formatRate(n) {
        return (n || 0).toLocaleString(undefined, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        });
      }

      const ACTIVE_GAP_MS = 2 * 60 * 1000;
      const BOSS_GAP_MS = 10 * 60 * 1000;

      // Chests and clue caskets use the same clock with one fixed gap each.
      const FIXED_GAP_MS = { '#chests': 10 * 60 * 1000, '#clues': 30 * 60 * 1000 };

      function slowPace(a) {
        return a.prev > ACTIVE_GAP_MS && a.prev <= BOSS_GAP_MS;
      }

      function noteActive(key, kills, now) {
        const a = tracker.activity[key] || (tracker.activity[key] = { ms: 0, runs: 0, kills: 0, last: 0, prev: 0 });
        if (awayNow) {
          const n = Math.min(kills, awayTimed(key, kills)),
            was = a.ms;
          if (n > 0) a.ms += awayTime(key, a, now);
          a.runs += kills - n;
          a.kills += kills;
          a.prev = n > 0 && awayNow.ms / n <= BOSS_GAP_MS ? awayNow.ms / n : 0;
          a.last = now;
          timed[key] = { at: now, ms: a.ms - was + (owed[key] || 0) };
          delete owed[key];
          if (spent[key] !== undefined) spent[key] = 0;
          return;
        }
        const d = a.last ? fightTime(key, now - a.last) : 0,
          was = a.ms;
        const fixed = FIXED_GAP_MS[key];
        if (fixed) {
          if (a.last && d <= fixed) a.ms += d;
          else a.runs += kills;
        } else {
          if (a.last && (d <= ACTIVE_GAP_MS || (d <= BOSS_GAP_MS && slowPace(a)))) a.ms += d;
          else a.runs += kills;
          const since = d + (owed[key] || 0);
          a.prev = a.last && since <= BOSS_GAP_MS ? since : 0;
        }
        a.kills += kills;
        a.last = now;
        timed[key] = { at: now, ms: a.ms - was + (owed[key] || 0) };
        delete owed[key];
        if (spent[key] !== undefined) spent[key] = 0;
      }

      let awayNow = null;
      let quietUntil = 0;
      const owed = {};

      function startAway(away) {
        const what = away.label,
          plain = what.replace(/\s*\([^()]*\)$/, '');
        const named = /^fighting\b/i.test(what)
          ? namedFight(plain) || (Object.hasOwn(tracker.fights, plain) ? tracker.fights[plain] : '')
          : '';
        const killed = Object.keys(away.kills).filter(m => !CAVE_IDS.has(m));
        awayNow = Object.assign(away, {
          main: named || (killed.length === 1 ? killed[0] : ''),
          run: /^(?:raid|cinder cave)\b/i.test(what),
          fight: !!named || killed.length > 0,
        });
        quietUntil = Date.now() + 5000;
        awayNow.runs = {};
        for (const [source, key] of [
          ...Object.keys(RAIDS).map(id => [id, RAID_PREFIX + id]),
          ['fight_caves', CAVE_KEY],
          [STORM, STORM_KEY],
        ]) {
          const a = tracker.activity[key];
          awayNow.runs[source] = { start: (a && a.start) || 0, end: (a && a.end) || 0 };
        }
        for (const [key, a] of Object.entries(tracker.activity)) {
          if (!a || !a.last || key === CAVE_KEY || key === STORM_KEY || isRaidKey(key)) continue;
          if (Date.now() - away.ms - away.idle - a.last <= (FIXED_GAP_MS[key] || BOSS_GAP_MS))
            a.last = Math.min(Date.now(), a.last + away.idle);
        }
        for (const id in RAIDS) runBack(tracker.activity[RAID_PREFIX + id], away.idle);
        runBack(tracker.activity[CAVE_KEY], away.idle);
        runBack(tracker.activity[STORM_KEY], away.idle);
        if (awayNow.fight && !awayNow.run && away.ms > 0)
          for (const key of [awayNow.main, '#all']) {
            const a = tracker.activity[key];
            if (!a || !(a.ms > 0) || awayTimed(key, 1) > 0) continue;
            const ms = awayTime(key, a, Date.now());
            a.ms += ms;
            a.last = Date.now();
            owed[key] = (owed[key] || 0) + ms;
          }
      }

      // How many of these kills the time away is for.
      function awayTimed(key, kills) {
        if (!(awayNow.ms > 0)) return 0;
        const all = Object.values(awayNow.kills).reduce((a, n) => a + n, 0);
        if (key === '#all') return awayNow.run && !all ? kills : all;
        return key === awayNow.main ? awayNow.kills[key] || 0 : 0;
      }

      // The time busy, and what went by before it since the last kill if the clock was going.
      function awayTime(key, a, now) {
        const ahead = a.last ? now - a.last - awayNow.ms : Infinity;
        if (ahead < 0) return Math.max(0, now - a.last); // Part of it was counted already
        return awayNow.ms + (ahead <= (slowPace(a) ? BOSS_GAP_MS : ACTIVE_GAP_MS) ? ahead : 0);
      }

      const timed = {}; // Time added by the latest kill
      const cleared = {};

      function activeRate(key) {
        const a = tracker.activity[key];
        if (!a) return 0;
        const sinceLast = fightTime(
          key,
          (idleAt && !FIXED_GAP_MS[key] ? Math.max(idleAt, a.last) : Date.now()) - a.last,
        );
        const gap = FIXED_GAP_MS[key] || (slowPace(a) ? BOSS_GAP_MS : ACTIVE_GAP_MS);
        const ms = a.ms + (a.last && sinceLast <= gap ? sinceLast : 0);
        const n = a.kills - a.runs + (a.ms > 0 ? aheadOf(key) : 0);
        return ms > 0 && n > 0 ? n / (ms / 3600000) : 0;
      }

      const CAVE_KEY = '#cave';
      const CAVE_IDS = new Set([
        'tz_kih',
        'tz_kek',
        'tz_kek_sm',
        'tok_xil',
        'yt_mejkot',
        'ket_zek',
        'yt_hurkot',
        'tztok_jad',
      ]);
      const CAVE_BOSS = 'tztok_jad';
      const CAVE_GAP_MS = 10 * 60 * 1000;
      const CAVE_LIVE_MS = 5 * 60 * 1000;

      // Cinder Cave runs, timed by the game's own "Run time" message.
      function caveFresh(last) {
        return { ms: 0, runs: 0, kills: 0, end: 0, last: last || 0, prev: 0, v: 2 };
      }

      function caveState() {
        let a = tracker.activity[CAVE_KEY];
        if (!a || a.v !== 2) {
          a = tracker.activity[CAVE_KEY] = caveFresh(a && a.last);
          tracker.caveRuns = tracker.caveRuns.filter(r => r.g);
        }
        return a;
      }

      if (tracker.activity[CAVE_KEY]) caveState();

      function noteCave(now) {
        const a = caveState(),
          left = awayNow ? now - awayNow.ms - awayNow.idle : now;
        if (!(a.start > a.end) || left - a.last > CAVE_GAP_MS) a.start = left; // The first of a run
        a.last = now;
      }

      // Records a finished run.
      function addRun(a, secs, now) {
        const start = now - secs * 1000;
        const rest = a.end ? start - a.end : -1;
        if (a.back && rest < 0) a.ms += Math.max(0, now - a.end);
        else a.ms += secs * 1000 + (rest >= 0 && rest <= CAVE_GAP_MS ? rest : 0);
        delete a.back;
        a.kills += 1;
        a.end = now;
        a.last = Math.max(a.last, now);
      }

      function noteCleared(source, ms, n = 1) {
        const c = cleared[source] || (cleared[source] = { ms: 0, n: 0 });
        c.ms += ms;
        c.n += n;
      }

      // Runs that ended while you were away.
      const backRuns = {};

      function addAwayRuns(source, a, n, secs, now) {
        const left = now - awayNow.ms - awayNow.idle,
          was = a.ms,
          { start, end } = awayNow.runs[source];
        if (awayNow.ms > 0) {
          const going = start > end && start <= left && left - start <= RAID_LIVE_MS,
            near = (going ? start : left) - end <= CAVE_GAP_MS;
          const from = end && near ? end : going ? start : left;
          a.ms += Math.max(n === 1 ? secs * 1000 : 0, now - awayNow.idle - from);
          a.kills += n;
          noteCleared(source, a.ms - was, n);
        }
        a.end = now;
        a.back = 1;
        a.last = Math.max(a.last, now);
        backRuns[source] = { left: n - (secs > 0 ? 1 : 0), until: now + 60000 };
      }

      function isBackRun(source, now) {
        const b = backRuns[source];
        if (!b || !(b.left > 0) || now > b.until) return false;
        b.left--;
        return true;
      }

      // Idle time during a run that is still going doesn't count for it.
      function runBack(a, idle) {
        if (a && a.back && a.end) a.end = Math.min(Date.now(), a.end + idle);
      }

      function noteCaveRun(secs, now) {
        const a = caveState(),
          was = a.ms;
        if (!isBackRun('fight_caves', now)) {
          addRun(a, secs, now);
          noteCleared('fight_caves', a.ms - was);
        }
        tracker.caveRuns.push({ t: now, secs, g: 1 });
        if (tracker.caveRuns.length > 100) tracker.caveRuns.shift();
      }

      function caveRate(a) {
        a = a || tracker.activity[CAVE_KEY];
        return a && a.kills > 0 && a.ms > 0 ? a.kills / (a.ms / 3600000) : 0;
      }

      function fmtRun(secs) {
        const all = Math.round(secs),
          m = Math.floor(all / 60),
          r = all % 60;
        return m + ':' + (r < 10 ? '0' : '') + r;
      }

      function dropRows(table, saveLoot, done, max, tiers) {
        if (!table || !(done > 0)) return null;
        const owned = new Map(); // Key -> quantity
        if (saveLoot) {
          for (const [id, qty] of Object.entries(saveLoot)) {
            if (!(Number(qty) > 0)) continue;
            const k = aliasKey('', canonKey(idToName(id)));
            for (const alias of new Set([k, canonKey(displayName(k)), canonKey(idToName(id))])) {
              owned.set(alias, (owned.get(alias) || 0) + Number(qty));
            }
          }
        }
        const rows = [];
        for (const [key, e] of table.drops) {
          if (!e || e.typical || !(e.n >= 2) || !tiers.includes(e.rarity)) continue;
          const name = WIKI_NAMES.get(key) || idToName(key);
          const got = owned.get(key) || owned.get(canonKey(name)) || 0;
          const exp = done / e.n;
          rows.push({
            n: e.n,
            rarity: e.rarity,
            name: capital(name),
            odds: '1/' + fmtOdds(e.n),
            have: got > 0,
            text: got ? 'got ' + formatNumber(got) : fmtChance(chanceByNow(e.n, done)) + ' by now',
            about: (got ? 'Expected by now: ' : 'Not received yet. Expected by now: ') + +exp.toFixed(exp < 10 ? 1 : 0),
          });
        }
        if (!rows.length) return null;
        rows.sort((x, y) => y.n - x.n);
        return rows.slice(0, max);
      }

      // The cave's own drops (defender, pet...) for the Overview card, per completion (an Ignarok kill).
      function caveDrops() {
        const table = tableFor(CAVE_BOSS);
        if (!table) return null;
        const life = previous && previous.monsters ? Number(previous.monsters[CAVE_BOSS]) : NaN;
        const done = life > 0 ? life : sourceKills(CAVE_BOSS);
        // The game files cave loot under 'fight_caves' (older reads may use the boss id).
        const saveLoot =
          previous && previous.loot
            ? Object.assign({}, previous.loot.pets, previous.loot[CAVE_BOSS], previous.loot.fight_caves)
            : null;
        const rows = dropRows(table, saveLoot, done, 5, ['Uncommon', 'Rare', 'Very rare']);
        return rows ? { head: ['Drop chances', many(done, 'completion') + ', lifetime'], rows } : null;
      }

      // Average, best and last time of recent runs.
      function caveRunSummary() {
        return runSummary(tracker.caveRuns.filter(r => r.g).slice(-20));
      }

      function runSummary(runs) {
        return runTimes(runs.map(r => r.secs));
      }

      // [what, time] of the newest runs. `best`: the game's own best time, if it keeps one.
      function runTimes(secs, best = 0) {
        const n = secs.length,
          all = [];
        if (n > 1) all.push(['Average of ' + n, fmtRun(secs.reduce((a, s) => a + s, 0) / n)]);
        if (n > 1 || best > 0) all.push(['Best run', fmtRun(Math.min(...secs, best || Infinity))]);
        if (n) all.push(['Last run', fmtRun(secs[n - 1])]);
        return all;
      }

      // THE MAELSTROM: a skilling boss, counted in subdues.
      const STORM_KEY = '#storm',
        STORM = 'tempoross';
      const STORM_TELL_MS = 60 * 1000;
      let atStorm = false; // The status box says so

      function stormState() {
        return (
          tracker.activity[STORM_KEY] ||
          (tracker.activity[STORM_KEY] = Object.assign(caveFresh(Date.now()), { start: 0 }))
        );
      }

      // Called at every read, with what the status box says.
      function watchStorm(what) {
        const was = atStorm,
          now = Date.now(),
          old = tracker.activity[STORM_KEY];
        if (what) atStorm = /^(?:the\s+)?maelstrom\b/i.test(what);
        if (atStorm) stormState().last = now;
        else if (what && old && old.start > old.end && now - old.last > CAVE_GAP_MS) old.start = 0; // Left in the middle of a run
        if (old && old.miss && now - old.miss.t > STORM_TELL_MS) {
          const { n, t, mins } = old.miss,
            runs = tracker.stormRuns.slice(-20);
          const usual = mins * 60 || (runs.length ? runs.reduce((a, r) => a + r.secs, 0) / runs.length : 180);
          delete old.miss;
          for (let i = n - 1; i >= 0; i--) {
            const at = t - i * usual * 1000;
            if (at > old.end) addRun(old, old.end ? Math.min(usual, (at - old.end) / 1000) : usual, at);
            else old.kills += 1;
          }
          saveTracker();
        }
        return was !== atStorm;
      }

      function noteStormRun(secs, now) {
        const a = stormState();
        if (!isBackRun(STORM, now)) {
          addRun(a, secs, now);
          if (a.miss) {
            a.miss.n--;
            if (!a.miss.n) delete a.miss;
          } else a.told = { n: (a.told && now - a.told.t < STORM_TELL_MS ? a.told.n : 0) + 1, t: now };
        }
        tracker.stormRuns.push({ t: now, secs });
        if (tracker.stormRuns.length > 100) tracker.stormRuns.shift();
      }

      function stormFromSave(before, current, now) {
        const n = before.storm && current.storm ? current.storm.done - before.storm.done : 0;
        if (!(n > 0)) return false;
        const a = stormState(),
          left = awayNow ? now - awayNow.ms - awayNow.idle : now,
          known = a.told && left - a.told.t < STORM_TELL_MS ? Math.min(n, a.told.n) : 0;
        delete a.told;
        tracker.raidSession[STORM] = (tracker.raidSession[STORM] || 0) + n;
        if (tracker.lootKills[STORM] !== undefined) tracker.lootKills[STORM] += n;
        if (n > known) {
          if (awayNow) addAwayRuns(STORM, a, n - known, 0, now);
          else a.miss = { n: n - known + (a.miss ? a.miss.n : 0), t: now, mins: current.storm.mins };
        }
        lootRev++;
        return true;
      }

      // How many subdues the recorded loot is from.
      function stormKills(current) {
        const all = Number(((current.loot || {})[STORM] || {}).spirit_flakes) || 0,
          own = (tracker.lootSources[canonKey('spirit_flakes')] || {})[STORM] || 0;
        if (!current.storm || tracker.lootKills[STORM] !== undefined || !(all > 0 && own > 0)) return false;
        tracker.lootKills[STORM] = Math.max(1, Math.round(current.storm.done * Math.min(1, own / all)));
        delete tracker.lastDrop[STORM]; // Noted without a count
        delete tracker.lastRare[STORM];
        lootRev++;
        return true;
      }

      const stormLife = () => (previous && previous.storm ? previous.storm.done : 0);

      function stormSummary() {
        return runTimes(
          tracker.stormRuns.slice(-20).map(r => r.secs),
          previous && previous.storm ? previous.storm.best : 0,
        );
      }

      function stormDrops() {
        const done = stormLife(),
          rows = dropRows(
            tableFor(STORM),
            previous && previous.loot ? Object.assign({}, previous.loot.pets, previous.loot[STORM]) : null,
            done,
            5,
            ['Uncommon', 'Rare', 'Very rare'],
          );
        return rows ? { head: ['Drop chances', many(done, 'subdue') + ', lifetime'], rows } : null;
      }

      // Raids
      const RAIDS = {
        malzareth: { name: 'The Vaults of Malzareth', table: 'malzareth', re: /vault|malzareth/i },
        crimson_depths: { name: 'The Crimson Depths', table: 'crimson_depths', re: /crimson/i },
      };
      const RAID_PREFIX = '#raid:';
      const RAID_LIVE_MS = 2 * 60 * 60 * 1000;

      // The raid a chat name belongs to ('Vaults', 'Crimson Depths', ...) -> its id.
      function raidIdFor(text) {
        const t = String(text || '');
        for (const [id, r] of Object.entries(RAIDS)) if (r.re.test(t)) return id;
        return null;
      }

      function raidName(id) {
        return RAIDS[id] ? RAIDS[id].name : capital(String(id).replace(/_/g, ' '));
      }

      function isRaidKey(key) {
        return typeof key === 'string' && key.startsWith(RAID_PREFIX);
      }

      function raidState(id) {
        const key = RAID_PREFIX + id;
        let a = tracker.activity[key];
        if (!a || a.v !== 2) {
          a = tracker.activity[key] = Object.assign(caveFresh(a && a.last), { start: (a && a.start) || 0 });
        }
        return a;
      }

      if (!tracker.raidClears) {
        tracker.raidClears = {};
        for (const r of tracker.raidRuns) {
          const id = raidIdFor(r.raid) || (r.raid ? canonKey(r.raid) : 'malzareth');
          r.raid = id;
          tracker.raidClears[id] = (tracker.raidClears[id] || 0) + 1;
          tracker.raidSession[id] = (tracker.raidSession[id] || 0) + 1;
          addRun(raidState(id), r.secs, r.t);
        }
      }

      // The save has its own names for the raids' loot.
      const raidOfTable = Object.fromEntries(Object.entries(RAID_LOOT_KEYS).map(([id, table]) => [table, id]));
      const lootHome = from => raidOfTable[from] || from;
      const raidLoot = (loot, id) => loot && loot[RAID_LOOT_KEYS[id]];

      // The raid with this item in its table of uniques.
      function raidOfItem(itemKey) {
        for (const [id, r] of Object.entries(RAIDS)) {
          const t = tableFor(r.table);
          if (t && t.drops.has(itemKey)) return id;
        }
        return null;
      }

      (function moveOldRaidLoot() {
        let moved = false;
        const put = (all, from, to, join) => {
          if (!all || !(from in all)) return;
          all[to] = to in all ? join(all[to], all[from]) : all[from];
          delete all[from];
          moved = true;
        };
        const add = (a, b) => (Number(a) || 0) + (Number(b) || 0),
          keep = a => a;
        for (const [from, dest] of [
          ['raids', k => raidOfItem(k) || 'malzareth'],
          ['raids2', () => 'crimson_depths'],
        ]) {
          const main = dest('');
          for (const [key, srcs] of Object.entries(tracker.lootSources)) put(srcs, from, dest(key), add);
          put(tracker.lootKills, from, main, add);
          put(tracker.lootTimes, from, main, Math.max);
          for (const all of [tracker.lootCollapsed, tracker.pinned]) put(all, from, main, keep);
          // What dropped there counts against what was used there.
          const got = tracker.suppliesGot[from],
            clock = tracker.suppliesClock[main];
          if (got && clock && clock.used)
            for (const part of clock.n ? [clock.used] : [clock.used, (clock.base = clock.base || {})])
              for (const id in got) part[id] = (part[id] || 0) - got[id];
          put(tracker.suppliesGot, from, main, (a, b) => {
            const out = Object.assign({}, a);
            for (const id in b) out[id] = add(out[id], b[id]);
            return out;
          });
          if (from === 'raids' && tracker.lastDrop[from])
            for (const [k, v] of Object.entries(tracker.lastDrop[from]))
              (tracker.lastDrop[dest(k)] || (tracker.lastDrop[dest(k)] = {}))[k] = v;
          if (from === 'raids' && tracker.lastRare[from])
            tracker.lastRare[dest(tracker.lastRare[from].key)] = tracker.lastRare[from];
          for (const all of [tracker.lastDrop, tracker.lastRare])
            if (from in all) {
              delete all[from];
              moved = true;
            }
          for (const r of [
            ...tracker.rareLog,
            ...tracker.history.flatMap(h => (h && Array.isArray(h.notable) ? h.notable : [])),
          ])
            if (r && r.source === from) {
              r.source = dest(r.key);
              moved = true;
            }
        }
        if (moved) saveTracker();
      })();

      (function dropFalseClears() {
        const id = canonKey('Your raid ends'),
          wrong = tracker.raidRuns.filter(r => r.raid === id);
        if (!wrong.length && !(id in tracker.raidClears) && !(RAID_PREFIX + id in tracker.activity)) return;
        for (const r of wrong) {
          const day = tracker.days[dayOf(r.t)];
          if (day && day.c > 0) day.c--;
        }
        tracker.raidRuns = tracker.raidRuns.filter(r => r.raid !== id);
        for (const all of [tracker.raidClears, tracker.raidSession, tracker.lootKills, tracker.suppliesClock])
          delete all[id];
        for (const all of [tracker.activity, tracker.cardBase]) delete all[RAID_PREFIX + id];
        saveTracker();
      })();

      function noteRaidStart(id, now) {
        const a = raidState(id);
        a.start = now;
        a.saw = 0;
        a.last = Math.max(a.last, now);
      }

      function clearFromSave(before, current, now) {
        let found = false;
        for (const id of Object.keys(RAIDS)) {
          const b = before.raids && before.raids[id],
            c = current.raids && current.raids[id];
          if (!b || !c) continue;
          if (usedLast[id] === undefined) usedLast[id] = b.last;
          if (awayNow && c.done > b.done) {
            clearsAway(id, c.done - b.done, c.last !== b.last ? c.secs : 0, current, now);
            usedLast[id] = c.last;
            found = true;
            continue;
          }
          if (c.done - b.done !== 1) continue;
          const told = tracker.raidRuns.filter(r => r.raid === id && r.wait === 'save' && now - r.t < 600000).pop();
          if (told) delete told.wait;
          else if (c.secs > 0 && c.last !== usedLast[id]) {
            noteRaidRun(id, c.secs, now, 'chat');
            lootRev++;
          } else continue;
          usedLast[id] = c.last;
          found = true;
        }
        return found;
      }

      // Of several clears while you were away, the game keeps the time and the loot of the last one.
      function clearsAway(id, n, secs, current, now) {
        for (const r of tracker.raidRuns)
          if (r.raid === id && r.wait === 'save' && now - r.t < 600000) {
            delete r.wait;
            n--;
            if (Math.abs(r.secs - secs) <= 1) secs = 0;
          }
        const a = raidState(id);
        if (n < 1) return;
        addAwayRuns(id, a, n, secs, now);
        a.start = a.saw = current.raids[id].inRun ? 1 : 0;
        if (a.start) a.start = now + 1;
        if (secs > 0) {
          tracker.raidRuns.push({ t: now, secs, raid: id, wait: 'chat' });
          if (tracker.raidRuns.length > 100) tracker.raidRuns.shift();
          lootRev++;
        }
        const day = today(tracker.days);
        day.c = (day.c || 0) + n;
        for (const all of [tracker.raidClears, tracker.raidSession, tracker.lootKills]) all[id] = (all[id] || 0) + n;
      }

      // ------------------------------------------------------------
      // Raid points
      // ------------------------------------------------------------
      const LOG_KEEP = 200,
        OLD_POINTS = 'idlevale-raid-points-v1';
      const FULL_POINTS = { malzareth: 40000, crimson_depths: 40000 }; // A strong clear, with the full drop chance
      const numbers = list => (Array.isArray(list) ? list.filter(Number.isFinite).slice(0, 30) : []);
      const addAll = list => list.reduce((a, n) => a + n, 0);
      const allRooms = r => r.how === 'clear' && r.rooms && r.rooms.length > 0 && r.rooms.length === r.room;

      function withPoints(entry, room, pts, rooms, pet) {
        if (pet) entry.pet = true;
        if (!Number.isFinite(pts)) return entry;
        entry.pts = pts;
        if (room > 0) entry.room = room;
        const left = pts - addAll(rooms);
        if (rooms.length && left >= 0)
          entry.rooms = entry.how === 'clear' && rooms.length === room - 1 ? [...rooms, left] : rooms;
        return entry;
      }

      const raidSave = (read, id) => (read && read.data && read.data[RAID_SAVE_KEYS[id]]) || {};

      // What the raid that just ended has: its rooms only if it is the one seen in the save before.
      function pointsOf(entry, id, current) {
        const a = raidSave(previous, id),
          b = raidSave(current, id),
          ended = r => (Number(r.done) || 0) + (Number(r.fails) || 0);
        if (b.last.pet && goldFrom.has(id)) entry.gold = true;
        return withPoints(
          entry,
          Number(b.last.room) || 0,
          b.last.pts,
          a.run && ended(b) - ended(a) === 1 ? numbers(a.run.roomPts) : [],
          b.last.pet,
        );
      }

      // All points of the clears that share a line, less those of the raid with a line of its own.
      function pointsAway(id, current, own) {
        const a = raidSave(previous, id),
          b = raidSave(current, id),
          total = r => (r.pts || 0) - ((r.run && r.run.pts) || 0);
        const lost = (Number(b.fails) || 0) - (Number(a.fails) || 0) - (own && own.how !== 'clear' ? 1 : 0),
          n = total(b) - total(a) - ((own && own.pts) || 0);
        return lost === 0 && n > 0 && Number.isFinite(a.pts) ? { pts: n } : {};
      }

      // The list of the script "IdleVale Raid Points", copied once and only read.
      function copyOldPoints() {
        if (tracker.pointsCopied || !previous) return;
        let old;
        try {
          old = JSON.parse(localStorage.getItem(OLD_POINTS));
        } catch (e) {
          return;
        }
        if (!old || !Array.isArray(old.raids) || !old.raids.length) return;
        const idOf = key => Object.keys(RAID_SAVE_KEYS).find(id => RAID_SAVE_KEYS[id] === key);
        for (const [key, was] of Object.entries(old.seen || {})) {
          const d = previous.data && previous.data[key];
          if (was && was.ended > (d ? (Number(d.done) || 0) + (Number(d.fails) || 0) : 0)) return;
        }
        const log = tracker.raidLog,
          used = new Set(),
          near = (a, b) => Math.abs(a - b) < 600000;
        const find = test => {
          const e = log.find(l => !used.has(l) && test(l));
          if (e) used.add(e);
          return e;
        };
        for (const r of old.raids) {
          const id = r && idOf(r.raid);
          if (!id || !(r.t > 0) || !Number.isFinite(r.pts)) continue;
          const secs = Math.floor((Number(r.ticks) || 0) * 0.6 + 1e-6),
            how = String(r.how || '');
          let e = find(l => l.raid === id && !l.more && l.how === how && l.secs === secs && near(l.t, r.t));
          if (!e) {
            e = {
              t: r.t,
              raid: id,
              how,
              secs,
              used: {},
              got: [],
              copied: true,
              ...(typeof r.rare === 'string' ? { rare: r.rare } : {}),
            };
            log.push(e);
            used.add(e);
          }
          if (e.pts === undefined) withPoints(e, Number(r.room) || 0, r.pts, numbers(r.rooms), r.pet);
          const m = r.missed;
          if (!m || !(m.n > 0) || log.some(l => l.raid === id && l.more && near(l.t, r.t))) continue;
          log.push({
            t: r.t - 1,
            raid: id,
            how: 'clear',
            secs: 0,
            more: m.n,
            used: {},
            got: [],
            ...(m.pts > 0 ? { pts: m.pts } : {}),
          });
        }
        log.sort((a, b) => a.t - b.t);
        tracker.raidLog = log.slice(-LOG_KEEP);
        tracker.pointsCopied = true;
        logSig = '';
        saveTracker();
      }

      // The raid going on, or else the last one, for its card and for the score on screen.
      function raidPoints(id) {
        const d = raidSave(previous, id),
          run = d.run,
          full = FULL_POINTS[id] || 0,
          clears = tracker.raidLog.filter(r => r.raid === id && allRooms(r)),
          old = clears[clears.length - 1];
        const share = n =>
          !full ? '' : n >= full ? 'full drop chance' : Math.floor((100 * n) / full) + '% of full drop chance';
        const out = n => ({ n, full, part: full ? Math.min(100, (100 * n) / full) : -1, share: share(n) });
        if (run && Number.isFinite(run.pts)) {
          const rooms = numbers(run.roomPts),
            total = d.last && d.last.how === 'clear' ? d.last.room : old ? old.room : 0,
            at = [],
            room = Number(run.room) || 0;
          if (room) at.push('Room ' + room + (total >= room ? ' of ' + total : ''));
          if (total && room === total)
            at.push(
              'its points come at the end' +
                (old ? ' (+' + formatNumber(old.rooms[old.rooms.length - 1]) + ' last time)' : ''),
            );
          else if (rooms.length) at.push('last room +' + formatNumber(rooms[rooms.length - 1]));
          const by =
            old && rooms.length && old.rooms.length >= rooms.length
              ? addAll(rooms) - addAll(old.rooms.slice(0, rooms.length))
              : null;
          return {
            ...out(run.pts),
            live: true,
            lines: [
              at.join(' · '),
              by === null
                ? ''
                : !by
                  ? 'Level with your last clear'
                  : formatNumber(Math.abs(by)) + (by > 0 ? ' ahead of' : ' behind') + ' your last clear',
            ].filter(Boolean),
          };
        }
        const last = d.last;
        if (!last || !Number.isFinite(last.pts)) return null;
        const e = tracker.raidLog.findLast(r => r.raid === id && !r.more && r.pts === last.pts),
          at = [];
        if (e && allRooms(e)) at.push('Final room +' + formatNumber(e.rooms[e.rooms.length - 1]));
        if (last.ticks > 0) at.push(fmtRun(Math.floor(last.ticks * 0.6 + 1e-6)));
        if (d.bestPts > 0) at.push('best ' + formatNumber(d.bestPts));
        return { ...out(last.pts), live: false, clear: last.how === 'clear', lines: at.length ? [at.join(' · ')] : [] };
      }

      // The score on screen: just under the game's top bar, unless Style's layout has another place for it.
      const SCORE_EXAMPLE = {
        n: 16700,
        full: 40000,
        part: 41.75,
        share: '41% of full drop chance',
        live: true,
        lines: ['Room 5 of 9 · last room +5,950', 'Level with your last clear'],
      };
      const scoreHost = document.createElement('div'),
        SCORE_MS = 120000;
      let scoreOver = null,
        scoreSig = ''; // The raid that ended last: { id, until }
      scoreHost.id = 'idlevale-aio-raid-points';
      scoreHost.hidden = true;
      const scoreRoot = scoreHost.attachShadow({ mode: 'open' });
      scoreRoot.innerHTML = `
        <style>
            :host { all: initial; position: fixed; z-index: 3; pointer-events: none; transform: translateX(-50%); }
            :host([hidden]) { display: none; }
            div { max-width: calc(100vw - 20px); box-sizing: border-box; padding: 6px 14px 8px; border-radius: 12px; background: var(--score-bg, rgba(28, 32, 41, .92)); box-shadow: 0 3px 0 var(--score-shadow, #0c0e13);
                color: var(--score-ink, #a9b1c0); text-shadow: var(--score-glow, none); font: 600 13px/1.4 var(--ivt-font, Montserrat), system-ui, sans-serif; font-variant-numeric: tabular-nums; text-align: center; }
            b { color: var(--score-gold, #f2c14e); font-size: 16px; }
            i { display: block; height: 5px; margin-top: 5px; overflow: hidden; border-radius: 3px; background: var(--score-track, #14181f); }
            i::after { content: ''; display: block; width: var(--part, 0%); height: 100%; background: var(--score-good, #6fd07e); }
            i[hidden], small:empty { display: none; }
            small { display: block; margin-top: 4px; font-size: 12px; }
        </style>
        <div><b></b> <span></span><i></i><small></small></div>`;
      document.body.appendChild(scoreHost);
      onStop(() => scoreHost.remove());

      function drawScore() {
        const now = Date.now(),
          live = Object.keys(RAIDS).find(id => {
            const run = raidSave(previous, id).run;
            return run && Number.isFinite(run.pts);
          });
        if (live || (scoreOver && now > scoreOver.until)) scoreOver = null;
        const id = live || (scoreOver && scoreOver.id),
          wanted = alerts().raidPoints !== false && !document.getElementById('idlevale-raid-points');
        const p = wanted
          ? (id && raidPoints(id)) || (scoreHost.hasAttribute('data-example') ? SCORE_EXAMPLE : null)
          : null;
        scoreHost.hidden = !p;
        if (!p) return;
        const sig = JSON.stringify(p);
        if (sig !== scoreSig) {
          scoreSig = sig;
          const [n, note, bar, more] = ['b', 'span', 'i', 'small'].map(t => scoreRoot.querySelector(t));
          n.textContent = formatNumber(p.n);
          note.textContent = p.live
            ? (p.full ? '/ ' + formatNumber(p.full) : '') + ' points' + (p.share ? ' · ' + p.share + ' so far' : '')
            : 'points, ' + (p.clear ? 'raid cleared' + (p.share ? ' · ' + p.share : '') : 'raid over');
          bar.hidden = p.part < 0;
          bar.style.setProperty('--part', Math.max(0, p.part) + '%');
          more.textContent = p.lines.map((t, i) => (i ? t.charAt(0).toLowerCase() + t.slice(1) : t)).join(' · ');
        }
        scoreHost.style.visibility = document.body.matches('.titling, .peeking') ? 'hidden' : '';
        placeScore();
      }

      function placeScore() {
        if (scoreHost.hidden) return;
        const top = document.getElementById('top-c'),
          r = top && top.getBoundingClientRect(),
          s = top && getComputedStyle(top);
        const there = r && r.width > 0 && s.visibility !== 'hidden' && s.opacity !== '0',
          w = scoreHost.offsetWidth / 2 + 8,
          h = scoreHost.offsetHeight + 8;
        const x = there ? r.left + r.width / 2 : innerWidth / 2;
        scoreHost.style.left = Math.round(Math.max(w, Math.min(innerWidth - w, x))) + 'px';
        scoreHost.style.top = Math.round(!there ? 10 : r.bottom + h > innerHeight ? r.top - h : r.bottom + 10) + 'px';
      }

      onWindow('resize', placeScore);
      scoreHost.addEventListener('ivt-score', drawScore);

      // The clears before the last one share a line: how many, and what they dropped together.
      function logAwayClears(id, current, now) {
        const b = previous.raids && previous.raids[id],
          c = current.raids && current.raids[id],
          last = (current.data[RAID_SAVE_KEYS[id]] || {}).last;
        if (!awayNow || !b || !c) return;
        const own = last && c.last && c.last !== b.last ? last : null,
          more = c.done - b.done - (own && own.how === 'clear' ? 1 : 0);
        if (!(more > 0)) return;
        const table = RAID_LOOT_KEYS[id],
          had = (previous.loot && previous.loot[table]) || {},
          has = (current.loot && current.loot[table]) || {},
          got = {};
        for (const k in has) got[k] = (Number(has[k]) || 0) - (Number(had[k]) || 0);
        for (const g of own && Array.isArray(own.got) ? own.got : [])
          if (Array.isArray(g)) got[g[0]] = (got[g[0]] || 0) - (Number(g[1]) || 0);
        tracker.raidLog.push({
          t: now - 1,
          raid: id,
          how: 'clear',
          secs: 0,
          more,
          used: {},
          got: Object.entries(got)
            .filter(g => g[1] > 0)
            .sort((x, y) => y[1] - x[1])
            .slice(0, 40),
          ...pointsAway(id, current, own),
        });
      }

      // Adds a raid to the log: time, result, loot and supplies used.
      function logRaids(current, now) {
        let found = false;
        for (const id in RAIDS) {
          const b = previous.raids && previous.raids[id],
            c = current.raids && current.raids[id],
            raw = (current.data[RAID_SAVE_KEYS[id]] || {}).last;
          logAwayClears(id, current, now);
          if (!b || !c || !raw || !c.last || c.last === b.last) continue;
          const from = tracker.raidStart[id],
            used = {},
            all = tracker.supplies[id] || {};
          if (from && (!awayNow || (b.inRun && !c.inRun && c.runs === b.runs)))
            for (const k in all) {
              const n = all[k] - (from[k] || 0);
              if (n > 0) used[k] = n;
            }
          delete tracker.raidStart[id];
          tracker.raidLog.push(
            pointsOf(
              {
                t: now,
                raid: id,
                how: String(raw.how || ''),
                secs: Math.floor((Number(raw.ticks) || 0) * 0.6 + 1e-6),
                used,
                got: (Array.isArray(raw.got) ? raw.got : [])
                  .filter(g => Array.isArray(g) && typeof g[0] === 'string' && g[1] > 0)
                  .slice(0, 20)
                  .map(g => [g[0], Number(g[1])]),
                ...(typeof raw.rare === 'string' ? { rare: raw.rare } : {}),
              },
              id,
              current,
            ),
          );
          scoreOver = { id, until: now + SCORE_MS };
          while (tracker.raidLog.length > LOG_KEEP) tracker.raidLog.shift();
          found = true;
        }
        return found;
      }

      let logOpen = false,
        logSig = '',
        logOf = '';
      const roomsOpen = new Set(); // The raids whose rooms are shown, by time
      const lootText = got => got.map(g => formatNumber(g[1]) + ' × ' + itemName(g[0])).join(', ');

      function logRows(id) {
        const log = tracker.raidLog.filter(r => r.raid === id),
          from = Number(tracker.raidLogFrom[id]) || 0;
        const old = tracker.raidRuns
          .filter(r => r.raid === id && r.t > from && !log.some(l => Math.abs(l.t - r.t) < 60000))
          .map(r => ({ t: r.t, secs: r.secs, how: 'clear', old: true }));
        return [...log, ...old].sort((a, b) => b.t - a.t);
      }

      // Only the list: clears, loot and times stay.
      function clearRaidLog() {
        const id = logOf,
          kept = tracker.raidLog.filter(r => r.raid === id),
          from = tracker.raidLogFrom[id];
        if (!id) return;
        tracker.raidLog = tracker.raidLog.filter(r => r.raid !== id);
        tracker.raidLogFrom[id] = Date.now();
        nowUndo = {
          text: 'Raid log cleared.',
          until: Date.now() + NOW_UNDO_MS,
          undo() {
            tracker.raidLog = [...kept, ...tracker.raidLog].sort((a, b) => a.t - b.t).slice(-LOG_KEEP);
            if (from) tracker.raidLogFrom[id] = from;
            else delete tracker.raidLogFrom[id];
          },
        };
        saveTracker();
        renderNow();
      }

      function drawRaidLog(source) {
        const id = source && RAIDS[source] ? source : null;
        $('log-open').classList.toggle('hidden', !id);
        $('raid-box').classList.toggle('hidden', !id || !logOpen);
        const label = logOpen ? 'Hide raid log' : 'Raid log';
        if ($('log-open').textContent !== label) $('log-open').textContent = label;
        if (!id || !logOpen) return;
        const full = FULL_POINTS[id] || 0,
          hours = Number($('log-range').value),
          only = !!full && $('log-low').checked,
          since = hours ? Date.now() - hours * 3600000 : 0;
        const saved = logRows(id),
          all = saved.filter(r => r.t > since),
          sig = JSON.stringify([
            id,
            hours,
            only,
            saved.length,
            all.length,
            all.length ? [all[0].t, all[all.length - 1].t] : 0,
            [...roomsOpen],
          ]);
        if (sig === logSig) return;
        logSig = sig;
        logOf = id;
        const known = all.filter(r => !r.more && Number.isFinite(r.pts)),
          low = known.filter(r => r.pts < full),
          count = addAll(all.map(r => r.more || 1)),
          lost = all.filter(r => r.how !== 'clear').length;
        const line = (cls, text) => {
          const e = document.createElement('div');
          e.className = cls;
          e.textContent = text;
          return e;
        };
        const box = (name, value, more) => {
          const e = line('', name),
            b = document.createElement('b');
          b.textContent = value;
          e.append(b, more);
          return e;
        };
        const pets = all.filter(r => r.pet).length;
        $('log-low').parentElement.classList.toggle('hidden', !full);
        $('log-stats').replaceChildren(
          box('Raids', formatNumber(count), lost ? formatNumber(lost) + ' not cleared' : count ? 'All cleared' : ''),
          box(
            'Average points',
            known.length ? formatNumber(Math.round(addAll(known.map(r => r.pts)) / known.length)) : '–',
            known.length ? 'Lowest ' + formatNumber(Math.min(...known.map(r => r.pts))) : '',
          ),
          ...(full
            ? [
                box(
                  'Below ' + formatNumber(full),
                  formatNumber(low.length),
                  known.length ? 'of ' + formatNumber(known.length) : '',
                ),
              ]
            : []),
          box(
            'Uniques',
            formatNumber(all.filter(r => r.rare).length),
            pets ? 'and ' + formatNumber(pets) + (pets === 1 ? ' pet' : ' pets') : '',
          ),
        );
        $('log-clear').disabled = !saved.length;
        const rows = only ? low : all;
        $('raid-log').replaceChildren(
          ...(rows.length ? rows : [null]).map(r => {
            if (!r)
              return line(
                'muted',
                !saved.length
                  ? 'No raids yet.'
                  : only && all.length
                    ? 'None below ' + formatNumber(full) + '.'
                    : 'No raids in this time.',
              );
            const row = document.createElement('div'),
              top = document.createElement('div');
            row.className = 'rl';
            top.className = 'rl-top' + (r.how === 'clear' ? '' : ' bad');
            top.append(
              line(
                '',
                r.more
                  ? formatNumber(r.more) + (r.more === 1 ? ' more raid' : ' more raids') + ' while you were away'
                  : (r.how === 'clear' ? 'Cleared in ' : r.how === 'death' ? 'Died after ' : 'Ended after ') +
                      fmtRun(r.secs),
              ),
              line(
                'when',
                new Date(r.t).toLocaleString([], {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                }),
              ),
            );
            row.append(top);
            if (r.more && r.pts)
              row.append(line('muted', formatNumber(r.pts) + ' points' + (r.more > 1 ? ' together' : '')));
            else if (Number.isFinite(r.pts)) row.append(...pointsRow(r, full, line));
            if (r.rare)
              row.append(
                line('rare', 'Purple chest: ' + capital(displayName(aliasKey('', canonKey(idToName(r.rare)))))),
              );
            if (r.pet) row.append(line('rare', r.gold ? 'Golden pet!' : 'Pet!'));
            const got = (r.got || []).filter(g => g[0] !== r.rare),
              used = Object.entries(r.used || {}).sort((a, b) => b[1] - a[1]);
            if (got.length) row.append(line('', lootText(got)));
            if (used.length) row.append(line('muted', 'Used: ' + lootText(used)));
            if (!r.old && !r.more && !r.copied) {
              const b = document.createElement('button');
              b.type = 'button';
              b.className = 'share';
              b.textContent = 'Copy as a picture';
              b.addEventListener('click', () => shareRaid(r, b));
              row.append(b);
            }
            return row;
          }),
        );
      }

      // The points of a raid.
      function pointsRow(r, full, line) {
        const b = document.createElement('button'),
          open = roomsOpen.has(r.t),
          n = document.createElement('span'),
          more = document.createElement('span');
        b.type = 'button';
        b.className = 'rl-pts' + (r.how !== 'clear' ? ' bad' : r.pts < full ? ' low' : '');
        b.setAttribute('aria-expanded', String(open));
        n.textContent = formatNumber(r.pts) + ' points';
        more.textContent = open ? 'Hide rooms' : 'Rooms';
        b.append(n, more);
        b.addEventListener('click', () => {
          if (open) roomsOpen.delete(r.t);
          else roomsOpen.add(r.t);
          renderNow();
        });
        if (!open) return [b];
        if (!r.rooms) return [b, line('muted', 'Its rooms weren’t seen.')];
        const grid = line('rl-rooms', '');
        r.rooms.forEach((pts, i) => {
          const e = line('', 'Room ' + (i + 1)),
            v = document.createElement('b');
          v.textContent = formatNumber(pts);
          e.append(v);
          grid.append(e);
        });
        return [b, grid];
      }

      const usedLast = {};

      function clearFromChat(id, secs, now) {
        const open = tracker.raidRuns.filter(r => r.raid === id && r.wait === 'chat');
        const same = open.find(r => Math.abs(r.secs - secs) <= 1);
        if (!same && isBackRun(id, now)) {
          const last = tracker.raidRuns.findLastIndex(r => r.raid === id && r.wait === 'chat');
          tracker.raidRuns.splice(last < 0 ? tracker.raidRuns.length : last, 0, { t: now, secs, raid: id });
          return;
        }
        const told = same || open.find(r => now - r.t < 60000);
        if (told) delete told.wait;
        else noteRaidRun(id, secs, now, 'save');
      }

      // Records a raid clear.
      function noteRaidRun(id, secs, now, wait) {
        const a = raidState(id),
          was = a.ms;
        addRun(a, secs, now);
        noteCleared(id, a.ms - was);
        a.start = 0;
        a.saw = 0;
        tracker.raidRuns.push({ t: now, secs, raid: id, wait });
        const day = today(tracker.days);
        day.c = (day.c || 0) + 1;
        if (tracker.raidRuns.length > 100) tracker.raidRuns.shift();
        tracker.raidClears[id] = (tracker.raidClears[id] || 0) + 1;
        tracker.raidSession[id] = (tracker.raidSession[id] || 0) + 1;
        tracker.lootKills[id] = (tracker.lootKills[id] || 0) + 1;
      }

      function raidInRaid(a) {
        return !!(a && a.start && a.start > a.end && Date.now() - a.start <= RAID_LIVE_MS);
      }

      function raidWhen(a) {
        return a ? Math.max(a.last || 0, a.start || 0, a.end || 0) : 0;
      }

      // Status line while a raid is in progress.
      function raidProgress(id, a) {
        if (!raidInRaid(a)) return '';
        const elapsed = Math.max(0, Math.round((Date.now() - a.start) / 1000));
        const runs = tracker.raidRuns.filter(r => r.raid === id).slice(-20);
        let avg = runs.length ? runs.reduce((x, r) => x + r.secs, 0) / runs.length : 0;
        let basis = runs.length > 1 ? 'avg' : runs.length === 1 ? 'last clear' : '';
        if (!avg) {
          const saved = previous && previous.raids && previous.raids[id];
          if (saved && saved.best > 0) {
            avg = saved.best;
            basis = 'best clear';
          }
        }
        let text = 'In the raid ' + fmtRun(elapsed);
        if (avg > 0) {
          text +=
            elapsed < avg
              ? ' · est. finish ' +
                new Date(a.start + avg * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) +
                ' (' +
                basis +
                ' ' +
                fmtRun(avg) +
                ')'
              : ' · past your ' + basis + ' ' + fmtRun(avg);
        }
        return text;
      }

      // Average, best and last time of recent clears.
      function raidRunSummary(id) {
        return runSummary(tracker.raidRuns.filter(r => r.raid === id).slice(-20));
      }

      // Lifetime clears: the game's own count when the save has one, else what the chat showed.
      function raidLifetime(id) {
        const saved = previous && previous.raids && previous.raids[id];
        return { n: Math.max(saved ? saved.done : 0, tracker.raidClears[id] || 0), fromSave: !!saved };
      }

      // Updates the raid status from the save.
      function syncRaids(current, now) {
        if (!current || !current.raids) return;
        for (const [id, r] of Object.entries(current.raids)) {
          if (!r.inRun && !tracker.activity[RAID_PREFIX + id]) continue;
          const a = raidState(id);
          // A save of hours ago tells nothing of now: the run in it may have ended since.
          const at = current.data && current.data.savedAt > 0 ? Math.min(now, current.data.savedAt) : now;
          if (r.inRun && !(a.start > a.end && at - a.start <= RAID_LIVE_MS)) {
            a.start = now;
            a.last = Math.max(a.last, now);
            a.saw = 1;
          } else if (r.inRun) a.saw = 1;
          else if (a.saw && a.start && a.start > a.end) {
            a.start = 0;
            a.saw = 0;
          }
        }
      }

      // Drop chances for one raid's uniques, per clear.
      function raidDrops(id) {
        const info = RAIDS[id];
        const table = info && tableFor(info.table);
        if (!table) return null;
        const life = raidLifetime(id);
        const done = life.n;
        const saveLoot =
          previous && previous.loot ? Object.assign({}, previous.loot.pets, raidLoot(previous.loot, id)) : null;
        const rows = dropRows(table, saveLoot, done, 7, ['Uncommon', 'Rare', 'Very rare']);
        if (!rows) return null;
        const purple = purpleChests(id);
        return {
          head: ['Drop chances', many(done, 'clear') + (life.fromSave ? ', lifetime' : ' tracked')],
          rows: purple ? [...rows, purple] : rows,
        };
      }

      // The newest rare from this raid's own table.
      function raidLastRare(id) {
        const info = RAIDS[id];
        const table = info && tableFor(info.table);
        if (!table) return null;
        for (let i = tracker.rareLog.length - 1; i >= 0; i--) {
          const r = tracker.rareLog[i];
          if (r.source === id && table.drops.has(canonKey(displayName(r.key)))) return r;
        }
        return null;
      }

      let fightText = '',
        fightSince = 0,
        steady = false,
        fightNames = null,
        namesFor = -1;

      function watchFight() {
        const d = doing(),
          k = d.skill,
          sea = watchStorm(d.what);
        const text =
          /^idle\b/i.test(d.what) ||
          (!d.fight && k && k !== 'magic' && k !== 'prayer' && !FIGHT_SKILLS.has(k)) ||
          /^(?:\S+\s+)?(?:alch|enchant|teleport)/i.test(d.what)
            ? ''
            : d.what
                .replace(/\s*\([^()]*\)$/, '')
                .replace(/[\d,.%]+/g, '#')
                .slice(0, 80);
        const same = text === fightText,
          now = Date.now();
        if (d.what) {
          // Time spent fighting each monster, according to the status box.
          const id = text ? (same ? fightWas : '') : '';
          if (id) spent[id] = (spent[id] || 0) + now - lookedAt;
          if (boxText && d.what !== boxText) boxMoved = true;
          boxText = d.what;
        } else boxText = '';
        elsewhere = boxMoved && !!boxText && !d.fight;
        lookedAt = now;
        if (!same) {
          fightText = text;
          fightSince = Date.now();
          steady = false;
        }
        const news = watchTrip(d);
        fightWas = fightId();
        if (fightWas && spent[fightWas] === undefined) spent[fightWas] = 0;
        return news || !same || sea;
      }

      const spent = {};
      let fightWas = '',
        lookedAt = 0,
        boxText = '',
        boxMoved = false,
        elsewhere = false;
      // Fighting time since the last counted kill.
      const fightTime = (key, ms) => (boxText && spent[key] !== undefined ? Math.min(ms, spent[key]) : ms);
      // Live kills from the status box, which is ahead of the save.
      let run = null,
        first = true,
        idleAt = 0,
        hitAt = 0,
        hitId = '',
        lateAt = 0,
        savedAt = 0,
        ended = null;
      let carry = {}; // From trips that ended after the last save
      const aheadOf = id => Math.max(0, (carry[id] || 0) + (run && run.id === id ? run.n - run.atSave : 0));

      function endRun() {
        if (run) {
          carry[run.id] = (carry[run.id] || 0) + Math.max(0, run.n - run.atSave);
          ended = run;
        }
        run = null;
      }

      function watchTrip(d) {
        const loading = first,
          now = Date.now(),
          n = d.kills;
        first = false;
        if (/^idle\b/i.test(d.what)) {
          endRun();
          if (idleAt) return false;
          idleAt = now;
          return true;
        }
        const rested = !!idleAt;
        idleAt = 0;
        if (!d.fight) return rested;
        const id = fightId();
        if (!run || run.id !== id) {
          endRun();
          if (!id) return rested;
          const going = loading || n > 1 || (ended && ended.id === id && ended.n === n);
          run = { id, n: n || 0, atSave: going ? n || 0 : 0, seen: n !== null, synced: !going, shown: n !== null };
          if (run.n > run.atSave) {
            hitAt = now;
            hitId = id;
          }
          return true;
        }
        if (n !== null) run.shown = true;
        if (n === run.n && run.atSave > n && now - savedAt > 1200) run.atSave = n;
        if (n === null || n === run.n) return rested;
        if (!run.seen) {
          run.seen = true;
          if (n > 1) {
            run.n = run.atSave = n;
            run.synced = false;
            return rested;
          }
        }
        if (n < run.n) {
          const old = run;
          endRun();
          run = {
            id,
            n,
            atSave: n > 1 ? n : Math.max(0, old.atSave - old.n),
            seen: true,
            synced: n <= 1,
            shown: true,
            old: n ? null : old,
          };
        } else {
          if (run.old && n >= run.old.n) {
            carry[id] = (carry[id] || 0) - Math.max(0, run.old.n - run.old.atSave);
            run = run.old;
          }
          run.old = null;
          run.n = n;
        }
        if (run.n > run.atSave) {
          hitAt = now;
          hitId = id;
        }
        return true;
      }

      // Settles the live kills when a new save arrives.
      function settle(before, now) {
        const ids = new Set(Object.keys(carry));
        if (run) ids.add(run.id);
        const late = {};
        let some = false,
          unseen = 0;
        if (run && run.synced) {
          const seen = (carry[run.id] || 0) + run.n - run.atSave;
          unseen = Math.max(0, (now[run.id] || 0) - (before[run.id] || 0) - (run.shown ? Math.max(0, seen) : seen));
        }
        for (const id of ids) {
          const n = aheadOf(id);
          if (n > 0) some = true;
          if (
            n > Math.max(0, (now[id] || 0) - (before[id] || 0)) &&
            id === hitId &&
            Date.now() - hitAt < 2000 &&
            lateAt !== hitAt
          ) {
            late[id] = 1;
            lateAt = hitAt;
          }
        }
        carry = late;
        if (run) {
          run.atSave = run.n + unseen;
          savedAt = Date.now();
          run.synced = true;
          run.shown = false;
          if (run.old) run.old.atSave = run.old.n + unseen;
        }
        for (const id in tracker.cardBase) {
          const all = (tracker.monsterKills[id] || 0) + aheadOf(id);
          if (id.charAt(0) !== '#' && tracker.cardBase[id] > all) {
            tracker.cardBase[id] = all;
            some = true;
          }
        }
        return some;
      }

      // Learns which status text belongs to which monster.
      function learnFight(killed) {
        const all = tracker.fights,
          was = Object.hasOwn(all, fightText) ? all[fightText] : null;
        if (
          steady &&
          fightText &&
          !namedFight() &&
          killed.length === 1 &&
          was !== killed[0] &&
          was !== '' &&
          (was !== null || Object.keys(all).length < 500)
        ) {
          all[fightText] = was === null ? killed[0] : '';
        }
        steady = true;
      }

      function fightId() {
        if (!fightText) return '';
        return namedFight() || (Object.hasOwn(tracker.fights, fightText) ? tracker.fights[fightText] : '');
      }

      function namedFight(text = fightText) {
        const monsters = (previous && previous.monsters) || {},
          many = Object.keys(monsters).length;
        const plain = t => canonKey(t.replace(/^the\s+/i, '').replace(/\s*\([^()]*\)$/, ''));
        if (many !== namesFor) {
          namesFor = many;
          fightNames = new Map();
          for (const id of [...Object.keys(monsters), ...DROP_SOURCES.keys(), ...Object.keys(MONSTER_NAMES)]) {
            if (RAIDS[id] || raidOfTable[id] || id === 'fight_caves') continue;
            const name = plain(sourceName(id));
            if (!fightNames.has(name)) fightNames.set(name, id);
          }
        }
        const name = text.replace(/^[^:]*:\s*/, '').replace(/^(?:fighting|attacking|killing|slaying)\s+/i, '');
        return fightNames.get(plain(name)) || '';
      }

      function fightKey() {
        const id = fightId() || (Date.now() - hitAt < 20000 && aheadOf(hitId) > 0 ? hitId : '');
        return CAVE_IDS.has(id) ? CAVE_KEY : id;
      }

      function currentMonster() {
        let best = null,
          last = 0;
        for (const [key, a] of Object.entries(tracker.activity)) {
          if (key.charAt(0) === '#' || !a || !(a.last > last)) continue;
          best = key;
          last = a.last;
        }
        let pick = best && CAVE_IDS.has(best) ? CAVE_KEY : best;
        // A raid you are in, or one that just finished, takes the card.
        let raidKey = null,
          raidAt = 0,
          inRaid = false;
        for (const [key, a] of Object.entries(tracker.activity)) {
          if (!isRaidKey(key)) continue;
          const live = raidInRaid(a),
            at = raidWhen(a);
          if ((live && !inRaid) || (live === inRaid && at > raidAt)) {
            raidKey = key;
            raidAt = at;
            inRaid = live;
          }
        }
        if (raidKey && (inRaid || raidAt > last)) pick = raidKey;
        const storm = tracker.activity[STORM_KEY];
        if (atStorm && !inRaid) return STORM_KEY;
        if (storm && !inRaid && raidWhen(storm) > Math.max(last, raidAt)) pick = STORM_KEY;
        return (!inRaid && !(pick && pick === raidKey && fightSince <= raidAt) && fightKey()) || pick;
      }

      let viewKey = null,
        lootScroll = 0;

      function cardKey() {
        const now = currentMonster();
        if (viewKey === now) viewKey = null;
        return viewKey || now;
      }

      // The card a box of loot belongs to.
      function boxCard(source) {
        if (CAVE_IDS.has(source)) return CAVE_KEY;
        const key = cardOf(source);
        return key !== source ||
          (source.charAt(0) !== '#' &&
            (tracker.activity[source] || (previous && previous.monsters && previous.monsters[source] > 0)))
          ? key
          : null;
      }

      function viewCard(key) {
        lootScroll = $('content').scrollTop;
        viewKey = key;
        tracker.activeView = 'dashboard';
        updateView();
        renderNow();
        renderRecent();
        $('content').scrollTop = 0;
      }

      // Reset kills / Reset rate on the Overview card.
      let nowUndo = null; // { text, until, undo() }
      const NOW_UNDO_MS = 8000;

      function resetCardKills() {
        const key = cardKey();
        if (!key) return;
        const had = Object.prototype.hasOwnProperty.call(tracker.cardBase, key);
        const before = tracker.cardBase[key];
        tracker.cardBase[key] = isRaidKey(key)
          ? tracker.raidSession[key.slice(RAID_PREFIX.length)] || 0
          : key === STORM_KEY
            ? tracker.raidSession[STORM] || 0
            : key === CAVE_KEY
              ? tracker.monsterKills[CAVE_BOSS] || 0
              : (tracker.monsterKills[key] || 0) + aheadOf(key);
        const undrop = dropSupplies(key);
        nowUndo = {
          text: 'Kills reset.',
          until: Date.now() + NOW_UNDO_MS,
          undo() {
            if (had) tracker.cardBase[key] = before;
            else delete tracker.cardBase[key];
            undrop();
          },
        };
        saveTracker();
        renderNow();
      }

      function resetCardRate() {
        const key = cardKey();
        if (!key || !tracker.activity[key]) return;
        const before = JSON.parse(JSON.stringify(tracker.activity[key]));
        const away = key !== currentMonster(),
          when = away ? raidWhen(before) : Date.now();
        tracker.activity[key] =
          isRaidKey(key) || key === STORM_KEY
            ? Object.assign(caveFresh(when), { start: before.start || 0 })
            : key === CAVE_KEY
              ? caveFresh(when)
              : away
                ? { ms: 0, runs: 0, kills: 0, last: when, prev: 0 }
                : { ms: 0, runs: 1, kills: 1, last: Date.now(), prev: 0 };
        nowUndo = {
          text: 'Kills/hour restarted.',
          until: Date.now() + NOW_UNDO_MS,
          undo() {
            tracker.activity[key] = before;
          },
        };
        saveTracker();
        renderNow();
      }

      function undoCardReset() {
        if (!nowUndo) return;
        nowUndo.undo();
        nowUndo = null;
        saveTracker();
        renderNow();
      }

      const addUp = (a, b) => {
        const out = Object.assign({}, a);
        for (const id in b) out[id] = (out[id] || 0) + b[id];
        return out;
      };
      // The source that supplies are filed under.
      const cardSource = key =>
        key === CAVE_KEY
          ? 'fight_caves'
          : key === STORM_KEY
            ? STORM
            : isRaidKey(key)
              ? key.slice(RAID_PREFIX.length)
              : key;

      // Clears the supplies of the current source and returns an undo function.
      function dropSupplies(key) {
        // What was used since the last kill belongs to the current card.
        const mine = key === currentMonster();
        const source = cardSource(key),
          used = addUp(tracker.supplies[source], mine ? tracker.suppliesOpen : {}),
          back = restartClocks([source]);
        const got = tracker.suppliesGot[source];
        delete tracker.supplies[source];
        delete tracker.suppliesGot[source];
        if (mine) tracker.suppliesOpen = {};
        return () => {
          back();
          tracker.supplies[source] = addUp(used, tracker.supplies[source]);
          tracker.suppliesGot[source] = addUp(got, tracker.suppliesGot[source]);
        };
      }

      // Restarts the supply rates.
      function restartClocks(sources) {
        const old = {};
        for (const s of sources) {
          old[s] = tracker.suppliesClock[s];
          delete tracker.suppliesClock[s];
          const cave = tracker.activity[CAVE_KEY];
          if (
            RAIDS[s]
              ? raidInRaid(tracker.activity[RAID_PREFIX + s])
              : s === 'fight_caves' && cave && Date.now() - cave.last < CAVE_LIVE_MS
          )
            tracker.suppliesClock[s] = { ms: 0, n: 0, base: {}, used: {}, late: true };
        }
        return () => {
          for (const s of sources) {
            const c = old[s],
              since = netSupplies(s);
            if (c)
              tracker.suppliesClock[s] = Object.assign({}, c, {
                base: addUp(c.base, since),
                used: addUp(c.used, since),
              });
            else delete tracker.suppliesClock[s];
          }
        };
      }

      function clearCardSupplies() {
        const key = cardKey();
        if (!key) return;
        nowUndo = { text: 'Supplies cleared.', until: Date.now() + NOW_UNDO_MS, undo: dropSupplies(key) };
        saveTracker();
        renderNow();
      }

      // Lifetime kills, including live kills that are not saved yet.
      function lifeCount(source) {
        if (RAIDS[source]) return raidLifetime(source).n;
        if (source === STORM) return stormLife();
        const id = source === 'fight_caves' ? CAVE_BOSS : source,
          n = previous && previous.monsters ? Number(previous.monsters[id]) || 0 : 0;
        return n + aheadOf(id);
      }

      const unitOf = (source, n) =>
        (RAIDS[source] ? 'clear' : source === STORM ? 'subdue' : source === 'fight_caves' ? 'completion' : 'kill') +
        (n === 1 ? '' : 's');
      const cardOf = source =>
        RAIDS[source]
          ? RAID_PREFIX + source
          : source === 'fight_caves'
            ? CAVE_KEY
            : source === STORM
              ? STORM_KEY
              : source;
      let asking = false;

      function drawGoal(source) {
        const g = source && tracker.killGoals[source];
        if (!g || source !== noteFor) asking = asking && !g;
        $('goal-row').classList.toggle('hidden', !g);
        $('goal-form').classList.toggle('hidden', !asking || !!g);
        $('goal-set').classList.toggle('hidden', !!g);
        const label = asking ? 'Cancel' : 'Set goal';
        if ($('goal-set').textContent !== label) $('goal-set').textContent = label;
        if (!g) return;
        const done = Math.max(0, lifeCount(source) - g.from),
          rate = activeRate(cardOf(source)),
          h = rate > 0 ? (g.n - done) / rate : 0;
        const time = !(h > 0)
          ? ''
          : ' · about ' +
            (h < 1
              ? Math.max(1, Math.round(h * 60)) + ' min'
              : h < 10
                ? Math.floor(h) +
                  ' h' +
                  (Math.round((h % 1) * 6) % 6 ? ' ' + Math.round((h % 1) * 6) * 10 + ' min' : '')
                : Math.round(h) + ' h');
        const text =
          done >= g.n
            ? 'Goal reached: ' + formatNumber(g.n) + ' ' + unitOf(source, g.n)
            : 'Goal: ' + formatNumber(done) + ' of ' + formatNumber(g.n) + ' ' + unitOf(source, g.n) + time;
        if ($('goal-text').textContent !== text) $('goal-text').textContent = text;
      }

      function checkGoals() {
        for (const [source, g] of Object.entries(tracker.killGoals)) {
          if (g.met || lifeCount(source) - aheadOf(source === 'fight_caves' ? CAVE_BOSS : source) - g.from < g.n)
            continue;
          g.met = true;
          saveTracker();
          const text = 'Goal reached: ' + formatNumber(g.n) + ' ' + unitOf(source, g.n) + ', ' + sourceName(source);
          win.flash('goal', '#55c878', text);
          alarm('goal', text, [659, 784, 1047]);
        }
      }

      let noteFor = null,
        writing = false;

      function drawNote(source) {
        if (source !== noteFor) {
          noteFor = source;
          writing = false;
          $('note-in').value = (source && tracker.notes[source]) || '';
          if ($('note-in')._syncClear) $('note-in')._syncClear();
        }
        const text = (source && tracker.notes[source]) || '';
        $('note').classList.toggle('hidden', !source);
        ($('note-in').closest('.clr-wrap') || $('note-in')).classList.toggle('hidden', !writing);
        $('note-in').classList.toggle('hidden', !writing);
        if ($('note-text').textContent !== (writing ? '' : text)) $('note-text').textContent = writing ? '' : text;
        drawGoal(source);
        drawRaidLog(source);
        const label = writing ? 'Done' : text ? 'Edit note' : 'Add note';
        if ($('note-edit').textContent !== label) $('note-edit').textContent = label;
      }

      const RATE_NOTE = 'Rate estimated from the time you spent fighting here. Breaks don’t count.';
      let usedSig = '';

      function renderSupplies(key) {
        const net = key ? netSupplies(cardSource(key)) : {};
        const used = Object.entries((key && tracker.supplies[cardSource(key)]) || {})
          .filter(u => u[1] > 0)
          .map(u => [u[0], net[u[0]]])
          .sort((x, y) => y[1] - x[1]);
        const rates = used.map(u => supplyRate(cardSource(key), u[0]));
        const sig = JSON.stringify([key, tracker.suppliesShown, tracker.lootIcons, used, rates]);
        if (sig === usedSig) return showLeft(key, used);
        usedSig = sig;
        $('now-sup').classList.toggle('hidden', !key);
        $('now-sup').setAttribute('aria-expanded', String(tracker.suppliesShown));
        $('now-used').classList.toggle('hidden', !key || !tracker.suppliesShown);
        const top = document.createElement('div'),
          title = document.createElement('b'),
          clear = document.createElement('button');
        top.className = 'used-top';
        title.textContent = 'Used Supplies';
        clear.type = 'button';
        clear.className = 'now-act';
        clear.id = 'now-clear-used';
        clear.textContent = 'Clear';
        clear.title = 'Clear only this list. Kills and kills/hour stay.';
        clear.addEventListener('click', clearCardSupplies);
        top.append(title);
        if (used.length) top.append(clear);
        const first = document.createElement('div');
        first.className = 'used-first';
        first.id = 'now-first';
        first.hidden = true;
        $('now-used').replaceChildren(
          top,
          first,
          ...(used.length ? used : [null]).map((u, i) => {
            if (!u) return document.createTextNode('Nothing used here yet this session.');
            const one = document.createElement('span'),
              img = new Image();
            img.alt = '';
            img.hidden = true;
            img.onload = () => {
              img.hidden = false;
            };
            img.onerror = () => {
              img.hidden = true;
            };
            if (tracker.lootIcons)
              loadIcon(u[0]).then(url => {
                if (url) img.src = url;
              });
            one.append(img, (u[1] < 0 ? '+' : '') + formatNumber(Math.abs(u[1])) + ' × ' + itemName(u[0]));
            one.classList.toggle('gain', u[1] < 0);
            if (rates[i]) {
              const rate = document.createElement('em');
              rate.textContent = rates[i];
              rate.title = RATE_NOTE;
              one.append(rate);
            }
            one.dataset.id = u[0];
            return one;
          }),
        );
        leftSig = null;
        markLow();
        showLeft(key, used);
      }

      // What this gives in an hour.
      function lootHour(key) {
        const source = cardSource(key),
          a = tracker.activity[key],
          run = key === CAVE_KEY || key === STORM_KEY || isRaidKey(key);
        const timedKills = !a ? 0 : run ? a.kills : a.kills - a.runs,
          kills = sourceKills(source);
        const pace = timedKills > 0 && a.ms > 0 ? timedKills / (a.ms / 3600000) : 0;
        const rows = [],
          rares = [],
          odds = new Set(),
          used = tracker.supplies[source] || {},
          usedId = {},
          table = tableFor(source);
        for (const [k, listed] of table ? table.drops : []) {
          const e = sourceEntry(source, k) || listed;
          if (e.typical || !(e.n >= 2) || !['Rare', 'Very rare', 'Gold'].includes(e.rarity)) continue;
          odds.add(e);
          rares.push({ key: k, rarity: e.rarity, n: e.n, hour: pace / e.n });
        }
        for (const id in used) if (used[id] > 0) usedId[aliasKey('', canonKey(idToName(id)))] = id;
        for (const [k, from] of Object.entries(tracker.lootSources)) {
          const qty = from[source],
            id = usedId[k];
          if (!(qty > 0) || !(kills > 0) || k === 'coins' || odds.has(sourceEntry(source, k))) continue;
          let each = qty / kills,
            hour = each * pace;
          if (id) {
            // The same number as in Used Supplies, once that has one.
            const p = supplyPace(source, id, true),
              got = (tracker.suppliesGot[source] || {})[id] || 0;
            const share = p || supplyPace(source, id) || !(got > 0) ? 0 : Math.max(0, 1 - used[id] / got);
            hour = p ? p.hour : hour * share;
            each = p && p.run ? p.run : each * share;
          }
          rows.push({ key: k, qty, each, hour, used: !!id });
        }
        rows.sort((x, y) => y.hour - x.hour);
        rares.sort((x, y) => x.n - y.n);
        return { run, source, pace, kills, rows, rares, rough: Math.min(kills, timedKills) < (run ? 5 : 20) };
      }

      // "3 h 20 min"
      function spanText(hours) {
        const m = Math.max(1, Math.round(hours * 60)),
          tens = Math.round(m / 10) * 10;
        if (m < 60) return m + ' min';
        if (tens < 600) return Math.floor(tens / 60) + ' h' + (tens % 60 ? ' ' + (tens % 60) + ' min' : '');
        return formatNumber(Math.round(hours)) + ' h';
      }

      let hourSig = '';

      function renderHour(key) {
        const open = !!key && tracker.hourShown,
          all = open ? lootHour(key) : null,
          lines = [];
        const short = x => (x >= 10 ? formatNumber(Math.round(x)) : String(+x.toFixed(1)));
        const often = hour => (hour >= 1 ? short(hour) + '/h' : 'about 1 every ' + spanText(1 / hour));
        if (open && !all.pace)
          lines.push(['', '', 'Shows after a few ' + (all.run ? runWord(all.source) + 's' : 'kills') + ' here.']);
        else if (open) {
          const word = all.run ? runWord(all.source) : 'kill',
            count = formatNumber(all.kills) + ' ' + word + (all.kills === 1 ? '' : 's');
          if (all.rough) lines.push(['', '', 'Rough estimate: only a few ' + word + 's so far.']);
          for (const r of all.rows) {
            const each = all.run && r.each >= 0.1 ? short(r.each) + ' a ' + word + ' · ' : '';
            lines.push([
              r.key,
              r.hour > 0 ? each + often(r.hour) : 'all used here',
              formatNumber(r.qty) +
                ' dropped in ' +
                count +
                (r.used ? '. Shown is what you keep, without what you used here.' : ''),
            ]);
          }
          if (!all.rows.length) lines.push(['', '', 'Nothing dropped here yet.']);
          if (all.rares.length) lines.push(['', '', 'Rare drops, by their odds', true]);
          for (const r of all.rares)
            lines.push([
              r.key,
              often(r.hour),
              '1/' + fmtOdds(r.n) + ' a ' + (RAIDS[all.source] ? 'strong ' : '') + word,
              false,
              r.rarity,
            ]);
        }
        const sig = JSON.stringify([key, open, tracker.lootIcons, lines]);
        if (sig === hourSig) return;
        hourSig = sig;
        $('now-hour').classList.toggle('hidden', !key);
        $('now-hour').setAttribute('aria-expanded', String(open));
        $('now-loot').classList.toggle('hidden', !open);
        $('now-loot').replaceChildren(
          ...lines.map(([k, text, about, head, rarity]) => {
            const one = document.createElement(k ? 'span' : head ? 'b' : 'div');
            if (!k) {
              one.textContent = about;
              return one;
            }
            const img = new Image(),
              name = document.createElement('i'),
              rate = document.createElement('em');
            img.alt = '';
            img.hidden = true;
            img.onload = () => {
              img.hidden = false;
            };
            img.onerror = () => {
              img.hidden = true;
            };
            if (tracker.lootIcons && tracker.lootIds[k])
              loadIcon(tracker.lootIds[k]).then(url => {
                if (url) img.src = url;
              });
            name.textContent = capital(displayName(k));
            if (rarity) name.style.color = RARITY_COLORS[rarity];
            rate.textContent = text;
            one.title = about;
            one.append(img, name, rate);
            return one;
          }),
        );
      }

      // How many of an item you have in the bank, backpack, belt, pouch and equipped.
      const usedAt = {},
        told = {}; // Item id -> last use and warning state
      let lowNow = {}; // Item id -> tooltip text

      function checkSupplies() {
        const now = Date.now(),
          set = alerts(),
          key = currentMonster(),
          source = key && cardSource(key),
          data = previous && previous.data;
        const cave = source === 'fight_caves',
          run = cave || !!RAIDS[source],
          used = (source && tracker.supplies[source]) || {};
        if (
          run &&
          (cave
            ? now - ((tracker.activity[CAVE_KEY] || {}).last || 0) < 60000
            : raidInRaid(tracker.activity[RAID_PREFIX + source]))
        )
          return;
        const low = {},
          fresh = [];
        if (set.low && data) {
          const ids = Object.keys(used).filter(id => usedAt[id] && now - usedAt[id] < (run ? 60 : 10) * 60000);
          const held =
            stock && stock.data === data ? stock.held : countItems(data, Object.fromEntries(ids.map(id => [id, 1])));
          for (const id of ids) {
            const left = held[id] || 0,
              p = supplyPace(source, id),
              mins = p ? (left / p.hour) * 60 : Infinity;
            const is = p && p.run ? left < p.run : left === 0 ? used[id] >= 3 : !!p && p.n >= 3 && mins < set.mins;
            if (is) {
              low[id] = itemName(id) + ': ' + leftText(source, id, left);
              const how = left === 0 ? 'out' : 'low';
              if (told[id] !== how && told[id] !== 'out') fresh.push(id);
              told[id] = how;
            } else if (left > 0 && (p && p.run ? left >= p.run : mins > set.mins * 1.5)) delete told[id];
          }
        }
        lowNow = low;
        markLow();
        if (!Object.keys(low).length) win.flash('low', null);
        else if (fresh.length) {
          win.flash('low', '#f2a33a', 'Running low. ' + Object.values(low).join(' · '));
          alarm('low', 'Running low. ' + Object.values(low).join(' · '), [740, 587, 740]);
        }
      }

      function markLow() {
        for (const e of $('now-used').querySelectorAll(':scope > span'))
          e.classList.toggle('low', !!lowNow[e.dataset.id]);
        $('now-sup').classList.toggle('low', Object.keys(lowNow).length > 0);
      }

      // Raid state at the last check, for the end-of-raid alert.
      const inRaid = {},
        clearAt = {},
        raidOver = {};

      function raidEnds() {
        const now = Date.now(),
          set = alerts(),
          one = tracker.raidTell;
        let live = '';
        for (const id of Object.keys(RAIDS)) {
          const a = tracker.activity[RAID_PREFIX + id],
            inside = raidInRaid(a);
          if (inside) live = id;
          const run = tracker.raidRuns.filter(r => r.raid === id).pop(),
            at = run ? run.t : 0;
          const cleared = clearAt[id] !== undefined && at > clearAt[id];
          const ended = cleared || (inRaid[id] && !inside && !(a && a.start));
          inRaid[id] = inside;
          clearAt[id] = at;
          if (!ended || now - (raidOver[id] || 0) < 60000) continue;
          raidOver[id] = now;
          const how = { notify: one.notify || set.raidNotify, taskbar: one.flash || set.raidFlash };
          if (one.notify || one.flash) {
            tracker.raidTell = { notify: false, flash: false };
            saveTracker();
          }
          if (now < quietUntil || !(how.notify || how.taskbar)) continue;
          const text =
            RAIDS[id].name +
            (cleared
              ? ': cleared in ' +
                fmtRun(run.secs) +
                '. ' +
                formatNumber(tracker.raidSession[id] || 0) +
                ' this session.'
              : ' is over.');
          win.flash('raid', '#6fd07e', text);
          alarm('raid', text, [587, 740, 880], how);
        }
        const key = cardKey(),
          show = canCall && !!live && key === RAID_PREFIX + live && now - (raidOver[live] || 0) > 20000;
        $('raid-tell').classList.toggle('hidden', !show);
        if (show)
          for (const [k, all] of [
            ['notify', set.raidNotify],
            ['flash', set.raidFlash],
          ]) {
            const b = $('tell-' + k);
            b.setAttribute('aria-pressed', String(all || tracker.raidTell[k]));
            b.disabled = all;
            b.title = all
              ? 'On for every raid. Change it with the gear, under Alerts.'
              : 'Only for this raid. It turns itself off after that.';
          }
      }

      let leftSig = null;

      function showLeft(key, used) {
        const data = previous && previous.data;
        if (!data || leftSig === data || !tracker.suppliesShown) return;
        leftSig = data;
        const held = countItems(data, Object.fromEntries(used.map(u => [u[0], 1]))),
          lines = $('now-used').querySelectorAll(':scope > span');
        const first = $('now-first');
        let out = null;
        used.forEach((u, i) => {
          if (!lines[i]) return;
          const source = cardSource(key),
            got = (tracker.suppliesGot[source] || {})[u[0]],
            rate = lines[i].querySelector('em');
          const left =
            leftText(source, u[0], held[u[0]]) +
            (got
              ? '\nUsed ' + formatNumber(tracker.supplies[source][u[0]]) + ', dropped here ' + formatNumber(got)
              : '');
          lines[i].title = left;
          if (rate) rate.title = left + '\n' + RATE_NOTE;
          const n = held[u[0]] || 0,
            pace = supplyPace(source, u[0]);
          if (!pace || !(n > 0)) return;
          const hours = n / pace.hour;
          if (!out || hours < out.hours) out = { name: itemName(u[0]), hours };
        });
        if (!first) return;
        first.hidden = !out;
        if (!out) return;
        first.textContent =
          'First out: ' +
          out.name +
          ' · ' +
          spanText(out.hours) +
          ' left · est ' +
          clockTime(Date.now() + out.hours * 3.6e6);
        first.title = 'The supply you’ll run out of first, at the pace so far in fighting time.';
      }

      // Marks text to be drawn in the color of its rarity by putTinted().
      const tint = (rarity, text) => (RARITY_COLORS[rarity] ? '\u0001' + rarity + '\u0002' + text + '\u0003' : text);
      const tintedDrop = (source, r) => tint((entryFor(source, r.key) || r).rarity, capital(displayName(r.key)));

      function putTinted(el, text) {
        el.replaceChildren(
          ...text
            .split(/(\u0001[^\u0003]*\u0003)/)
            .filter(Boolean)
            .map(part => {
              if (part.charAt(0) !== '\u0001') return document.createTextNode(part);
              const [rarity, words] = part.slice(1, -1).split('\u0002'),
                span = document.createElement('span');
              span.style.color = RARITY_COLORS[rarity];
              span.textContent = words;
              return span;
            }),
        );
      }

      // Purple chests, counted from the raid's uniques.
      const RAID_PETS = new Set(['thechainling', 'lilgorgulch']);

      function purpleChests(id) {
        const table = tableFor(RAIDS[id].table),
          got = previous && raidLoot(previous.loot, id),
          done = raidLifetime(id).n;
        if (!table || !got) return null;
        let n = 0;
        for (const item in got) {
          const key = aliasKey('', canonKey(idToName(item)));
          if (table.drops.has(key) && !RAID_PETS.has(key)) n += Number(got[item]) || 0;
        }
        const at = Object.entries(tracker.lastDrop[id] || {})
          .filter(([k]) => table.drops.has(k) && !RAID_PETS.has(k))
          .map(e => e[1]);
        const since = at.length ? Math.max(0, sourceKills(id) - Math.max(...at)) : -1;
        return {
          last: true,
          rarity: 'Very rare',
          name: 'Purple chests',
          have: false,
          odds: n ? formatNumber(n) + ' in ' + formatNumber(Math.max(n, done)) : '',
          text: !n ? 'none yet' : since >= 0 ? many(since, 'clear') + ' since' : '',
          about: 'Every rare drop but the pet comes out of one',
        };
      }

      function drawDrops(el, { line, points: p, head, rows, more, times } = {}) {
        const make = (tag, cls, text) => {
            const e = document.createElement(tag);
            e.className = cls;
            e.textContent = text;
            return e;
          },
          parts = [];
        if (line) parts.push(make('div', 'dt-line', line));
        if (p) {
          const box = make('div', 'dt-pts', ''),
            top = make('div', 'dt-pts-top', ''),
            n = make('b', p.live || (p.full && p.n < p.full) || (!p.live && !p.clear) ? 'low' : '', formatNumber(p.n)),
            left = make('span', '', '');
          left.append(n, p.live ? (p.full ? ' / ' + formatNumber(p.full) : '') + ' points' : ' points, last raid');
          top.append(left, make('span', '', p.share));
          box.append(top);
          if (p.part >= 0) {
            const bar = make('i', '', '');
            bar.style.setProperty('--part', p.part + '%');
            box.append(bar);
          }
          box.append(...p.lines.map(t => make('div', '', t)));
          parts.push(box);
        }
        if (rows) {
          const table = make('div', 'dt', '');
          table.append(make('b', '', head[0]), make('span', 'dt-of', head[1]));
          for (const r of rows) {
            const row = make('div', r.last ? 'dt-row last' : 'dt-row', ''),
              name = make('span', 'dt-name', r.name);
            name.style.color = RARITY_COLORS[r.rarity];
            row.title = r.about || '';
            row.append(name, make('span', 'dt-odds', r.odds), make('span', r.have ? 'dt-got' : 'dt-not', r.text));
            table.append(row);
          }
          if (more) table.append(make('span', 'dt-more', more));
          parts.push(table);
        }
        if (times && times.length) {
          const box = make('div', 'dt-times', '');
          for (const [what, time] of times) {
            const one = make('div', '', '');
            one.append(make('b', '', time), make('span', '', what));
            box.append(one);
          }
          parts.push(box);
        }
        el.replaceChildren(...parts);
        el.classList.toggle('hidden', !parts.length);
      }

      let nowSig = '';

      function renderNow() {
        if (!shadow || !$('now-card')) return;
        const key = cardKey(),
          viewing = !!viewKey;
        const known = key && tracker.activity[key],
          fight = !!key && key === fightKey();
        const a =
          known ||
          (viewing
            ? { ms: 0, runs: 0, kills: 0, last: 0, prev: 0, start: 0, end: 0 }
            : fight
              ? { ms: 0, runs: 0, kills: 0, last: aheadOf(key) > 0 ? hitAt : 0, prev: 0 }
              : null);
        let name,
          rate,
          state,
          live = false,
          sub,
          rare = '',
          miss = {};
        const cave = key === CAVE_KEY;
        const raid = isRaidKey(key),
          storm = key === STORM_KEY;
        const rid = raid ? key.slice(RAID_PREFIX.length) : '';

        if (!a) {
          name = 'No kills yet';
          rate = '0.0';
          state = '';
          sub = 'Start killing to see your rate here.';
        } else if (raid) {
          const inside = raidInRaid(a);
          const since = Date.now() - raidWhen(a);
          live = inside;
          name = raidName(rid);
          rate = formatRate(caveRate(a));
          state = inside ? '● in the raid' : 'idle · ' + fmtAgo(since);
          const done = Math.max(0, (tracker.raidSession[rid] || 0) - (tracker.cardBase[key] || 0));
          const life = raidLifetime(rid);
          sub =
            formatNumber(done) +
            (done === 1 ? ' clear' : ' clears') +
            ' this session' +
            (life.n ? ' · ' + formatNumber(life.n) + (life.fromSave ? ' lifetime' : ' tracked') : '');
          const lastRare = raidLastRare(rid);
          const drops = raidDrops(rid);
          rare = lastRare
            ? 'Last rare here: ' + tintedDrop(rid, lastRare) + ' · ' + fmtAgo(Date.now() - lastRare.t)
            : drops
              ? ''
              : 'No rare drop from it yet';
          miss = { line: raidProgress(rid, a), points: raidPoints(rid), ...drops, times: raidRunSummary(rid) };
        } else if (storm) {
          live = atStorm;
          name = 'The Maelstrom';
          rate = formatRate(caveRate(a));
          state = live ? '● at the Maelstrom' : 'idle · ' + fmtAgo(Date.now() - raidWhen(a));
          const done = Math.max(0, (tracker.raidSession[STORM] || 0) - (tracker.cardBase[key] || 0)),
            life = stormLife(),
            drops = stormDrops();
          sub =
            formatNumber(done) +
            (done === 1 ? ' subdue' : ' subdues') +
            ' this session' +
            (life ? ' · ' + formatNumber(life) + ' lifetime' : '');
          const lastRare = tracker.rareLog.findLast(r => r.source === STORM);
          rare = lastRare
            ? 'Last rare here: ' + tintedDrop(STORM, lastRare) + ' · ' + fmtAgo(Date.now() - lastRare.t)
            : drops
              ? ''
              : 'No rare drop from it yet';
          miss = { ...drops, times: stormSummary() };
        } else if (cave) {
          const since = Date.now() - a.last;
          live = fight || (!viewing && since <= CAVE_LIVE_MS);
          name = 'The Cinder Cave';
          rate = formatRate(caveRate());
          state = live ? '● in the cave' : 'idle · ' + fmtAgo(since);
          const life = previous && previous.monsters ? previous.monsters[CAVE_BOSS] : 0;
          const done = Math.max(0, (tracker.monsterKills[CAVE_BOSS] || 0) - (tracker.cardBase[CAVE_KEY] || 0));
          sub =
            formatNumber(done) +
            (done === 1 ? ' completion' : ' completions') +
            ' this session' +
            (life ? ' · ' + formatNumber(life) + ' lifetime' : '');
          let lastRare = null;
          for (const id of [...CAVE_IDS, 'fight_caves']) {
            const r = tracker.lastRare[id];
            if (r && (!lastRare || r.t > lastRare.t)) lastRare = r;
          }
          if (!lastRare) {
            for (let i = tracker.rareLog.length - 1; i >= 0; i--) {
              if (CAVE_IDS.has(tracker.rareLog[i].source) || tracker.rareLog[i].source === 'fight_caves') {
                lastRare = tracker.rareLog[i];
                break;
              }
            }
          }
          const drops = caveDrops();
          rare = lastRare
            ? 'Last rare here: ' + tintedDrop('fight_caves', lastRare) + ' · ' + fmtAgo(Date.now() - lastRare.t)
            : drops
              ? ''
              : 'No rare drop from it yet';
          miss = { ...drops, times: caveRunSummary() };
        } else {
          const since = Date.now() - a.last;
          const lately = !viewing && (since <= (slowPace(a) ? BOSS_GAP_MS : ACTIVE_GAP_MS) || aheadOf(key) > 0);
          live = !idleAt && (fight || (lately && !elsewhere));
          name = sourceName(key);
          rate = formatRate(activeRate(key));
          state = live && lately ? '● killing now' : live ? '● fighting now' : 'idle · ' + fmtAgo(since);
          const life = ((previous && previous.monsters && previous.monsters[key]) || 0) + aheadOf(key);
          sub =
            formatNumber(Math.max(0, (tracker.monsterKills[key] || 0) + aheadOf(key) - (tracker.cardBase[key] || 0))) +
            ' this session' +
            (life ? ' · ' + formatNumber(life) + ' lifetime' : '');

          let lastRare = tracker.lastRare[key] || null;
          if (!lastRare) {
            for (let i = tracker.rareLog.length - 1; i >= 0; i--) {
              if (tracker.rareLog[i].source === key) {
                lastRare = tracker.rareLog[i];
                break;
              }
            }
          }
          rare = lastRare
            ? 'Last rare here: ' +
              tintedDrop(key, lastRare) +
              ' · ' +
              fmtAgo(Date.now() - lastRare.t) +
              (lastRare.kills !== undefined
                ? ' · ' +
                  (n => formatNumber(n) + (n === 1 ? ' kill' : ' kills') + ' since')(
                    Math.max(0, sourceKills(key) + aheadOf(key) - lastRare.kills),
                  )
                : '')
            : 'No rare drop from it yet';
          const m = missingRares(key);
          if (m) {
            const most = m.list.length === 6 ? 6 : 5; // "+1 more" would take the line of that one
            miss = {
              head: ['Not received yet', many(m.kills + aheadOf(key), 'kill') + ', lifetime'],
              rows: m.list
                .slice(0, most)
                .map(x => ({
                  rarity: x.rarity,
                  name: capital(x.name),
                  odds: '1/' + fmtOdds(x.n),
                  text: fmtChance(x.p) + ' by now',
                })),
              more: m.list.length > most ? '+' + (m.list.length - most) + ' more' : '',
            };
          }
        }

        if (a && !live && !raidWhen(a)) state = ''; // Never timed
        renderSupplies(a && !storm ? key : null); // Nothing there hurts you
        renderHour(a ? key : null);
        drawNote(a ? cardSource(key) : null);
        if (nowUndo && Date.now() > nowUndo.until) nowUndo = null;
        const sig = [
          name,
          rate,
          state,
          sub,
          rare,
          JSON.stringify(miss),
          cave ? 'c' : raid ? 'r' : storm ? 's' : '',
          a ? 1 : 0,
          known ? 1 : 0,
          viewing ? 1 : 0,
          nowUndo ? nowUndo.text : '',
        ].join('|');
        if (sig === nowSig) return;
        nowSig = sig;
        $('now-view').classList.toggle('hidden', !viewing);
        $('now-actions').classList.toggle('hidden', !known || !!nowUndo);
        $('now-undo-row').classList.toggle('hidden', !nowUndo);
        $('now-undo-text').textContent = nowUndo ? nowUndo.text : '';
        $('now-name').textContent = name;
        $('now-rate').textContent = rate;
        $('now-unit').textContent = raid ? 'clears/h' : storm ? 'subdues/h' : cave ? 'completions/h' : 'kills/h';
        $('now-reset-kills').textContent = raid
          ? 'Reset Session Clears'
          : storm
            ? 'Reset Session Subdues'
            : cave
              ? 'Reset Session Completions'
              : 'Reset Session Kills';
        $('now-reset-kills').title = raid
          ? 'Reset the raid clear count'
          : storm
            ? 'Reset the subdue count'
            : cave
              ? 'Reset the cave completion count'
              : "Reset this monster's session kill count";
        $('now-reset-rate').textContent = raid
          ? 'Reset Clears/hour'
          : storm
            ? 'Reset Subdues/hour'
            : cave
              ? 'Reset Completions/hour'
              : 'Reset Kills/hour';
        $('now-reset-rate').title = raid
          ? "Restart the raid's clears/hour"
          : storm
            ? "Restart the Maelstrom's subdues/hour"
            : cave
              ? "Restart the cave's completions/hour"
              : "Restart this monster's kills/hour";
        $('now-state').textContent = state;
        $('now-state').classList.toggle('live', live);
        $('now-sub').textContent = sub;
        putTinted($('now-rare'), rare);
        drawDrops($('now-miss'), miss);
      }

      function getKPH() {
        return activeRate('#all');
      }

      function getCPH() {
        return activeRate('#chests');
      }

      function getCluesPerHour() {
        return activeRate('#clues');
      }

      // ------------------------------------------------------------
      // Dashboard
      // ------------------------------------------------------------

      const host = document.createElement('div');
      host.id = 'idlevale-kill-tracker';

      host.style.cssText = `
        position: fixed;
        z-index: 99998;
        right: 12px;
        bottom: 12px;
        width: min(380px, calc(100vw - 20px));
        height: min(540px, calc(100vh - 24px));
    `;

      shadow = host.attachShadow({ mode: 'open' });

      shadow.innerHTML = `
        <style>
            * { box-sizing: border-box; }

            #panel {
                height: 100%;
                display: flex;
                flex-direction: column;
                background: #1c2029;
                color: #eceff4;
                border-radius: 16px;
                box-shadow: 0 6px 0 #0c0e13, 0 0 0 1px #2e3440;
                font-family: var(--ivt-font, Montserrat, "Segoe UI", system-ui, sans-serif);
                font-size: 14px;
                font-weight: 600;
                color-scheme: dark;
                overflow: hidden;
            }

            #header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 10px 10px 8px 16px;
                border-bottom: 2px solid #262c37;
                flex: none;
            }

            #header-title { margin-right: auto; font-size: 18px; font-weight: 800; white-space: nowrap; }
            .all-resets { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px; }
            .hdr-reset {
                flex: 1; padding: 8px 6px; background: #2b2025; border: 1px solid #5a3a42; border-radius: 8px;
                color: #f29b9b; font: inherit; font-size: 12.5px; font-weight: 800; line-height: 1.25;
                cursor: pointer; white-space: nowrap;
            }
            .hdr-reset:hover { background: #3b2a30; color: #ffb4b4; }

            #close {
                width: 34px; height: 34px;
                display: grid; place-items: center;
                background: #262c37;
                border: 1px solid #3a4252; border-radius: 9px;
                color: #eceff4;
                cursor: pointer;
            }
            #close:hover { background: #303846; }
            #close svg { width: 18px; height: 18px; }

            #content {
                flex: 1;
                min-height: 0;
                overflow-y: auto;
                padding: 12px 12px 14px 16px;
                scrollbar-width: thin;
                scrollbar-color: #59627a #1c2029;
            }
            #content::-webkit-scrollbar { width: 8px; }
            #content::-webkit-scrollbar-thumb { background: #59627a; border-radius: 6px; }

            .caps {
                color: #8d96a7;
                font-size: 12px;
                font-weight: 800;
                letter-spacing: .12em;
                text-transform: uppercase;
            }
            #reset-bar {
                display: flex; justify-content: space-between; align-items: center; gap: 10px;
                position: sticky; top: -4px; z-index: 20;
                margin: 0 0 10px; padding: 8px 8px 8px 14px; border-radius: 10px;
                background: #3b2128; border: 2px solid #ff6b6b; color: #ffe3e3;
                font-size: 13.5px; font-weight: 700; box-shadow: 0 4px 10px #14181f;
            }
            #reset-bar-undo {
                flex: none; min-height: 34px; padding: 0 16px; border: 2px solid #ff6b6b; border-radius: 9px;
                background: #14181f; color: #ff8585; font: inherit; font-size: 15px; font-weight: 800; cursor: pointer;
            }
            #reset-bar-undo:hover { background: #ff6b6b; color: #14181f; }

            #tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }

            .chip {
                padding: 8px 13px;
                background: #262c37;
                border: 0; border-radius: 10px;
                color: #e4e8ef;
                font: inherit; font-weight: 700;
                cursor: pointer;
            }
            .chip:hover { background: #313a49; }
            .chip.on { background: #f2eee6; color: #2b2f3a; }

            .hidden { display: none !important; }

            .muted { color: #8d96a7; font-size: 12px; font-weight: 600; }

            .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

            .stat {
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 12px;
                padding: 12px 14px;
                min-width: 0;
            }

            .number {
                font-size: 26px;
                font-weight: 800;
                color: #6fd07e;
                margin-bottom: 2px;
                font-variant-numeric: tabular-nums;
                overflow-wrap: anywhere;
            }
            .now { grid-column: 1 / -1; padding: 9px 12px; }
            .now-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
            .now-name { font-size: 14px; font-weight: 800; color: #e4e8ef; min-width: 0; overflow-wrap: anywhere; }
            .now-state { font-size: 11px; font-weight: 700; color: #8d96a7; white-space: nowrap; }
            .now-state.live { color: #6fd07e; }
            .now-actions { display: flex; align-items: baseline; gap: 14px; margin-top: 5px; }
            .now-actions.view { margin: 0 0 7px; }
            .now-act {
                background: none; border: 0; padding: 1px 0; color: #8d96a7; font: inherit;
                font-size: 11.5px; font-weight: 700; cursor: pointer; text-decoration: underline;
                text-underline-offset: 2px;
            }
            .now-act:hover { color: #e4e8ef; }
            .now-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px; margin: 1px 0 2px; }
            .now-sup {
                margin-left: auto; padding: 2px 9px; background: #1c2029; border: 1px solid #3a4252; border-radius: 7px;
                color: #c3cad6; font: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer;
            }
            .now-sup:hover, .now-sup[aria-expanded=true] { background: #303846; color: #ffffff; }
            .now-used {
                display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin: 6px 0 4px; padding: 7px 0;
                border: solid #3a4252; border-width: 1px 0; color: #8d96a7; font-size: 12px; font-weight: 600;
            }
            .now-used.hidden { display: none; }
            .now-open { display: flex; gap: 4px; margin-left: auto; }
            .now-open .now-sup { display: flex; align-items: center; gap: 5px; margin: 0; padding: 2px 6px; }
            .now-open .now-sup.hidden { display: none; }
            .now-open .now-sup::after { content: ''; width: 6px; height: 6px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); }
            .now-open .now-sup[aria-expanded=true]::after { transform: translateY(2px) rotate(225deg); }
            #now-loot b, #now-loot div { flex: 1 0 100%; }
            #now-loot b { margin-top: 4px; color: #e6eaf2; font-weight: 700; }
            #now-loot i { min-width: 0; font-style: normal; overflow-wrap: anywhere; }
            #now-loot span { flex: 1 0 100%; }
            .note { margin: 6px 0 2px; font-size: 12.5px; line-height: 1.4; }
            #note-text { display: block; color: #e6eaf2; white-space: pre-wrap; overflow-wrap: anywhere; }
            #note-text:empty { display: none; }
            #raid-box { margin-top: 8px; padding-top: 8px; border-top: 1px solid #3a4252; }
            #raid-box.hidden { display: none; }
            #raid-log { max-height: 380px; overflow-y: auto; scrollbar-width: thin; }
            .log-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; }
            .log-tools select { width: auto; margin: 0; }
            .log-tools label { display: flex; align-items: center; gap: 7px; color: #c3cad6; font-weight: 600; cursor: pointer; }
            .log-tools label.hidden { display: none; }
            .log-tools input { width: 16px; height: 16px; margin: 0; accent-color: #6fd07e; }
            #log-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 8px 0; }
            #log-stats div { padding: 6px 10px; border-radius: 8px; background: #1c2029; color: #a7afbe; font-size: 12px; }
            #log-stats b { display: block; color: #e6eaf2; font-size: 16px; font-weight: 800; }
            #log-clear { margin-top: 6px; }
            #log-clear:disabled { opacity: .5; cursor: default; }
            .rl-pts { display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%; padding: 3px 0; background: none; border: 0; color: #6fd07e; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
            .rl-pts.low { color: #f2c14e; }
            .rl-pts.bad { color: #f29b9b; }
            .rl-pts span + span { padding: 2px 10px; border: 1px solid #3a4252; border-radius: 7px; background: #1c2029; color: #e6eaf2; font-size: 12px; }
            .rl-pts:hover span + span { border-color: #6b7588; background: #323a49; }
            .rl-rooms { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin: 4px 0; }
            .rl-rooms div { padding: 3px 8px; border-radius: 6px; background: #1c2029; color: #a7afbe; font-size: 11px; }
            .rl-rooms b { display: block; color: #e6eaf2; font-size: 13px; font-weight: 700; }
            .rl { padding: 7px 0; border-top: 1px solid #3a4252; overflow-wrap: anywhere; }
            .rl-top { display: flex; justify-content: space-between; gap: 8px; font-weight: 700; color: #6fd07e; }
            .rl-top.bad { color: #f29b9b; }
            .rl .when { color: #a7afbe; font-weight: 500; white-space: nowrap; }
            .rl .rare { color: #c084fc; font-weight: 700; }
            .note .links { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 5px; }
            #goal-row { display: flex; gap: 10px; align-items: baseline; color: #6fd07e; }
            #goal-row.hidden, #goal-form.hidden { display: none; }
            .note textarea { width: 100%; height: auto; padding: 8px 36px 8px 10px; resize: vertical; font: inherit; }
            #miss-what { width: 100%; }
            .miss { padding: 9px 12px; margin-top: 8px; font-size: 12.5px; line-height: 1.5; color: #a7afbe; }
            .miss-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
            .miss-top > span:first-child { color: #e6eaf2; font-size: 14px; font-weight: 700; }
            .miss .all { color: #6fd07e; }
            .miss-row { display: grid; grid-template-columns: minmax(0, 1fr) auto 76px; gap: 10px; align-items: baseline; }
            .miss-row span:first-child { overflow-wrap: anywhere; }
            .miss-row > span + span { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
            .week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 8px; padding: 10px 10px 6px; background: #262c37; border-radius: 9px; }
            .week span { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; min-height: 64px; }
            .week i { width: 100%; background: #55a8ff; border-radius: 3px 3px 0 0; }
            .week small { color: #a7afbe; font-size: 11px; }
            .raid-tell { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 6px 0; color: #c3cad6; font-size: 12px; font-weight: 600; }
            .raid-tell .now-sup { margin: 0; }
            .raid-tell .now-sup[aria-pressed=true] { background: #3f9b4d; border-color: #4fb35e; color: #ffffff; }
            .raid-tell .now-sup:disabled { opacity: .7; cursor: default; }
            .now-used .used-top { display: flex; flex: 1 0 100%; justify-content: space-between; align-items: baseline; }
            .now-used .used-top b { color: #e6eaf2; font-size: 12px; font-weight: 700; }
            .now-used .used-first { flex: 1 0 100%; color: #e6eaf2; }
            .now-used .used-first[hidden] { display: none; }
            #now-undo-row { align-items: center; }
            #now-undo { padding: 3px 12px; background: #14181f; border: 2px solid #ff6b6b; border-radius: 8px; color: #ff8585; font-size: 13px; font-weight: 800; text-decoration: none; }
            #now-undo:hover { background: #ff6b6b; color: #14181f; }
            #now-undo-text { color: #ffb4b4; }
            .now-used span { display: inline-flex; align-items: center; gap: 4px; color: #c3cad6; font-variant-numeric: tabular-nums; }
            .now-used em { margin-left: auto; padding-left: 8px; color: #a7afbe; font-style: normal; white-space: nowrap; }
            .now-used span:has(em) { flex: 1 0 100%; }
            .now-used img { width: 20px; height: 20px; object-fit: contain; }
            .now-used span.gain { color: #55c878; }
            .now-used span.low, .now-sup.low, .now-sup.low:hover { color: #f2a33a; }
            .now-used img[hidden] { display: none; }
            .now-rate { font-size: 21px; font-weight: 800; color: #6fd07e; font-variant-numeric: tabular-nums; }
            .now #now-sub, .now #now-rare { font-size: 11.5px; font-weight: 600; }
            .now #now-miss { font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
            .dt { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 5px 14px; margin-top: 8px; padding: 8px 0; border-top: 1px solid #3a4252; }
            .dt > b { color: #e6eaf2; font-weight: 700; }
            .dt-of { grid-column: 2 / -1; text-align: right; }
            .dt-row { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: baseline; }
            .dt-row.last { padding-top: 6px; border-top: 1px dashed #3a4252; }
            .dt-name { min-width: 0; overflow-wrap: anywhere; }
            .dt-odds, .dt-got, .dt-not { text-align: right; white-space: nowrap; }
            .dt-got { color: #6fd07e; }
            .dt-more { grid-column: 1 / -1; }
            .dt-line { margin-top: 4px; }
            .dt-pts { margin-top: 8px; padding: 8px 0 0; border-top: 1px solid #3a4252; }
            .dt-pts-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
            .dt-pts b { color: #6fd07e; font-size: 17px; font-weight: 800; }
            .dt-pts b.low { color: #f2c14e; }
            .dt-pts i { display: block; height: 5px; margin: 5px 0; overflow: hidden; border-radius: 3px; background: #14181f; }
            .dt-pts i::after { content: ''; display: block; width: var(--part, 0%); height: 100%; background: #6fd07e; }
            .dt-times { display: flex; gap: 8px; margin-top: 8px; padding: 8px 0; border: solid #3a4252; border-width: 1px 0; }
            .dt + .dt-times { margin-top: 0; }
            .dt-times div { display: flex; flex: 1; flex-direction: column; align-items: center; }
            .dt-times b { color: #e6eaf2; font-size: 14px; font-weight: 800; }
            .dt-times span { font-size: 11px; }
            .chest .number { color: #f5c66b; }
            .clue .number { color: #c084fc; }

            .buttons { display: flex; gap: 8px; margin-top: 12px; }

            .action {
                flex: 1;
                min-width: 0;
                height: 38px;
                padding: 0 12px;
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 10px;
                color: #e4e8ef;
                font: inherit; font-size: 13px; font-weight: 700;
                cursor: pointer;
            }
            .action:hover { background: #313a49; }
            .action.reset { color: #f29b9b; }
            .action.reset:hover { background: #3b2a30; border-color: #5a3a42; }

            .section-title { display: none; }

            #search, #loot-search {
                width: 100%;
                height: 40px;
                padding: 0 12px;
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 10px;
                color: #eceff4;
                font: inherit; font-weight: 600;
                outline: none;
            }
            #search:focus, #loot-search:focus { border-color: #6fd07e; }
            .clr-wrap { position: relative; display: block; }
            .clr-wrap.is-field { margin-top: 8px; }
            .row2 > .clr-wrap { flex: 1; min-width: 0; margin-top: 0; }
            .clr-wrap > input { padding-right: 34px; }
            .clr-wrap > .field { margin-top: 0; }
            .clr-wrap > input[type=number] { -moz-appearance: textfield; appearance: textfield; }
            .clr-wrap > input::-webkit-outer-spin-button, .clr-wrap > input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
            .clr-x {
                position: absolute; top: 50%; right: 6px; transform: translateY(-50%);
                width: 26px; height: 26px; padding: 0;
                display: flex; align-items: center; justify-content: center;
                background: transparent; border: 0; border-radius: 8px;
                color: #8d96a7; font: inherit; font-size: 14px; font-weight: 800; line-height: 1;
                cursor: pointer;
            }
            .clr-x:hover { background: #333b49; color: #eceff4; }
            .clr-x.hidden { display: none; }
            #search::placeholder, #loot-search::placeholder { color: #707a8c; }

            #sort {
                width: 100%;
                height: 38px;
                margin-top: 8px;
            }

            select {
                height: 38px;
                padding: 0 8px;
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 10px;
                color: #e4e8ef;
                font: inherit; font-size: 13px; font-weight: 700;
                outline: none;
            }

            .row2 { display: flex; gap: 8px; margin-top: 8px; }
            .row2 select, .row2 .action { flex: 1; min-width: 0; width: auto; }
            .row2 #loot-glow { flex: 2.1; }

            #loot-opts-toggle {
                display: flex; align-items: center; justify-content: space-between;
                width: 100%; height: 36px; margin-top: 8px; padding: 0 12px;
                background: #262c37; border: 1px solid #3a4252; border-radius: 9px;
                color: #e6eaf2; font: inherit; font-size: 14px; font-weight: 600;
                cursor: pointer;
            }
            #loot-opts-toggle:hover { background: #303846; }
            #loot-opts-toggle .arrow { color: #a7afbe; font-size: 10px; transition: transform .15s; }
            #loot-opts-toggle[aria-expanded="true"] .arrow { transform: rotate(180deg); }
            #loot-opts { margin: 0 0 14px; }
            #loot-opts .row2 select { padding-right: 2px; }
            #loot-opts.hidden { display: none; }

            .monster {
                display: grid;
                grid-template-columns: 1fr 84px 84px;
                gap: 8px;
                align-items: center;
                margin-top: 6px;
                padding: 12px 14px;
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 12px;
            }
            .monster span:first-child { font-size: 15px; font-weight: 800; }
            .monster span:first-child::first-letter { text-transform: uppercase; }
            .monster span:not(:first-child) {
                text-align: right;
                font-variant-numeric: tabular-nums;
                color: #8d96a7;
            }
            .monster span:last-child { color: #6fd07e; font-weight: 800; }

            .list-header {
                background: none !important;
                border-color: transparent !important;
                padding: 12px 14px 2px !important;
                color: #8d96a7 !important;
                font-size: 11px; font-weight: 800;
                letter-spacing: .1em; text-transform: uppercase;
            }
            .list-header span { color: #8d96a7 !important; font-size: 11px !important; font-weight: 800 !important; text-transform: uppercase !important; }

            .loot-row {
                display: grid;
                grid-template-columns: 1fr auto;
                gap: 8px;
                align-items: center;
                margin-top: 6px;
                padding: 11px 14px;
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 12px;
                font-weight: 800;
            }
            .loot-row span:last-child { text-align: right; color: #6fd07e; font-variant-numeric: tabular-nums; }

            #footer {
                flex: none;
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 16px 10px;
                border-top: 2px solid #262c37;
                gap: 8px;
            }
            #status { color: #6fd07e; font-size: 12px; font-weight: 700; }

            .lbm { padding: 0 14px 6px; color: #8d96a7; font-size: 12px; font-weight: 700; }
            .lbm:empty { display: none; }
            .lbr { display: flex; align-items: baseline; gap: 10px; padding: 0 14px 6px; }
            .lbr .lbm { flex: 1; min-width: 0; padding: 0; }
            .lbr .now-act { flex: none; margin-left: auto; }

            .dsec { margin-top: 18px; }
            .dsec.first { margin-top: 4px; }
            #welcome {
                margin: 0 0 12px; padding: 12px 14px; border-radius: 10px;
                background: #1f2d26; border: 1px solid #3a6a4a; color: #cfe6d6;
                font-size: 12.5px; line-height: 1.45;
            }
            #welcome .w-title { font-size: 15px; font-weight: 800; color: #eceff4; margin-bottom: 4px; }
            #welcome ul { margin: 6px 0 6px 0; padding-left: 18px; }
            #welcome li { margin: 2px 0; }
            #welcome .row2 { margin-top: 8px; }
            #welcome .action { height: 32px; font-size: 12.5px; }
            #ask { position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; padding: 20px; background: rgba(12,14,19,.72); border-radius: inherit; }
            #ask.hidden { display: none; }
            #ask-box { width: 100%; max-width: 320px; padding: 16px; background: #1c2029; border: 1px solid #3a4252; border-radius: 12px; }
            #ask-text { font-size: 14px; font-weight: 600; line-height: 1.45; }
            #ask-box .row2 { margin-top: 14px; }
            #backup-nag {
                margin: 0 0 12px; padding: 10px 12px; border-radius: 10px;
                background: #262c37; border: 1px solid #3a4252; color: #e6eaf2;
                font-size: 12.5px; line-height: 1.4;
            }
            #backup-nag .row2 { margin-top: 8px; gap: 6px; }
            #backup-nag .action { height: 32px; font-size: 12px; flex: 1 1 auto; padding: 0 8px; white-space: nowrap; }
            #backup-nag #backup-later { flex: 0 1 auto; }
            .hint { margin: 6px 2px 0; color: #8d96a7; font-size: 12px; line-height: 1.4; }
            .field {
                width: 100%; height: 36px; margin-top: 8px; padding: 0 10px;
                background: #262c37; border: 1px solid #303846; border-radius: 10px;
                color: #e4e8ef; font: inherit; font-size: 13px; font-weight: 700; outline: none;
            }
            .row2 .field { margin-top: 0; width: auto; flex: 1; min-width: 0; }
            .drow {
                display: flex; align-items: center; gap: 8px; margin-top: 6px; padding: 9px 12px;
                background: #262c37; border: 1px solid #303846; border-radius: 10px; font-size: 13px; font-weight: 700;
            }
            .drow .grow { flex: 1; min-width: 0; }
            .drow .sub { display: block; color: #8d96a7; font-size: 12px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .drow .x { cursor: pointer; color: #8d96a7; padding: 0 4px; }
            .drow .x:hover { color: #f29b9b; }
            .drow .when { color: #6fd07e; font-variant-numeric: tabular-nums; white-space: nowrap; }
            #rare-recent .drow:first-child { margin-top: 8px; }
            #data-msg:empty { display: none; }

            .lb {
                margin-top: 8px;
                background: #262c37;
                border: 1px solid #303846;
                border-radius: 12px;
            }

            .lbh {
                display: flex; align-items: center; gap: 8px;
                padding: 11px 14px;
                border-radius: 12px;
                cursor: pointer; user-select: none;
            }
            .lbh:hover { background: #2b3240; }

            .lbc { color: #8d96a7; width: 10px; font-size: 11px; }
            .lbn {
                flex: 1; min-width: 0; font-size: 15px; font-weight: 800;
                overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
            }
            .lbh.tight .lbs { display: none; }
            .lbh.two .lbn { white-space: normal; line-height: 1.25; }
            .lbk { color: #6fd07e; font-weight: 800; font-variant-numeric: tabular-nums; }
            .lbs { color: #8d96a7; font-size: 12px; }
            .lbp { width: 9px; height: 9px; border-radius: 50%; flex: none; }
            .lbx { color: #8d96a7; opacity: .4; padding: 0 2px; }
            .lbq { display: grid; place-items: center; flex: none; color: #a7afbe; opacity: .4; cursor: pointer; }
            .lbq svg, .bell svg { width: 15px; height: 15px; display: block; }
            .lbh:hover .lbq { opacity: 1; }
            .lbq.on { color: #f2c14e; opacity: 1; }
            #rare-recent .grow, #rare-recent .sub { white-space: normal; overflow: visible; }
            .share.done { color: #6fd07e !important; opacity: 1 !important; }
            .rl .share { display: inline-block; margin-top: 3px; background: none; border: 0; padding: 0; color: #a7afbe; font: inherit; font-size: 11.5px; font-weight: 700; text-decoration: underline; cursor: pointer; }
            .bell { flex: none; min-height: 0; padding: 3px; background: none; border: 0; color: #a7afbe; cursor: pointer; }
            .bell:hover { color: #e6eaf2; }
            .longlist { max-height: 200px; overflow-y: auto; }
            .bell.off { color: #f29b9b; }
            .bell.never svg { width: 12px; height: 12px; margin: 1.5px; }
            .bell.never:hover { color: #f29b9b; }
            .lbh:hover .lbx { opacity: 1; }
            .lbx:hover { color: #f87171; }

            .lbg {
                display: grid;
                grid-template-columns: repeat(auto-fill, 44px);
                gap: 6px; padding: 4px 14px 14px;
                justify-content: start;
            }

            .tile {
                position: relative; width: 44px; height: 44px;
                background: #1c2029;
                border: 1px solid #303846;
                border-radius: 9px;
                display: flex; align-items: center; justify-content: center;
            }

            .tile .ti { width: 34px; height: 34px; display: none; pointer-events: none; }
            .tile.has .ti { display: block; }
            .tile.has .tf { display: none; }
            .tf { font-size: 11px; font-weight: 800; color: #7b8799; }

            .tq {
                position: absolute; left: 3px; top: 1px;
                font-size: 10px; font-weight: 800; pointer-events: none;
                text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000;
            }
            .q1 { color: #ffff00; } .q2 { color: #ffffff; } .q3 { color: #00ff80; }

            .g-u { --gc: 85,200,120;  border-color: #55c878; box-shadow: 0 0 5px 1px rgba(var(--gc), .55); }
            .g-r { --gc: 85,168,255;  border-color: #55a8ff; box-shadow: 0 0 7px 2px rgba(var(--gc), .7); }
            .g-v { --gc: 192,132,252; border-color: #c084fc; animation: glowp 2.2s ease-in-out infinite; }
            .g-g { --gc: 245,197,66;  border-color: #f5c542; animation: glowp 2.2s ease-in-out infinite; }
            .g-x { animation: glowx 1.1s ease-in-out infinite; }

            @keyframes glowp {
                0%, 100% { box-shadow: 0 0 8px 2px rgba(var(--gc), .65); }
                50%      { box-shadow: 0 0 13px 5px rgba(var(--gc), .95); }
            }
            @keyframes glowx {
                0%, 100% { box-shadow: 0 0 10px 3px rgba(var(--gc), .8); }
                50%      { box-shadow: 0 0 18px 7px rgba(var(--gc), 1); }
            }
            @keyframes fresh {
                from { transform: scale(1.35); filter: brightness(2.2); }
                to   { transform: scale(1);    filter: none; }
            }
            .tile.fresh .ti, .tile.fresh .tf { animation: fresh .9s ease-out; }

            @media (prefers-reduced-motion: reduce) {
                #panel, .tile, .tile * { animation: none !important; }
            }
        </style>

        <div id="panel">
            <div id="header">
                <span id="header-title">Loot Tracker</span>
                <button id="close" title="Close" aria-label="Close">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>
                </button>
            </div>

            <div id="tabs">
                <button class="chip" id="tab-dashboard">Overview</button>
                <button class="chip" id="loot-view">Loot</button>
                <button class="chip" id="missing-view">Missing</button>
                <button class="chip" id="monster-view">Monsters</button>
                <button class="chip" id="data-view">Data</button>
            </div>

            <div id="content">
                <div id="reset-bar" class="hidden">
                    <span id="reset-bar-text"></span>
                    <button type="button" id="reset-bar-undo">Undo</button>
                </div>

                <div id="ask" class="hidden" role="alertdialog" aria-modal="true" aria-labelledby="ask-text">
                    <div id="ask-box">
                        <div id="ask-text"></div>
                        <div class="row2">
                            <button class="action" id="ask-no">Cancel</button>
                            <button class="action reset" id="ask-yes"></button>
                        </div>
                    </div>
                </div>
                <div id="backup-nag" class="hidden">
                    <div id="backup-nag-text"></div>
                    <div class="row2">
                        <button class="action" id="backup-now">Back up now</button>
                        <button class="action" id="backup-later">Later</button>
                        <button class="action" id="backup-never">Never ask again</button>
                    </div>
                </div>

                <div id="dashboard-view">
                    <div class="stats">
                        <div class="stat now" id="now-card">
                            <div class="now-actions view hidden" id="now-view">
                                <button type="button" class="now-act" id="now-loot-tab" title="Back to where you were on the Loot tab">Back to Loot</button>
                                <button type="button" class="now-act" id="now-current" title="The card of what you are doing now, or did last">Show current card</button>
                            </div>
                            <div class="now-top">
                                <span class="now-name" id="now-name">No kills yet</span>
                                <span class="now-state" id="now-state"></span>
                            </div>
                            <div class="now-row">
                                <span class="now-rate" id="now-rate">0.0</span>
                                <span class="muted" id="now-unit">kills/h</span>
                                <span class="now-open">
                                    <button type="button" class="now-sup hidden" id="now-hour" aria-controls="now-loot" title="Estimated from what dropped here so far and how fast you kill. Breaks don’t count.">Loot per hour</button>
                                    <button type="button" class="now-sup hidden" id="now-sup" aria-controls="now-used" title="Food, potions, runes and ammunition used here this session">Supplies</button>
                                </span>
                            </div>
                            <div class="now-used hidden" id="now-used"></div>
                            <div class="now-used hidden" id="now-loot"></div>
                            <div class="raid-tell hidden" id="raid-tell"><span>When this raid ends:</span><button type="button" class="now-sup" id="tell-notify" aria-pressed="false">Notify</button><button type="button" class="now-sup" id="tell-flash" aria-pressed="false">Flash taskbar</button></div>
                            <div class="muted" id="now-sub">Start killing to see your rate here.</div>
                            <div class="muted" id="now-rare"></div>
                            <div class="muted hidden" id="now-miss"></div>
                            <div class="note hidden" id="note"><span id="note-text"></span><textarea id="note-in" class="field hidden" maxlength="300" rows="3" placeholder="Gear, food, anything" aria-label="Your note"></textarea><div id="goal-row" class="hidden"><span id="goal-text"></span><button type="button" class="now-act" id="goal-x">Remove</button></div><div id="goal-form" class="row2 hidden"><input id="goal-in" class="field" type="number" min="1" placeholder="How many" aria-label="How many more"><button type="button" class="action" id="goal-ok">Start</button></div><div class="links"><button type="button" class="now-act" id="note-edit">Add note</button><button type="button" class="now-act" id="goal-set">Set goal</button><button type="button" class="now-act hidden" id="log-open">Raid log</button></div><div id="raid-box" class="hidden"><div class="log-tools"><select id="log-range" aria-label="Which raids"><option value="12">Last 12 hours</option><option value="24" selected>Last 24 hours</option><option value="0">All saved raids</option></select><label><input type="checkbox" id="log-low">Only below 40,000</label></div><div id="log-stats"></div><div id="raid-log"></div><button type="button" class="now-act" id="log-clear" title="Clear only this list. Clears, loot and times stay.">Clear raid log</button></div></div>
                            <div class="now-actions" id="now-actions">
                                <button type="button" class="now-act" id="now-reset-kills" title="Reset this monster's session kill count">Reset Session Kills</button>
                                <button type="button" class="now-act" id="now-reset-rate" title="Restart this monster's kills/hour">Reset Kills/hour</button>
                            </div>
                            <div class="now-actions hidden" id="now-undo-row">
                                <span class="muted" id="now-undo-text"></span>
                                <button type="button" class="now-act" id="now-undo">Undo</button>
                            </div>
                        </div>

                        <div class="stat chest hidden">
                            <div class="number" id="chests">0</div>
                            <div class="muted">Chests looted</div>
                        </div>

                        <div class="stat chest hidden">
                            <div class="number" id="cph">0.0</div>
                            <div class="muted">Chests / hour</div>
                        </div>

                        <div class="stat clue hidden">
                            <div class="number" id="clues">0</div>
                            <div class="muted">Clues completed</div>
                        </div>

                        <div class="stat clue hidden">
                            <div class="number" id="cluesph">0.0</div>
                            <div class="muted">Clues / hour</div>
                        </div>
                    </div>

                    <div class="dsec"><span class="caps">Recent rare drops</span></div>
                    <div id="rare-recent"></div>
                    <div class="dsec"><span class="caps">Last 7 days</span></div>
                    <div class="week" id="week"></div>
                    <div class="hint" id="week-sum"></div>
                    <div class="all-resets">
                        <button type="button" class="hdr-reset" id="reset-all-kills" title="Reset every monster's session kill count (also chests and clues looted)">Reset All Kill Count</button>
                        <button type="button" class="hdr-reset" id="reset-all-rates" title="Restart every monster's kills/hour (also chests/hour and clues/hour)">Reset All Kills/hour</button>
                    </div>
                </div>

                <div id="monster-view-panel" class="hidden">
                    <input id="search" type="text"
                        placeholder="Search monsters...">

                    <select id="sort">
                        <option value="session">Sort: Session kills</option>
                        <option value="lifetime">Sort: Lifetime kills</option>
                        <option value="name">Sort: Name</option>
                    </select>

                    <div class="monster list-header">
                        <span>Monster</span>
                        <span>Lifetime</span>
                        <span>Session</span>
                    </div>

                    <div id="list"></div>
                </div>

                <div id="loot-view-panel" class="hidden">
                    <input id="loot-search" type="text"
                        placeholder="Search loot or monsters...">
                    <div class="hint hidden" id="loot-search-sum"></div>

                    <button id="loot-opts-toggle" type="button" aria-expanded="false" aria-controls="loot-opts">
                        <span>Options</span><span class="arrow">▼</span>
                    </button>

                    <div id="loot-opts" class="hidden">
                    <div class="row2">
                        <select id="loot-group" title="Group loot">
                            <option value="monster">By monster</option>
                            <option value="all">All items</option>
                        </select>
                        <select id="loot-sort" title="Sort">
                            <option value="recent">Sort: Recent</option>
                            <option value="rarity">Sort: Rarity</option>
                            <option value="quantity">Sort: Quantity</option>
                            <option value="name">Sort: Name</option>
                        </select>
                    </div>

                    <div class="row2">
                        <select id="loot-glow" title="Which drops glow">
                            <option value="Uncommon">Glow: Uncommon+</option>
                            <option value="Rare">Glow: Rare+</option>
                            <option value="Very rare">Glow: Very rare</option>
                            <option value="Off">Glow: Off</option>
                        </select>
                        <button class="action" id="loot-icons" title="Show item pictures">Icons: on</button>
                    </div>

                    <div class="row2">
                        <button class="action" id="loot-fold" title="Collapse or expand every box">Fold all</button>
                        <button class="action reset" id="clear-loot" title="Delete all loot recorded by the tracker">Clear loot</button>
                    </div>

                    <div class="row2">
                        <button class="action" id="alert-tier" title="Sound and button flash when a drop this rare or rarer arrives">Alert: Rare+</button>
                        <button class="action" id="alert-sound" title="Play a chime with the alert">Sound: on</button>
                    </div>
                    </div>

                    <div class="loot-row list-header" id="loot-list-header">
                        <span>Item</span>
                        <span style="text-align:right">Quantity</span>
                    </div>

                    <div id="loot-list"></div>
                </div>

                <div id="missing-view-panel" class="hidden">
                    <select id="miss-what" aria-label="Which to show"><option value="bosses">Bosses and raids</option><option value="all">Everything I have killed</option></select>
                    <div class="hint" id="miss-sum"></div>
                    <div id="miss-list"></div>
                </div>
                <div id="data-view-panel" class="hidden">
                    <div class="dsec first"><span class="caps">Backup</span></div>
                    <div class="hint">Your loot and settings live in this browser only. <span id="backup-info"></span></div>
                    <div class="row2">
                        <button class="action" id="backup-open">Open backups</button>
                        <button class="action" id="backup-toggle"></button>
                    </div>
                    <div class="dsec"><span class="caps">Spreadsheet</span></div>
                    <div class="row2">
                        <button class="action" id="export-csv" title="One row per monster and item">Export loot as CSV</button>
                    </div>
                    <div class="hint">Opens in Excel or Google Sheets. This is not a backup.</div>

                    <div class="dsec"><span class="caps">Rarity overrides</span></div>
                    <div class="hint">Rate an item the Wiki does not list.</div>
                    <input id="ov-name" class="field" type="text" placeholder="Item name (e.g. Cinderglass)">
                    <div class="row2">
                        <select id="ov-tier">
                            <option>Uncommon</option>
                            <option selected>Rare</option>
                            <option>Very rare</option>
                            <option>Common</option>
                        </select>
                        <input id="ov-n" class="field" type="number" min="1" placeholder="1 in ...">
                        <button class="action" id="ov-add">Add</button>
                    </div>
                    <div id="ov-list"></div>
                    <div class="dsec"><span class="caps">Items without an alert</span></div>
                    <div class="hint">They still count and glow, but nothing flashes or sounds. Some common drops are here from the start. Click ✕ to get alerts for one again.</div>
                    <div class="row2">
                        <input id="mute-name" class="field" type="text" placeholder="Item name">
                        <button class="action" id="mute-add">Mute</button>
                    </div>
                    <div id="mute-list" class="longlist"></div>
                    <div id="unlisted" class="hidden">
                        <div class="dsec"><span class="caps">Never in Recent rare drops</span></div>
                        <div class="hint">Some common drops are here from the start. Click ✕ to show one there again.</div>
                        <div id="unlisted-list" class="longlist"></div>
                    </div>

                    <div class="dsec"><span class="caps">Session history</span></div>
                    <div id="hist-list"></div>
                    <div class="row2"><button class="action reset" id="clear-history">Clear history</button></div>
                    <div class="dsec"><span class="caps">Reset</span></div>
                    <div class="hint">Erases everything the tracker has saved in this browser (loot, history, settings and icons) and starts fresh. Your game is not touched.</div>
                    <div class="row2"><button class="action reset" id="wipe-data">Reset all tracker data</button></div>
                    <div class="hint" id="data-msg"></div>
                </div>
            </div>

            <div id="footer">
                <span id="status">● Tracking</span>
                <span class="muted" id="wiki-date" title="Drop chances come from the IdleVale Wiki">Rarity: Wiki ${WIKI_DATE}</span>
            </div>
        </div>
    `;

      document.body.appendChild(host);

      for (const type of ['keydown', 'keyup', 'keypress']) {
        host.addEventListener(type, event => {
          const origin = event.composedPath ? event.composedPath()[0] : event.target;
          if (origin && /^(INPUT|TEXTAREA|SELECT)$/.test(origin.tagName || '')) event.stopPropagation();
        });
      }

      host.style.display = 'none';
      host.style.setProperty('--ivt-font', getComputedStyle(document.body).fontFamily);

      // ------------------------------------------------------------
      // View switching
      // ------------------------------------------------------------

      function updateView() {
        $('dashboard-view').classList.toggle('hidden', tracker.activeView !== 'dashboard');

        $('monster-view-panel').classList.toggle('hidden', tracker.activeView !== 'monsters');

        $('loot-view-panel').classList.toggle('hidden', tracker.activeView !== 'loot');

        $('data-view-panel').classList.toggle('hidden', tracker.activeView !== 'data');
        $('data-view').classList.toggle('on', tracker.activeView === 'data');
        $('missing-view').classList.toggle('on', tracker.activeView === 'missing');
        $('missing-view-panel').classList.toggle('hidden', tracker.activeView !== 'missing');
        if (tracker.activeView === 'missing') renderMissing();

        $('tab-dashboard').classList.toggle('on', tracker.activeView === 'dashboard');
        $('monster-view').classList.toggle('on', tracker.activeView === 'monsters');
        $('loot-view').classList.toggle('on', tracker.activeView === 'loot');

        saveTracker();
      }

      $('monster-view').addEventListener('click', () => {
        tracker.activeView = 'monsters';
        renderMonsters(previous);
        updateView();
      });

      $('loot-view').addEventListener('click', () => {
        tracker.activeView = 'loot';
        renderLoot();
        updateView();
      });

      $('missing-view').addEventListener('click', () => {
        tracker.activeView = 'missing';
        updateView();
      });
      $('miss-what').addEventListener('change', () => {
        missSig = '';
        renderMissing();
      });
      const BOSSES =
        'gutrot ironjaw briar_witch dreadnoth archmage_veyl king_black_dragon dagannoth_rex dagannoth_prime dagannoth_supreme ozryx dusk aragog vexis zulrah fight_caves tempoross malzareth crimson_depths'.split(
          ' ',
        );
      const many = (n, word) => formatNumber(n) + ' ' + word + (n === 1 ? '' : 's');

      function drawWeek() {
        const d = tracker.days,
          sum = f => weekSum(d, f, 0),
          before = weekSum(d, 'k', 7);
        weekBars($('week'), d, 'k', x =>
          [many(x.k || 0, 'kill'), many(x.r || 0, 'rare drop'), many(x.c || 0, 'raid clear')].join('\n'),
        );
        const text =
          many(sum('k'), 'kill') +
          ' · ' +
          many(sum('r'), 'rare drop') +
          ' · ' +
          many(sum('c'), 'raid clear') +
          (before ? '. The 7 days before: ' + many(before, 'kill') + '.' : '');
        if ($('week-sum').textContent !== text) $('week-sum').textContent = text;
      }

      let missSig = '';

      function rareDrops(source) {
        const raid = !!RAIDS[source],
          cave = source === 'fight_caves',
          table = raid ? tableFor(RAIDS[source].table) : tableFor(source);
        if (!table) return null;
        const save = (previous && previous.loot) || {},
          own = new Set();
        for (const [id, n] of Object.entries(
          Object.assign(
            {},
            save.pets,
            raid ? raidLoot(save, source) : cave ? Object.assign({}, save[CAVE_BOSS], save.fight_caves) : save[source],
          ),
        )) {
          if (!(Number(n) > 0)) continue;
          const k = aliasKey('', canonKey(idToName(id)));
          for (const a of [k, aliasKey(source, k), canonKey(displayName(k)), canonKey(idToName(id))]) own.add(a);
        }
        const tiers = raid || cave ? ['Uncommon', 'Rare', 'Very rare'] : ['Rare', 'Very rare'],
          n = lifeCount(source),
          all = [];
        for (const [key, e] of table.drops) {
          if (!e || e.typical || !(e.n >= 2) || !tiers.includes(e.rarity)) continue;
          const name = WIKI_NAMES.get(key) || idToName(key);
          all.push({
            name,
            n: e.n,
            rarity: e.rarity,
            have: own.has(key) || own.has(canonKey(name)),
            p: chanceByNow(e.n, n),
          });
        }
        return all.length ? { source, n, all, left: all.filter(d => !d.have).sort((a, b) => a.n - b.n) } : null;
      }

      function renderMissing() {
        const every = $('miss-what').value === 'all',
          killed =
            previous && previous.monsters
              ? Object.keys(previous.monsters).filter(m => previous.monsters[m] > 0 && !CAVE_IDS.has(m))
              : [];
        const list = [...new Set([...BOSSES, ...(every ? killed : [])])]
          .map(rareDrops)
          .filter(d => d && (!every || d.n > 0));
        // Sorts by progress, with completed sources last.
        const rank = d => (!d.left.length ? 2 : d.n > 0 ? 0 : 1);
        list.sort((a, b) => rank(a) - rank(b) || a.left.length - b.left.length || b.n - a.n);
        const sig = JSON.stringify([every, list.map(d => [d.source, d.n, d.left.length])]);
        if (sig === missSig) return;
        missSig = sig;
        const total = list.reduce((a, d) => a + d.all.length, 0),
          left = list.reduce((a, d) => a + d.left.length, 0);
        $('miss-sum').textContent = previous
          ? 'You have ' +
            formatNumber(total - left) +
            ' of ' +
            formatNumber(total) +
            ' rare drops. Closest to complete first.'
          : 'Waiting for the game…';
        $('miss-list').replaceChildren(
          ...list.map(d => {
            const box = document.createElement('div'),
              head = document.createElement('div'),
              name = document.createElement('span'),
              count = document.createElement('span');
            box.className = 'lb miss';
            head.className = 'miss-top';
            name.textContent = sourceName(d.source);
            count.className = 'muted';
            count.textContent =
              d.all.length -
              d.left.length +
              ' of ' +
              d.all.length +
              ' · ' +
              formatNumber(d.n) +
              ' ' +
              unitOf(d.source, d.n);
            head.append(name, count);
            box.append(head);
            for (const m of d.left) {
              const line = document.createElement('div'),
                item = document.createElement('span'),
                odds = document.createElement('span'),
                chance = document.createElement('span');
              line.className = 'miss-row';
              putTinted(item, tint(m.rarity, capital(m.name)));
              odds.textContent = '1/' + fmtOdds(m.n);
              chance.textContent = d.n > 0 ? fmtChance(m.p) + ' by now' : '';
              line.append(item, odds, chance);
              box.append(line);
            }
            if (!d.left.length) {
              const line = document.createElement('div');
              line.className = 'all';
              line.textContent = 'Complete';
              box.append(line);
            }
            return box;
          }),
        );
      }

      $('data-view').addEventListener('click', () => {
        tracker.activeView = 'data';
        renderData();
        updateView();
      });

      const showCurrent = () => {
        viewKey = null;
        tracker.activeView = 'dashboard';
        updateView();
        renderNow();
      };
      $('tab-dashboard').addEventListener('click', showCurrent);
      $('now-current').addEventListener('click', showCurrent);
      $('now-loot-tab').addEventListener('click', () => {
        const at = lootScroll;
        viewKey = null;
        $('loot-view').click();
        renderNow();
        $('content').scrollTop = at;
      });

      $('close').addEventListener('click', () => setPanelHidden(true));

      $('now-reset-kills').addEventListener('click', resetCardKills);
      for (const k of ['notify', 'flash'])
        $('tell-' + k).addEventListener('click', () => {
          tracker.raidTell[k] = !tracker.raidTell[k];
          saveTracker();
          raidEnds();
        });
      $('now-hour').addEventListener('click', () => {
        tracker.hourShown = !tracker.hourShown;
        saveTracker();
        renderNow();
      });
      $('now-sup').addEventListener('click', () => {
        tracker.suppliesShown = !tracker.suppliesShown;
        saveTracker();
        renderNow();
      });
      $('now-reset-rate').addEventListener('click', resetCardRate);
      $('now-undo').addEventListener('click', undoCardReset);

      // ------------------------------------------------------------
      // Options, alerts, data tab
      // ------------------------------------------------------------

      const ALERT_LABELS = {
        Off: 'Alert: off',
        Uncommon: 'Alert: Uncommon+',
        Rare: 'Alert: Rare+',
        'Very rare': 'Alert: Very rare',
      };
      const ALERT_NEXT = { Off: 'Uncommon', Uncommon: 'Rare', Rare: 'Very rare', 'Very rare': 'Off' };

      function syncAlertButtons() {
        $('alert-tier').textContent = ALERT_LABELS[tracker.alertTier];
        $('alert-sound').textContent = 'Sound: ' + (tracker.alertSound ? 'on' : 'off');
      }

      syncAlertButtons();

      $('alert-tier').addEventListener('click', () => {
        tracker.alertTier = ALERT_NEXT[tracker.alertTier] || 'Rare';
        syncAlertButtons();
        saveTracker();
      });
      $('alert-sound').addEventListener('click', () => {
        tracker.alertSound = !tracker.alertSound;
        tracker.alertSoundUser = true;
        syncAlertButtons();
        saveTracker();
        if (tracker.alertSound) playChime(1);
      });

      function setOptsOpen(open) {
        $('loot-opts').classList.toggle('hidden', !open);
        $('loot-opts-toggle').setAttribute('aria-expanded', String(open));
      }

      setOptsOpen(tracker.lootOptsOpen);
      $('loot-opts-toggle').addEventListener('click', () => {
        tracker.lootOptsOpen = $('loot-opts').classList.contains('hidden');
        setOptsOpen(tracker.lootOptsOpen);
        saveTracker();
      });

      function fmtAgo(ms) {
        const m = Math.floor(ms / 60000);
        if (m < 1) return 'just now';
        if (m < 60) return m + 'm ago';
        const h = Math.floor(m / 60);
        return h < 24 ? h + 'h ago' : Math.floor(h / 24) + 'd ago';
      }

      function fmtDuration(ms) {
        const m = Math.max(1, Math.round(ms / 60000));
        return m < 60 ? m + 'm' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
      }

      function dataRow(main, sub, right, onRemove) {
        const row = document.createElement('div');
        row.className = 'drow';
        const grow = document.createElement('span');
        grow.className = 'grow';
        putTinted(grow, main);
        if (sub) {
          const small = document.createElement('span');
          small.className = 'sub';
          small.textContent = sub;
          grow.appendChild(small);
        }
        row.appendChild(grow);
        if (right) {
          const when = document.createElement('span');
          when.className = 'when';
          when.textContent = right;
          row.appendChild(when);
        }
        if (onRemove) {
          const x = document.createElement('span');
          x.className = 'x';
          x.textContent = '✕';
          x.title = 'Remove';
          x.addEventListener('click', onRemove);
          row.appendChild(x);
        }
        return row;
      }

      function capital(text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
      }

      // Draws Recent rare drops.
      async function drawCard({ title, sub, color, items }) {
        const cols = 8,
          size = 56,
          gap = 8,
          pad = 20,
          rows = Math.ceil(items.length / cols),
          w = pad * 2 + cols * size + (cols - 1) * gap,
          h = 92 + rows * (size + gap) + 34,
          k = 2;
        const c = document.createElement('canvas'),
          x = c.getContext('2d');
        c.width = w * k;
        c.height = h * k;
        x.scale(k, k);
        x.fillStyle = '#1c2029';
        x.fillRect(0, 0, w, h);
        x.fillStyle = color || '#f2c14e';
        x.fillRect(0, 0, w, 4);
        const font = (px, weight) => {
          x.font = weight + ' ' + px + 'px Montserrat, system-ui, sans-serif';
        };
        const fit = (text, px, weight, most) => {
          do font(px, weight);
          while (x.measureText(text).width > most && --px > 9);
          return text;
        };
        x.textBaseline = 'alphabetic';
        x.fillStyle = '#ffffff';
        x.fillText(fit(title, 22, 800, w - 2 * pad), pad, 40);
        x.fillStyle = '#c3cad6';
        x.fillText(fit(sub, 14, 600, w - 2 * pad), pad, 64);
        for (const [i, it] of items.entries()) {
          const l = pad + (i % cols) * (size + gap),
            t = 82 + Math.floor(i / cols) * (size + gap),
            edge = RARITY_COLORS[it.rarity];
          x.fillStyle = '#14181f';
          x.beginPath();
          x.roundRect(l, t, size, size, 9);
          x.fill();
          x.strokeStyle = edge || '#2e3440';
          x.lineWidth = edge ? 2 : 1;
          x.stroke();
          const url = petPic(it.source, it.key) || (await resolveIcon(it.key)),
            img = new Image();
          let ok = false;
          if (url) {
            img.src = url;
            try {
              await img.decode();
              ok = true;
            } catch (e) {}
          }
          if (ok) {
            const s = Math.min(40 / img.naturalWidth, 40 / img.naturalHeight) || 1,
              iw = img.naturalWidth * s,
              ih = img.naturalHeight * s;
            x.drawImage(img, l + (size - iw) / 2, t + (size - ih) / 2 + 3, iw, ih);
          } else {
            x.fillStyle = '#8d96a7';
            font(16, 700);
            x.textAlign = 'center';
            x.fillText(initials(displayName(it.key)), l + size / 2, t + size / 2 + 8);
            x.textAlign = 'left';
          }
          font(12, 800);
          x.lineWidth = 3;
          x.strokeStyle = '#000000';
          x.strokeText(fmtQty(it.qty).text, l + 5, t + 14);
          x.fillStyle = it.qty >= 1e5 ? '#ffffff' : '#ffff00';
          x.fillText(fmtQty(it.qty).text, l + 5, t + 14);
        }
        x.fillStyle = '#8d96a7';
        font(11, 600);
        x.fillText(
          'IdleVale Toolkit · ' +
            new Date().toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' }),
          pad,
          h - 14,
        );
        return new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error('No picture'))), 'image/png'));
      }

      // Copies a picture to the clipboard, or saves it as a file.
      async function sharePicture(card, button) {
        const was = button.title,
          text = button.tagName === 'BUTTON' ? button.textContent : '',
          png = drawCard(card);
        const say = words => {
          button.title = words;
          button.classList.add('done');
          if (text) button.textContent = words;
          setTimeout(() => {
            button.title = was;
            button.classList.remove('done');
            if (text) button.textContent = text;
          }, 2500);
        };
        try {
          await navigator.clipboard.write([new PAGE.ClipboardItem({ 'image/png': png })]);
          say('Copied. Paste it anywhere.');
        } catch (e) {
          downloadFile(
            'idlevale-' +
              card.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '') +
              '.png',
            await png,
            'image/png',
          );
          say('Saved as a picture');
        }
      }

      function shareBox(source, button) {
        const items = [];
        for (const key of Object.keys(tracker.lootSources)) {
          const qty = inBox(source, key).reduce((n, i) => n + i[1], 0);
          if (qty > 0) items.push({ key, source, qty, rarity: (entryFor(source, key) || {}).rarity });
        }
        const rank = i => RARITY_RANK[i.rarity] ?? 9,
          n = sourceKills(source);
        items.sort((a, b) => rank(a) - rank(b) || b.qty - a.qty);
        return sharePicture(
          {
            title: sourceName(source),
            sub:
              (n > 0 ? many(n, unitOf(source, 1)) + ' · ' : '') +
              many(items.length, 'item') +
              (items.length > 40 ? ', the best 40 shown' : ''),
            items: items.slice(0, 40),
            color: RARITY_COLORS[(items[0] || {}).rarity],
          },
          button,
        );
      }

      function shareRaid(r, button) {
        const items = (r.got || []).map(([id, qty]) => {
          const key = aliasKey('', canonKey(idToName(id)));
          if (!tracker.lootIds[key]) tracker.lootIds[key] = id;
          return {
            key,
            source: r.raid,
            qty,
            rarity: id === r.rare ? 'Very rare' : (entryFor(r.raid, key) || {}).rarity,
          };
        });
        items.sort((a, b) => (RARITY_RANK[a.rarity] ?? 9) - (RARITY_RANK[b.rarity] ?? 9) || b.qty - a.qty);
        return sharePicture(
          {
            title: RAIDS[r.raid].name,
            sub:
              (r.how === 'clear' ? 'Cleared in ' : r.how === 'death' ? 'Died after ' : 'Ended after ') +
              fmtRun(r.secs) +
              (r.rare ? ' · Purple chest!' : ''),
            items,
            color: r.rare ? '#c084fc' : '#6fd07e',
          },
          button,
        );
      }

      let recentSig = null;
      const CAMERA =
        '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 7.5l4-4 4 4M5 12v7.5h14V12"/></svg>';
      const PIN =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-1 6 4 4v2H6v-2l4-4zM12 15v6" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
      const BELL = off =>
        '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21.5h4"/>' +
        (off ? '<path d="M3.5 3.5l17 17"/>' : '') +
        '</svg>';

      function unlist(key, on) {
        if (on) tracker.unlisted[key] = true;
        else delete tracker.unlisted[key];
        saveTracker();
        renderRecent();
        renderData();
      }

      function mute(key, on) {
        if (on) tracker.muted[key] = true;
        else delete tracker.muted[key];
        saveTracker();
        renderRecent();
        renderData();
      }

      function renderRecent() {
        if (tracker.panelHidden || tracker.activeView !== 'dashboard') return;
        const box = $('rare-recent');
        const items = tracker.rareLog
          .filter(r => !tracker.unlisted[r.key])
          .slice(-5)
          .reverse();
        const sig = items.map(i => i.t + ':' + fmtAgo(Date.now() - i.t) + !!tracker.muted[i.key]).join('|');
        if (sig === recentSig) return;
        recentSig = sig;

        const frag = document.createDocumentFragment();
        if (!items.length) {
          const none = document.createElement('div');
          none.className = 'hint';
          none.textContent = 'Nothing rare yet.';
          frag.appendChild(none);
        }
        for (const r of items) {
          const odds = r.rarity === 'Gold' || !r.n ? r.rarity : '1/' + fmtOdds(r.n) + ' ' + r.rarity;
          const row = dataRow(
              tint(r.rarity, capital(displayName(r.key))) + (r.qty > 1 ? ' ×' + r.qty : ''),
              sourceName(r.source) + ' · ' + odds + (r.nth ? ' · ' + nthText(r.source, r.nth) : ''),
              fmtAgo(Date.now() - r.t),
            ),
            bell = document.createElement('button'),
            off = !!tracker.muted[r.key];
          bell.type = 'button';
          bell.className = 'bell' + (off ? ' off' : '');
          bell.innerHTML = BELL(off);
          bell.title = off
            ? 'No alert for this item. Click to turn it on again.'
            : 'Don’t alert for this item any more';
          bell.setAttribute('aria-label', bell.title);
          bell.addEventListener('click', () => mute(r.key, !off));
          row.appendChild(bell);
          const never = document.createElement('button');
          never.type = 'button';
          never.className = 'bell never';
          never.innerHTML = CROSS;
          never.title = 'Never show this item here again. It still counts, and the Data tab can bring it back.';
          never.setAttribute('aria-label', 'Never show ' + displayName(r.key) + ' here again');
          never.addEventListener('click', () => unlist(r.key, true));
          row.appendChild(never);
          frag.appendChild(row);
        }
        box.replaceChildren(frag);
      }

      function recordSessionHistory() {
        const subdues = tracker.raidSession[STORM] || 0;
        if (!(tracker.sessionKills > 0 || tracker.sessionChests > 0 || tracker.sessionClues > 0 || subdues > 0)) return;
        const end = Date.now();
        tracker.history.push({
          start: tracker.sessionStarted,
          end,
          kills: tracker.sessionKills,
          kph: getKPH(),
          chests: tracker.sessionChests,
          clues: tracker.sessionClues,
          subdues,
          top: Object.entries(tracker.monsterKills)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([m, c]) => ({ m, c })),
          notable: tracker.rareLog
            .filter(r => r.t >= tracker.sessionStarted)
            .slice(-10)
            .map(r => ({ key: r.key, source: r.source, rarity: r.rarity, n: r.n, qty: r.qty })),
        });
        if (tracker.history.length > 50) tracker.history.splice(0, tracker.history.length - 50);
      }

      function setDataMessage(text) {
        $('data-msg').textContent = text || '';
      }

      function renderData() {
        $('wiki-date').textContent = 'Rarity: Wiki ' + WIKI_DATE;

        const ov = document.createDocumentFragment();
        for (const [key, o] of Object.entries(tracker.rarityOverrides)) {
          ov.appendChild(
            dataRow(o.name || key, o.rarity + ' · 1/' + fmtOdds(o.n), '', () => {
              delete tracker.rarityOverrides[key];
              lootRev++;
              saveTracker();
              renderData();
              renderLoot();
            }),
          );
        }
        $('ov-list').replaceChildren(ov);
        const byName = o => Object.keys(o).sort((a, b) => displayName(a).localeCompare(displayName(b))),
          gone = byName(tracker.unlisted);
        $('unlisted').classList.toggle('hidden', !gone.length);
        $('unlisted-list').replaceChildren(
          ...gone.map(key => dataRow(capital(displayName(key)), 'Not shown', '', () => unlist(key, false))),
        );
        $('mute-list').replaceChildren(
          ...byName(tracker.muted).map(key =>
            dataRow(capital(displayName(key)), 'No alert', '', () => mute(key, false)),
          ),
        );

        const hist = document.createDocumentFragment();
        const list = tracker.history.slice(-10).reverse();
        if (!list.length) {
          const none = document.createElement('div');
          none.className = 'hint';
          none.textContent = 'Reset the session on the Overview tab to save one here.';
          hist.appendChild(none);
        }
        for (const h of list) {
          const hours = (h.end - h.start) / 3600000;
          const when = new Date(h.start).toLocaleString([], {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
          });
          const top = (h.top || []).map(t => sourceName(t.m) + ' ' + formatNumber(t.c)).join(', ');
          const notable = (h.notable || []).map(n => capital(displayName(n.key))).join(', ');
          hist.appendChild(
            dataRow(
              when + ' · ' + fmtDuration(h.end - h.start),
              (h.kills > 0 || !(h.subdues > 0)
                ? formatNumber(h.kills) +
                  ' kills' +
                  (h.kph > 0
                    ? ' (' + formatRate(h.kph) + '/h)'
                    : !('kph' in h) && hours > 0
                      ? ' (' + formatRate(h.kills / hours) + '/h)'
                      : '') +
                  (h.subdues > 0 ? ' · ' : '')
                : '') +
                (h.subdues > 0 ? formatNumber(h.subdues) + ' ' + unitOf(STORM, h.subdues) : '') +
                (top ? ' · ' + top : '') +
                (notable ? ' · ' + notable : ''),
              '',
            ),
          );
        }
        $('hist-list').replaceChildren(hist);
      }

      // Asks for confirmation inside the window.
      let answer = null;

      function askFirst(text, yes) {
        if (answer) answer(false);
        const before = shadow.activeElement;
        $('ask-text').textContent = text;
        $('ask-yes').textContent = yes;
        $('ask').classList.remove('hidden');
        $('ask-no').focus();
        return new Promise(resolve => {
          answer = ok => {
            answer = null;
            $('ask').classList.add('hidden');
            if (before && before.isConnected) before.focus();
            resolve(ok);
          };
        });
      }

      $('ask-yes').addEventListener('click', () => answer && answer(true));
      $('ask-no').addEventListener('click', () => answer && answer(false));
      $('ask').addEventListener('keydown', e => {
        if (e.key === 'Escape' && answer) {
          e.stopPropagation();
          answer(false);
        }
        if (e.key === 'Tab') {
          e.preventDefault();
          (shadow.activeElement === $('ask-no') ? $('ask-yes') : $('ask-no')).focus();
        }
      });

      $('clear-history').addEventListener('click', async () => {
        if (!tracker.history.length || !(await askFirst('Delete the saved session history?', 'Delete'))) return;
        const before = tracker.history;
        tracker.history = [];
        allUndo = {
          text: 'History cleared.',
          until: Date.now() + 8000,
          undo() {
            tracker.history = before.concat(tracker.history).slice(-50);
            renderData();
          },
        };
        saveTracker();
        renderData();
        renderAllUndo();
      });

      function downloadFile(name, text, type) {
        const url = URL.createObjectURL(new Blob([text], { type }));
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      }

      // ------------------------------------------------------------
      // Backup reminder
      // ------------------------------------------------------------
      const BACKUP_DUE_MS = 7 * 86400000; // Remind after 7 days
      const BACKUP_SNOOZE_MS = 3 * 86400000; // Snooze for 3 days

      function agoText(ms) {
        const days = Math.floor(ms / 86400000);
        if (days < 1) return 'today';
        return days === 1 ? '1 day ago' : days + ' days ago';
      }

      function backupDue(now) {
        if (tracker.backupNever) return false;
        if (!Object.keys(tracker.lootItems).length) return false;
        if (now < tracker.backupSnooze) return false;
        return !lastBackup() || now - lastBackup() > BACKUP_DUE_MS;
      }

      let backupCheckedAt = 0;

      function updateBackupNag(force) {
        const nag = $('backup-nag');
        if (!nag) return;
        const now = Date.now();
        if (!force && now - backupCheckedAt < 30000) return;
        backupCheckedAt = now;
        const due = backupDue(now);
        nag.classList.toggle('hidden', !due);
        if (due) {
          $('backup-nag-text').textContent = lastBackup()
            ? 'Your last backup was ' + agoText(now - lastBackup()) + '. Your loot lives only in this browser.'
            : 'No backup yet. Your loot lives only in this browser and is lost if the site data is cleared.';
        }
        const toggle = $('backup-toggle');
        if (toggle) toggle.textContent = 'Reminders: ' + (tracker.backupNever ? 'Off' : 'On');
        const info = $('backup-info');
        if (info) {
          info.textContent = lastBackup() ? 'Last backup: ' + agoText(now - lastBackup()) + '.' : 'No backup made yet.';
        }
      }

      function saveBackup() {
        backups.save();
        tracker.backupSnooze = 0;
        saveTracker();
        updateBackupNag(true);
      }

      const lastBackup = () => Math.max(tracker.lastBackup, backups.last());

      saveTracker();

      // ------------------------------------------------------------
      // Reset all tracker data
      // ------------------------------------------------------------
      let wipeArmed = 0;
      let wipeTimer = null;

      function disarmWipe() {
        wipeArmed = 0;
        clearTimeout(wipeTimer);
        $('wipe-data').textContent = 'Reset all tracker data';
      }

      $('wipe-data').addEventListener('click', () => {
        if (!wipeArmed) {
          wipeArmed = Date.now();
          $('wipe-data').textContent = 'Click again to erase everything';
          wipeTimer = setTimeout(disarmWipe, 6000);
          return;
        }
        clearTimeout(wipeTimer);
        $('wipe-data').disabled = true;
        $('wipe-data').textContent = 'Saving a copy first…';
        const erase = () => {
          wiping = true;
          try {
            localStorage.removeItem(TRACKER_KEY);
          } catch (e) {}
          try {
            indexedDB.deleteDatabase('idlevale-kill-tracker-icons');
          } catch (e) {}
          $('wipe-data').textContent = 'Erased. Reloading…';
          setTimeout(() => location.reload(), 600);
        };
        saveCopy('wipe').then(erase, async () => {
          if (await askFirst('A safety copy could not be made. Erase everything anyway?', 'Erase')) {
            erase();
            return;
          }
          $('wipe-data').disabled = false;
          disarmWipe();
        });
      });
      $('backup-now').addEventListener('click', saveBackup);
      $('backup-open').addEventListener('click', () => backups.open());
      $('backup-never').addEventListener('click', () => {
        tracker.backupNever = true;
        saveTracker();
        updateBackupNag(true);
        setDataMessage('Backup reminders are off. You can turn them back on here.');
      });
      $('backup-toggle').addEventListener('click', () => {
        tracker.backupNever = !tracker.backupNever;
        tracker.backupSnooze = 0;
        saveTracker();
        updateBackupNag(true);
        setDataMessage(tracker.backupNever ? 'Backup reminders are off.' : 'Backup reminders are on.');
      });
      $('backup-later').addEventListener('click', () => {
        tracker.backupSnooze = Date.now() + BACKUP_SNOOZE_MS;
        saveTracker();
        updateBackupNag(true);
      });

      // ------------------------------------------------------------
      // Spreadsheet export
      // ------------------------------------------------------------
      function csvCell(value) {
        let v = value === undefined || value === null ? '' : String(value);
        if (typeof value === 'string' && /^[=+\-@\t\r]/.test(v)) v = "'" + v;
        return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      }

      function buildLootCsv() {
        const head = [
          'Source',
          'Item',
          'Quantity',
          'Rarity',
          'Odds (1 in)',
          'Notes',
          'Kills of source',
          'Expected drops',
          'Kills since last drop',
        ];
        const rows = [];
        const add = (source, key, qty) => {
          if (!(qty > 0)) return;
          const e = entryFor(source, key);
          const kills = source ? sourceKills(source) : 0;
          const hasOdds = e && !e.typical && !e.note && e.rarity !== 'Always' && e.n >= 1;
          const ld = tracker.lastDrop[source] && tracker.lastDrop[source][key];
          rows.push([
            source ? sourceName(source) : 'Earlier loot',
            capital(displayName(key)),
            qty,
            e ? (e.typical ? e.rarity + ' (usually)' : e.rarity) : '',
            hasOdds ? +e.n.toFixed(2) : '',
            e && e.note ? e.note : '',
            kills || '',
            hasOdds && !e.golden && e.n >= 2 && kills > 0 ? +(kills / e.n).toFixed(2) : '',
            ld !== undefined && kills ? Math.max(0, kills - ld) : '',
          ]);
        };
        for (const [key, sources] of Object.entries(tracker.lootSources)) {
          for (const [source, qty] of Object.entries(sources)) add(source, key, qty);
        }
        for (const [key, total] of Object.entries(tracker.lootItems)) {
          let counted = 0;
          for (const q of Object.values(tracker.lootSources[key] || {})) if (q > 0) counted += q;
          if (total > counted) add('', key, total - counted);
        }
        rows.sort((a, b) => String(a[0]).localeCompare(String(b[0])) || String(a[1]).localeCompare(String(b[1])));
        return {
          text: '\ufeff' + [head, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n',
          rows: rows.length,
        };
      }

      $('export-csv').addEventListener('click', () => {
        const csv = buildLootCsv();
        if (!csv.rows) {
          setDataMessage('There is no loot to export yet.');
          return;
        }
        downloadFile(
          'idlevale-loot-' + new Date().toISOString().slice(0, 10) + '.csv',
          csv.text,
          'text/csv;charset=utf-8',
        );
        setDataMessage('Loot saved as a spreadsheet: ' + formatNumber(csv.rows) + ' rows.');
      });

      // ------------------------------------------------------------
      // Rarity overrides
      // ------------------------------------------------------------
      function addOverride(name, rarity, n) {
        const key = canonKey(name);
        n = Number(n);
        if (!key || !['Common', 'Uncommon', 'Rare', 'Very rare'].includes(rarity) || !(n >= 1)) return false;
        tracker.rarityOverrides[key] = { rarity, n, name: String(name).trim() };
        lootRev++;
        saveTracker();
        return true;
      }

      $('note-edit').addEventListener('click', () => {
        writing = !writing;
        renderNow();
        if (writing) $('note-in').focus();
      });
      $('log-open').addEventListener('click', () => {
        logOpen = !logOpen;
        renderNow();
      });
      for (const k of ['log-range', 'log-low']) $(k).addEventListener('change', renderNow);
      $('log-clear').addEventListener('click', clearRaidLog);
      $('goal-set').addEventListener('click', () => {
        asking = !asking;
        renderNow();
        if (asking) $('goal-in').focus();
      });
      const startGoal = () => {
        const n = Math.round(Number($('goal-in').value));
        if (!noteFor || !(n >= 1)) return;
        tracker.killGoals[noteFor] = { from: lifeCount(noteFor), n };
        $('goal-in').value = '';
        refreshClearables();
        asking = false;
        saveTracker();
        renderNow();
      };
      $('goal-ok').addEventListener('click', startGoal);
      $('goal-in').addEventListener('keydown', e => {
        if (e.key === 'Enter') startGoal();
      });
      $('goal-x').addEventListener('click', () => {
        delete tracker.killGoals[noteFor];
        saveTracker();
        renderNow();
      });
      $('note-in').addEventListener('input', () => {
        const text = $('note-in').value.trim();
        if (!noteFor) return;
        if (text) tracker.notes[noteFor] = text;
        else delete tracker.notes[noteFor];
        saveTracker();
      });
      $('mute-add').addEventListener('click', () => {
        const name = $('mute-name').value.trim(),
          key = aliasKey('', canonKey(name));
        if (!key) return;
        if (displayName(key) === key) tracker.lootNames[key] = name;
        $('mute-name').value = '';
        refreshClearables();
        mute(key, true);
      });
      $('ov-add').addEventListener('click', () => {
        if (!addOverride($('ov-name').value, $('ov-tier').value, $('ov-n').value)) {
          setDataMessage('Enter an item name and "1 in" odds of 1 or more.');
          return;
        }
        $('ov-name').value = '';
        $('ov-n').value = '';
        refreshClearables();
        setDataMessage('');
        renderData();
        renderLoot();
      });

      // ------------------------------------------------------------
      // Reset buttons
      // ------------------------------------------------------------

      let allUndo = null; // { text, until, undo() }

      function renderAllUndo() {
        if (!shadow || !$('reset-bar')) return;
        if (allUndo && Date.now() > allUndo.until) allUndo = null;
        $('reset-bar').classList.toggle('hidden', !allUndo);
        if (allUndo) $('reset-bar-text').textContent = allUndo.text;
      }

      function afterResetAll() {
        lootRev++;
        saveTracker();
        if (previous) render(previous);
        renderNow();
        renderLoot();
        renderAllUndo();
      }

      // Every monster's session kill count (and the chest and clue counts) back to 0.
      function resetAllKillCount() {
        checkKills(); // What the newest save holds counts first
        const snap = {
          sessionKills: tracker.sessionKills,
          monsterKills: Object.assign({}, tracker.monsterKills),
          raidSession: Object.assign({}, tracker.raidSession),
          cardBase: Object.assign({}, tracker.cardBase),
          sessionChests: tracker.sessionChests,
          sessionClues: tracker.sessionClues,
          sessionStarted: tracker.sessionStarted,
          chestStarted: tracker.chestStarted,
          clueStarted: tracker.clueStarted,
          lastChestTime: tracker.lastChestTime,
          lastClueTime: tracker.lastClueTime,
          history: tracker.history.slice(),
          supplies: tracker.supplies,
          suppliesGot: tracker.suppliesGot,
          suppliesOpen: tracker.suppliesOpen,
        };
        const clocksBack = restartClocks([
          ...new Set([...Object.keys(tracker.supplies), ...Object.keys(tracker.suppliesClock)]),
        ]);
        tracker.supplies = {};
        tracker.suppliesGot = {};
        tracker.suppliesOpen = {};

        recordSessionHistory();

        tracker.sessionKills = 0;
        tracker.monsterKills = {};
        tracker.raidSession = {};
        tracker.cardBase = {};
        nowUndo = null;
        tracker.sessionChests = 0;
        tracker.sessionClues = 0;
        tracker.sessionStarted = Date.now();
        tracker.chestStarted = Date.now();
        tracker.clueStarted = Date.now();
        tracker.lastChestTime = 0;
        tracker.lastClueTime = 0;

        allUndo = {
          text: 'Kill counts reset.',
          until: Date.now() + 8000,
          undo() {
            tracker.sessionKills += snap.sessionKills;
            for (const [m, c] of Object.entries(snap.monsterKills)) {
              tracker.monsterKills[m] = (tracker.monsterKills[m] || 0) + c;
            }
            for (const [m, c] of Object.entries(snap.raidSession)) {
              tracker.raidSession[m] = (tracker.raidSession[m] || 0) + c;
            }
            tracker.cardBase = snap.cardBase;
            tracker.sessionChests += snap.sessionChests;
            tracker.sessionClues += snap.sessionClues;
            tracker.sessionStarted = snap.sessionStarted;
            tracker.chestStarted = snap.chestStarted;
            tracker.clueStarted = snap.clueStarted;
            tracker.lastChestTime = Math.max(tracker.lastChestTime, snap.lastChestTime);
            tracker.lastClueTime = Math.max(tracker.lastClueTime, snap.lastClueTime);
            tracker.history = snap.history;
            clocksBack();
            for (const k in snap.supplies) tracker.supplies[k] = addUp(snap.supplies[k], tracker.supplies[k]);
            for (const k in snap.suppliesGot)
              tracker.suppliesGot[k] = addUp(snap.suppliesGot[k], tracker.suppliesGot[k]);
            tracker.suppliesOpen = addUp(snap.suppliesOpen, tracker.suppliesOpen);
          },
        };
        afterResetAll();
      }

      // Every kills/hour clock (monsters, chests, clues) restarts from now.
      function resetAllKillsPerHour() {
        const before = JSON.parse(JSON.stringify(tracker.activity));
        for (const [key, a] of Object.entries(tracker.activity)) {
          tracker.activity[key] =
            isRaidKey(key) || key === STORM_KEY
              ? Object.assign(caveFresh(a.last), { start: a.start || 0 })
              : key === CAVE_KEY
                ? caveFresh(a.last)
                : { ms: 0, runs: 1, kills: 1, last: a.last, prev: 0 };
        }
        allUndo = {
          text: 'Kills/hour restarted.',
          until: Date.now() + 8000,
          undo() {
            tracker.activity = before;
          },
        };
        afterResetAll();
      }

      $('reset-all-kills').addEventListener('click', resetAllKillCount);
      $('reset-all-rates').addEventListener('click', resetAllKillsPerHour);
      $('reset-bar-undo').addEventListener('click', () => {
        if (!allUndo) return;
        allUndo.undo();
        allUndo = null;
        afterResetAll();
      });

      // ------------------------------------------------------------
      // Search and sort
      // ------------------------------------------------------------

      function makeClearable(input) {
        if (!input || input.parentNode.classList.contains('clr-wrap')) return;
        const wrap = document.createElement('span');
        wrap.className = 'clr-wrap' + (input.classList.contains('field') ? ' is-field' : '');
        input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clr-x hidden';
        btn.textContent = '✕';
        btn.title = 'Clear';
        btn.setAttribute('aria-label', 'Clear');
        wrap.appendChild(btn);
        const sync = () => btn.classList.toggle('hidden', !input.value);
        input._syncClear = sync;
        input.addEventListener('input', sync);
        input.addEventListener('change', sync);
        btn.addEventListener('click', () => {
          input.value = '';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          sync();
          input.focus();
        });
        sync();
      }

      function refreshClearables() {
        shadow.querySelectorAll('input').forEach(i => {
          if (i._syncClear) i._syncClear();
        });
      }

      shadow
        .querySelectorAll('input[type=text], input[type=number], input[type=search], input:not([type])')
        .forEach(makeClearable);
      makeClearable($('note-in'));

      $('search').value = tracker.monsterSearch;
      $('sort').value = tracker.monsterSort;
      $('loot-search').value = tracker.lootSearch;
      $('loot-sort').value = tracker.lootSort;
      refreshClearables();

      $('search').addEventListener('input', () => {
        tracker.monsterSearch = $('search').value.slice(0, 80);
        saveTracker();
        renderMonsters(previous);
      });
      $('sort').addEventListener('change', () => {
        tracker.monsterSort = $('sort').value;
        saveTracker();
        renderMonsters(previous);
      });

      $('loot-search').addEventListener('input', () => {
        tracker.lootSearch = $('loot-search').value.slice(0, 80);
        saveTracker();
        renderLoot();
      });
      $('loot-sort').addEventListener('change', () => {
        tracker.lootSort = $('loot-sort').value;
        saveTracker();
        renderLoot();
      });

      // ------------------------------------------------------------
      // Chest visibility
      // ------------------------------------------------------------

      function updateChestVisibility() {
        const showChests = tracker.lastChestTime > 0 && Date.now() - tracker.lastChestTime < CHEST_DISPLAY_TIME;

        shadow.querySelectorAll('.chest').forEach(card => {
          card.classList.toggle('hidden', !showChests);
        });
      }

      function updateClueVisibility() {
        const showClues = tracker.lastClueTime > 0 && Date.now() - tracker.lastClueTime < CLUE_DISPLAY_TIME;

        shadow.querySelectorAll('.clue').forEach(card => {
          card.classList.toggle('hidden', !showClues);
        });
      }

      // ------------------------------------------------------------
      // Dashboard rendering
      // ------------------------------------------------------------

      function render(data) {
        if (!data || !shadow) return;

        renderNow();

        $('chests').textContent = formatNumber(tracker.sessionChests);
        $('cph').textContent = formatRate(getCPH());
        $('clues').textContent = formatNumber(tracker.sessionClues);
        $('cluesph').textContent = formatRate(getCluesPerHour());

        updateChestVisibility();
        updateClueVisibility();

        if (tracker.activeView === 'monsters') {
          renderMonsters(data);
        }

        if (tracker.activeView === 'loot') {
          renderLoot();
        }
      }

      // ------------------------------------------------------------
      // Monster statistics
      // ------------------------------------------------------------

      function renderMonsters(data) {
        if (!data || !shadow) return;

        const search = $('search').value.toLowerCase();
        const sort = $('sort').value;

        let entries = Object.entries(data.monsters).filter(
          ([name, count]) =>
            count > 0 && (name.toLowerCase().includes(search) || sourceName(name).toLowerCase().includes(search)),
        );

        entries.sort((a, b) => {
          if (sort === 'name') {
            return a[0].localeCompare(b[0]);
          }

          if (sort === 'session') {
            return (tracker.monsterKills[b[0]] || 0) - (tracker.monsterKills[a[0]] || 0);
          }

          return b[1] - a[1];
        });

        $('list').innerHTML = '';

        for (const [name, count] of entries) {
          const row = document.createElement('div');
          row.className = 'monster';

          const label = document.createElement('span');
          label.textContent = sourceName(name);

          const lifetime = document.createElement('span');
          lifetime.textContent = formatNumber(count + aheadOf(name));

          const session = document.createElement('span');
          session.textContent = formatNumber((tracker.monsterKills[name] || 0) + aheadOf(name));

          row.append(label, lifetime, session);
          $('list').appendChild(row);
        }

        if (!entries.length) {
          const empty = document.createElement('div');
          empty.className = 'muted';
          empty.style.padding = '15px';
          empty.textContent = 'No monsters found.';
          $('list').appendChild(empty);
        }
      }

      // ------------------------------------------------------------
      // Item icons
      // ------------------------------------------------------------

      const ICON_BASE = location.origin + '/icons/';
      const ICON_RETRY_MS = 7 * 24 * 3600 * 1000;
      const ICON_PARALLEL = 3;

      const iconUrls = new Map();
      const iconPending = new Map();
      const iconByKey = new Map(); // Item key -> url | null
      const iconKeyPending = new Map();
      let iconDb = null;
      let iconActive = 0;
      const iconWaiters = [];

      function openIconDb() {
        if (!iconDb) {
          iconDb = new Promise(resolve => {
            try {
              const req = indexedDB.open('idlevale-kill-tracker-icons', 1);
              req.onupgradeneeded = () => req.result.createObjectStore('icons', { keyPath: 'id' });
              req.onsuccess = () => resolve(req.result);
              req.onerror = req.onblocked = () => resolve(null);
            } catch (e) {
              resolve(null);
            }
          });
        }
        return iconDb;
      }

      async function idbGet(id) {
        const db = await openIconDb();
        if (!db) return null;
        return new Promise(resolve => {
          try {
            const r = db.transaction('icons').objectStore('icons').get(id);
            r.onsuccess = () => resolve(r.result || null);
            r.onerror = () => resolve(null);
          } catch (e) {
            resolve(null);
          }
        });
      }

      async function idbPut(record) {
        const db = await openIconDb();
        if (!db) return;
        try {
          db.transaction('icons', 'readwrite').objectStore('icons').put(record);
        } catch (e) {}
      }

      const petPics = new Map(),
        petSeen = new Map();
      const PET_ROW = '#pet:';
      let petRev = 0;
      const petKey = id => aliasKey('', canonKey(idToName(id)));
      // A golden pet has a picture of its own, kept as "gold:" and the pet's id.
      const picKey = id => (id.startsWith('gold:') ? goldKey(petKey(id.slice(5))) : petKey(id));

      function petPic(source, key) {
        if (GOLD_PETS.has(key)) return petPics.get(key) || GOLD_PAW;
        return source === 'pets' || PETS.has(key) ? petPics.get(key) || PAW : '';
      }

      function isPicture(img) {
        const c = document.createElement('canvas');
        c.width = c.height = 32;
        const x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(img, 0, 0, 32, 32);
        const d = x.getImageData(0, 0, 32, 32).data;
        let seen = 0,
          good = 0;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 128) continue;
          seen++;
          if (Math.max(d[i], d[i + 1], d[i + 2]) > 90) good++;
        }
        return seen > 0 && good > seen / 20;
      }

      function readPetPics() {
        const grid = document.querySelector('.petv');
        if (!grid) return;
        for (const slot of grid.querySelectorAll('[data-act="petsel"][data-v]')) {
          const img = slot.querySelector('img.ii'),
            gold = /^golden /i.test((img && img.alt) || ''),
            id = (gold ? 'gold:' : '') + slot.dataset.v;
          if (
            !img ||
            !img.complete ||
            !img.naturalWidth ||
            !/^data:image\/png/.test(img.src) ||
            petSeen.get(id) === img.src
          )
            continue;
          const url = img.src;
          try {
            if (url.length > 60000 || !(slot.querySelector('.bq') || isPicture(img))) continue;
          } catch (e) {
            continue;
          }
          petSeen.set(id, url);
          petPics.set(picKey(id), url);
          petRev++;
          idbPut({ id: PET_ROW + id, url, at: Date.now() });
          // Before 1.9.0 it was kept as the picture of the normal pet.
          const pet = slot.dataset.v;
          if (gold && petSeen.get(pet) === url) {
            petSeen.delete(pet);
            petPics.delete(petKey(pet));
            idbPut({ id: PET_ROW + pet, at: Date.now() });
          }
        }
      }

      openIconDb()
        .then(db => {
          if (!db) return;
          const req = db
            .transaction('icons')
            .objectStore('icons')
            .getAll(IDBKeyRange.bound(PET_ROW, PET_ROW + '\uffff'));
          req.onsuccess = () => {
            for (const r of req.result) {
              const id = r.id.slice(PET_ROW.length);
              if (petSeen.has(id) || typeof r.url !== 'string') continue;
              petSeen.set(id, r.url);
              petPics.set(picKey(id), r.url);
              petRev++;
            }
          };
        })
        .catch(() => {});

      function iconSlot() {
        return new Promise(resolve => {
          if (iconActive < ICON_PARALLEL) {
            iconActive++;
            resolve();
          } else iconWaiters.push(resolve);
        });
      }

      function iconRelease() {
        const next = iconWaiters.shift();
        if (next) next();
        else iconActive--;
      }

      function loadIcon(id) {
        if (iconUrls.has(id)) return Promise.resolve(iconUrls.get(id));
        if (iconPending.has(id)) return iconPending.get(id);

        const remember = url => {
          iconUrls.set(id, url);
          return url;
        };

        const p = (async () => {
          const rec = await idbGet(id);
          if (rec && rec.blob) return remember(URL.createObjectURL(rec.blob));
          if (rec && !rec.blob && Date.now() - rec.at < ICON_RETRY_MS) return remember(null);

          await iconSlot();
          try {
            const res = await fetch(ICON_BASE + encodeURIComponent(id) + '.png', {
              credentials: 'same-origin',
              cache: 'force-cache',
            });
            const type = res.headers.get('content-type') || '';
            if (res.ok && /^image\//i.test(type)) {
              const blob = await res.blob();
              idbPut({ id, blob, at: Date.now() });
              return remember(URL.createObjectURL(blob));
            }
            idbPut({ id, blob: null, at: Date.now() });
            return remember(null);
          } catch (e) {
            return remember(ICON_BASE + encodeURIComponent(id) + '.png');
          } finally {
            iconRelease();
          }
        })().finally(() => iconPending.delete(id));

        iconPending.set(id, p);
        return p;
      }

      // Possible file names for an item.
      const ALIAS_IDS = new Map();
      for (const map of Object.values(ID_ALIASES)) {
        for (const [id, wikiName] of Object.entries(map)) {
          ALIAS_IDS.set(canonKey(id), id);
          if (!ALIAS_IDS.has(canonKey(wikiName))) ALIAS_IDS.set(canonKey(wikiName), id);
        }
      }

      function iconCandidates(key) {
        const slug = name =>
          String(name || '')
            .toLowerCase()
            .replace(/[’']/g, '')
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '');

        const list = [];
        if (tracker.lootIds[key]) list.push(tracker.lootIds[key]);
        if (ALIAS_IDS.has(key)) list.push(ALIAS_IDS.get(key));
        list.push(slug(tracker.lootNames[key]));
        list.push(slug(displayName(key)));

        for (const id of [...list]) {
          if (id) list.push(id.replace(/(^|_)medium(_|$)/, '$1med$2'));
        }
        return [...new Set(list.filter(Boolean))];
      }

      function resolveIcon(key) {
        if (iconByKey.has(key)) return Promise.resolve(iconByKey.get(key));
        if (iconKeyPending.has(key)) return iconKeyPending.get(key);

        const p = (async () => {
          let url = null;
          for (const id of iconCandidates(key)) {
            url = await loadIcon(id);
            if (url) break;
          }
          iconByKey.set(key, url);
          return url;
        })().finally(() => iconKeyPending.delete(key));

        iconKeyPending.set(key, p);
        return p;
      }

      // ------------------------------------------------------------
      // Loot boxes
      // ------------------------------------------------------------

      let lootRev = 0;
      let lootSig = '';
      let lastTileQty = new Map();

      // The save files a crate or cache under the skill that was trained.
      const CRATES = '#crates',
        OUTFIT_BOX = '#outfits';
      const SKILL_LOOT = new Set(
        'agility cooking crafting farming fishing fletching herblore magic mining prayer runecraft smithing thieving woodcutting'.split(
          ' ',
        ),
      );
      const SKILL_BOXES = new Set(['farming', 'mining']);
      const boxOf = (source, key) =>
        /^outfit:/i.test(source)
          ? OUTFIT_BOX
          : (SKILL_LOOT.has(source) || /^npc:/i.test(source)) && /(crate|cache)s?$/.test(key)
            ? CRATES
            : source;
      const boxHidden = box => SKILL_LOOT.has(box) && !SKILL_BOXES.has(box);
      // [source, quantity] of all that is in this box of one item.
      const inBox = (box, key) =>
        Object.entries(tracker.lootSources[key] || {}).filter(([source, qty]) => qty > 0 && boxOf(source, key) === box);

      function sourceName(source) {
        if (source === CRATES) return 'Crates & caches';
        if (source === OUTFIT_BOX) return 'Outfits';
        if (/^npc:/i.test(source)) {
          const id = source.slice(4);
          return capital(idToName(id)) + (MONSTER_NAMES[id] || tableFor(id) ? ' (pickpocket)' : '');
        }
        if (source === '#chest') return 'Chests';
        if (source === '#casket') return 'Older clue caskets';
        if (source.startsWith('#casket:')) {
          const tier = source.slice(8);
          return tier.charAt(0).toUpperCase() + tier.slice(1) + ' clue caskets';
        }
        if (!source) return 'Earlier loot';
        // The save keeps outfit tokens under "outfit:lumberjack".
        const outfit = source.match(/^outfit:(.+)/i);
        if (outfit)
          return (
            idToName(outfit[1])
              .replace(/ ?outfit$/i, '')
              .replace(/(^|\s)\S/g, c => c.toUpperCase()) + ' Outfit'
          );
        const nm = MONSTER_NAMES[source] || tableFor(source)?.name || idToName(source);
        return nm.charAt(0).toUpperCase() + nm.slice(1);
      }

      function sourceKills(source) {
        return source ? tracker.lootKills[source] || 0 : 0;
      }

      // The odds this item has in this source's own table.
      function entryFor(source, key) {
        if (BARROWS_GOLD_KEYS.has(key)) return { rarity: 'Gold', n: key === 'brothersgloves' ? 100 : 129 };
        return sourceEntry(source, key) || typicalEntry(aliasKey(source, key));
      }

      function glowClassFor(entry) {
        if (!entry || tracker.lootGlow === 'Off') return '';
        if (entry.rarity === 'Gold') return 'g-g';
        const limit = { Uncommon: 2, Rare: 1, 'Very rare': 0 }[tracker.lootGlow];
        if ((RARITY_RANK[entry.rarity] ?? 99) > limit) return '';
        const cls = { 'Very rare': 'g-v', Rare: 'g-r', Uncommon: 'g-u' }[entry.rarity] || '';
        return cls && entry.n >= 1000 ? 'g-x ' + cls : cls;
      }

      // Stack colors: yellow below 100K, white below 10M, green above.
      function fmtQty(n) {
        if (n >= 1e7) return { text: Math.floor(n / 1e6) + 'M', cls: 'q3' };
        if (n >= 1e5) return { text: Math.floor(n / 1e3) + 'K', cls: 'q2' };
        return { text: String(n), cls: 'q1' };
      }

      function tileTitle(key, qty, entry, source) {
        let odds = '';
        if (entry) {
          odds = entry.note
            ? ' · ' + entry.note
            : entry.typical
              ? ' · usually ' + entry.rarity
              : entry.rarity === 'Always'
                ? ' · always'
                : entry.rarity === 'Gold'
                  ? ' · 1/' + fmtOdds(entry.n) + ' Barrows (Gold)'
                  : ' · 1/' + fmtOdds(entry.n) + ' ' + entry.rarity;
        }
        let luck = '';
        const kills = sourceKills(source);
        if (entry && !entry.typical && !entry.golden && entry.rarity !== 'Always' && entry.n >= 2 && kills > 0) {
          const expected = kills / entry.n;
          luck =
            '\nExpected ~' +
            +expected.toFixed(expected < 10 ? 2 : 1) +
            ' in ' +
            formatNumber(kills) +
            ' ' +
            unitOf(source, kills) +
            ' · ' +
            fmtChance(chanceByNow(entry.n, kills)) +
            ' chance of at least one by now';
        }
        let streak = '';
        const ld = tracker.lastDrop[source] && tracker.lastDrop[source][key];
        if (ld !== undefined && entry && !entry.typical)
          streak = '\nLast dropped ' + killsText(source, Math.max(0, kills - ld));
        const name = displayName(key),
          nth = (tracker.firstKill[source] || {})[key];
        if (nth) streak += '\n' + capital(nthText(source, nth));
        if (source === CRATES || source === OUTFIT_BOX) {
          return (
            capital(name) +
            '\n' +
            inBox(source, key)
              .sort((a, b) => b[1] - a[1])
              .map(([from, n]) => formatNumber(n) + ' from ' + sourceName(from))
              .join('\n')
          );
        }
        return (
          name.charAt(0).toUpperCase() +
          name.slice(1) +
          '\n' +
          formatNumber(qty) +
          ' from ' +
          sourceName(source) +
          odds +
          luck +
          streak
        );
      }

      function initials(name) {
        const words = String(name).trim().split(/\s+/);
        return ((words[0] || '').charAt(0) + (words[1] || words[0] || '').charAt(words[1] ? 0 : 1)).toUpperCase();
      }

      function makeTile(key, qty, entry, source) {
        const tile = document.createElement('div');
        tile.className = 'tile ' + glowClassFor(entry);
        tile.title = tileTitle(key, qty, entry, source);

        const prev = lastTileQty.get(source + '|' + key);
        if (prev !== undefined && qty > prev) tile.classList.add('fresh');

        const fallback = document.createElement('span');
        fallback.className = 'tf';
        fallback.textContent = initials(displayName(key));

        const img = new Image();
        img.className = 'ti';
        img.alt = '';
        img.draggable = false;
        img.onload = () => tile.classList.add('has');
        img.onerror = () => tile.classList.remove('has');

        const q = fmtQty(qty);
        const count = document.createElement('span');
        count.className = 'tq ' + q.cls;
        count.textContent = q.text;

        tile.append(fallback, img, count);

        const pet = petPic(source, key);
        if (tracker.lootIcons && pet) img.src = pet;
        else if (tracker.lootIcons) {
          if (iconByKey.has(key)) {
            if (iconByKey.get(key)) img.src = iconByKey.get(key);
          } else {
            resolveIcon(key).then(url => {
              if (url) img.src = url;
            });
          }
        }

        return tile;
      }

      // A box whose own name matches the search shows all of its loot.
      const boxNamed = (source, search) => !!search && sourceName(source).toLowerCase().includes(search);

      function renderLootBoxes() {
        const search = $('loot-search').value.trim().toLowerCase();
        const sort = $('loot-sort').value;

        const sig = [
          lootRev,
          petRev,
          search,
          sort,
          tracker.lootGlow,
          tracker.lootIcons,
          tracker.sessionKills,
          tracker.sessionChests,
          tracker.sessionClues,
        ].join('|');
        if (sig === lootSig) return;
        lootSig = sig;

        // Group everything received by where it dropped.
        const boxes = new Map();
        const add = (source, key, qty) => {
          if (!(qty > 0)) return;
          if (search && !displayName(key).toLowerCase().includes(search) && !boxNamed(source, search)) return;

          let box = boxes.get(source);
          if (!box) boxes.set(source, (box = { source, items: [], total: 0, rare: null }));

          const entry = entryFor(source, key);
          box.items.push({ key, qty, entry });
          box.total += qty;
          if (entry && (!box.rare || isRarer(entry, box.rare))) box.rare = entry;
        };

        for (const [key, sources] of Object.entries(tracker.lootSources)) {
          for (const box of [CRATES, OUTFIT_BOX])
            add(
              box,
              key,
              inBox(box, key).reduce((n, i) => n + i[1], 0),
            );
          for (const [source, qty] of Object.entries(sources))
            if (boxOf(source, key) === source && (search || !boxHidden(source))) add(source, key, qty);
        }
        for (const [key, total] of Object.entries(tracker.lootItems)) {
          let counted = 0;
          for (const q of Object.values(tracker.lootSources[key] || {})) if (q > 0) counted += q;
          if (total > counted) add('', key, total - counted);
        }

        const rarityOrder = (a, b) => {
          const ra = a.entry ? RARITY_RANK[a.entry.rarity] : 99;
          const rb = b.entry ? RARITY_RANK[b.entry.rarity] : 99;
          return ra - rb || (b.entry ? b.entry.n : 0) - (a.entry ? a.entry.n : 0);
        };

        const itemCompare = (a, b) => {
          if (sort === 'name') return displayName(a.key).localeCompare(displayName(b.key));
          if (sort === 'quantity') return b.qty - a.qty || rarityOrder(a, b);
          return rarityOrder(a, b) || b.qty - a.qty || displayName(a.key).localeCompare(displayName(b.key));
        };

        const list = [...boxes.values()];
        // Outfit loot from before it shared a box has its times by outfit.
        const outfitTime = Math.max(
          0,
          ...Object.entries(tracker.lootTimes)
            .filter(([s]) => /^outfit:/i.test(s))
            .map(([, t]) => t || 0),
        );
        const lastLoot = box => tracker.lootTimes[box] || (box === OUTFIT_BOX ? outfitTime : 0);
        list.sort((a, b) => {
          if (boxNamed(a.source, search) !== boxNamed(b.source, search)) return boxNamed(a.source, search) ? -1 : 1;
          if (!tracker.pinned[a.source] !== !tracker.pinned[b.source]) return tracker.pinned[a.source] ? -1 : 1;
          if (sort === 'name') return sourceName(a.source).localeCompare(sourceName(b.source));
          if (sort === 'quantity') return b.total - a.total;
          if (sort === 'rarity') {
            return rarityOrder({ entry: a.rare }, { entry: b.rare }) || b.total - a.total;
          }
          return lastLoot(b.source) - lastLoot(a.source);
        });

        const list$ = $('loot-list');
        const scroller = $('content');
        const scroll = scroller.scrollTop;
        const frag = document.createDocumentFragment();
        const quantities = new Map();

        for (const box of list) {
          box.items.sort(itemCompare);
          const collapsed = !search && !!tracker.lootCollapsed[box.source];

          const el = document.createElement('div');
          el.className = 'lb';
          el.dataset.s = box.source;

          const head = document.createElement('div');
          head.className = 'lbh';

          const caret = document.createElement('span');
          caret.className = 'lbc';
          caret.textContent = collapsed ? '▸' : '▾';

          const name = document.createElement('span');
          name.className = 'lbn';
          name.textContent = sourceName(box.source);

          const kills = sourceKills(box.source);
          const count = document.createElement('span');
          count.className = 'lbk';
          count.textContent = kills > 0 ? '× ' + formatNumber(kills) : '';

          const stats = document.createElement('span');
          stats.className = 'lbs';
          stats.textContent = box.items.length + (box.items.length === 1 ? ' item' : ' items');

          head.append(caret, name, count, stats);

          const color = box.rare && RARITY_COLORS[box.rare.rarity];
          if (color) {
            const pip = document.createElement('span');
            pip.className = 'lbp';
            pip.style.background = color;
            pip.title = 'Rarest drop here: ' + box.rare.rarity;
            head.appendChild(pip);
          }

          const pin = document.createElement('span'),
            pinned = !!tracker.pinned[box.source];
          pin.className = 'lbq' + (pinned ? ' on' : '');
          pin.innerHTML = PIN;
          pin.title = pinned ? 'Unpin' : 'Pin to the top';
          head.appendChild(pin);
          const share = document.createElement('span');
          share.className = 'lbq share';
          share.innerHTML = CAMERA;
          share.title = 'Copy as a picture';
          head.appendChild(share);

          const clear = document.createElement('span');
          clear.className = 'lbx';
          clear.textContent = '✕';
          clear.title = 'Clear this box';
          head.appendChild(clear);

          el.appendChild(head);

          if (!collapsed) {
            const meta = document.createElement('div');
            meta.className = 'lbm';
            meta.dataset.s = box.source;
            meta.textContent = boxStatText(box.source);
            if (boxCard(box.source)) {
              const row = document.createElement('div'),
                view = document.createElement('button');
              row.className = 'lbr';
              view.type = 'button';
              view.className = 'now-act view';
              view.textContent = 'View Overview card';
              view.title = 'Show the Overview card of ' + sourceName(box.source);
              row.append(meta, view);
              el.appendChild(row);
            } else el.appendChild(meta);

            const grid = document.createElement('div');
            grid.className = 'lbg';
            for (const item of box.items) {
              grid.appendChild(makeTile(item.key, item.qty, item.entry, box.source));
            }
            el.appendChild(grid);
          }

          for (const item of box.items) quantities.set(box.source + '|' + item.key, item.qty);
          frag.appendChild(el);
        }

        if (!list.length) {
          const empty = document.createElement('div');
          empty.className = 'muted';
          empty.style.padding = '15px';
          empty.textContent = search ? 'No matching loot found.' : 'No loot recorded yet.';
          frag.appendChild(empty);
        }

        list$.replaceChildren(frag);
        fitTitles();
        scroller.scrollTop = scroll;
        lastTileQty = quantities;
      }

      function fitTitles() {
        for (const head of shadow.querySelectorAll('.lbh')) {
          const name = head.querySelector('.lbn'),
            over = () => name.scrollWidth > name.clientWidth;
          head.classList.remove('tight', 'two');
          if (!name.clientWidth) continue;
          if (over()) head.classList.add('tight');
          if (over()) head.classList.add('two');
          const items = head.querySelector('.lbs').textContent;
          name.title = head.classList.contains('tight') ? name.textContent + (items ? ', ' + items : '') : '';
        }
      }

      new ResizeObserver(fitTitles).observe($('loot-list'));

      function boxStatText(source) {
        const parts = [];
        const rate = activeRate(source);
        if (rate > 0) parts.push(formatRate(rate) + ' kills/h');

        let rare = 0;
        for (const [key, sources] of Object.entries(tracker.lootSources)) {
          const qty = boxOf(source, key) === source ? sources[source] : 0;
          if (!(qty > 0)) continue;
          const e = entryFor(source, key);
          if (e && !e.typical && (e.rarity === 'Rare' || e.rarity === 'Very rare' || e.rarity === 'Gold')) rare += qty;
        }
        const kills = sourceKills(source);
        if (rare > 0) {
          const each = Math.round(kills / rare);
          parts.push(
            rare + ' rare+' + (kills > 0 ? ' · 1 per ' + formatNumber(each) + ' ' + unitOf(source, each) : ''),
          );
        }
        const lr = tracker.lastRare[source];
        if (lr) parts.push(formatNumber(Math.max(0, kills - lr.kills)) + ' since last rare');
        return parts.join('  ·  ');
      }

      function updateBoxStats() {
        if (tracker.panelHidden || tracker.activeView !== 'loot') return;
        for (const el of shadow.querySelectorAll('.lbm')) {
          const text = boxStatText(el.dataset.s);
          if (el.textContent !== text) el.textContent = text;
        }
      }

      // Removes everything one source dropped from the session totals.
      function clearSource(source) {
        for (const [key, sources] of Object.entries(tracker.lootSources)) {
          const found = inBox(source, key);
          if (!found.length) continue;

          for (const [from, qty] of found) {
            tracker.lootItems[key] = Math.max(0, (tracker.lootItems[key] || 0) - qty);
            tracker.totalLootQuantity = Math.max(0, tracker.totalLootQuantity - qty);
            delete sources[from];
          }

          if (!Object.keys(sources).length) delete tracker.lootSources[key];
          if (!tracker.lootItems[key]) delete tracker.lootItems[key];
        }

        if (!source) {
          for (const [key, total] of Object.entries(tracker.lootItems)) {
            let counted = 0;
            for (const q of Object.values(tracker.lootSources[key] || {})) if (q > 0) counted += q;
            if (total > counted) {
              tracker.totalLootQuantity = Math.max(0, tracker.totalLootQuantity - (total - counted));
              if (counted > 0) tracker.lootItems[key] = counted;
              else delete tracker.lootItems[key];
            }
          }
        }

        delete tracker.lootTimes[source];
        delete tracker.lootKills[source];
        delete tracker.lastDrop[source];
        delete tracker.lastRare[source];
        delete tracker.lootCollapsed[source];
        lootRev++;
        saveTracker();
        renderLoot();
      }

      // Clears loot and offers an undo.
      function withLootUndo(text, clear) {
        const FIELDS = [
          'lootItems',
          'lootNames',
          'lootSources',
          'lootTimes',
          'lootKills',
          'lastDrop',
          'lastRare',
          'lootCollapsed',
          'totalLootQuantity',
        ];
        const take = () => JSON.parse(JSON.stringify(Object.fromEntries(FIELDS.map(k => [k, tracker[k]]))));
        const before = take();
        clear();
        const after = take();
        allUndo = {
          text,
          until: Date.now() + 8000,
          undo() {
            const now = take(),
              either = (a, b) => new Set([...Object.keys(a), ...Object.keys(b)]);
            const plus = (b = {}, a = {}, n = {}) => {
              const out = {};
              for (const k of either(b, n)) {
                const sum = (b[k] || 0) + (n[k] || 0) - (a[k] || 0);
                if (sum > 0) out[k] = sum;
              }
              return out;
            };
            for (const f of ['lootItems', 'lootKills']) tracker[f] = plus(before[f], after[f], now[f]);
            tracker.lootSources = {};
            for (const k of either(before.lootSources, now.lootSources))
              tracker.lootSources[k] = plus(before.lootSources[k], after.lootSources[k], now.lootSources[k]);
            tracker.totalLootQuantity = before.totalLootQuantity + now.totalLootQuantity - after.totalLootQuantity;
            for (const f of ['lootNames', 'lootTimes', 'lootCollapsed'])
              tracker[f] = Object.assign({}, before[f], now[f]);
            tracker.lastDrop = before.lastDrop;
            tracker.lastRare = before.lastRare;
            for (const s of either(now.lastDrop, now.lastRare)) {
              const shift = (before.lootKills[s] || 0) - (after.lootKills[s] || 0),
                was = after.lastDrop[s] || {},
                rare = now.lastRare[s];
              for (const [k, n] of Object.entries(now.lastDrop[s] || {}))
                if (was[k] !== n) (tracker.lastDrop[s] = tracker.lastDrop[s] || {})[k] = n + shift;
              if (rare && JSON.stringify(rare) !== JSON.stringify(after.lastRare[s]))
                tracker.lastRare[s] = Object.assign({}, rare, { kills: rare.kills + shift });
            }
          },
        };
        renderAllUndo();
      }

      // Clears all recorded loot.
      function clearAllLoot() {
        tracker.lootItems = {};
        tracker.lootNames = {};
        tracker.lootSources = {};
        tracker.lootTimes = {};
        tracker.lootKills = {};
        tracker.lastDrop = {};
        tracker.lastRare = {};
        tracker.lootCollapsed = {};
        tracker.totalLootQuantity = 0;
        lootRev++;
        saveTracker();
        renderLoot();
      }

      // Summary line under the search field.
      function updateSearchSummary() {
        const el = $('loot-search-sum');
        const text = $('loot-search').value.trim().toLowerCase();
        if (!text) {
          el.classList.add('hidden');
          el.textContent = '';
          return;
        }

        const matches = Object.entries(tracker.lootItems).filter(
          ([key, qty]) => qty > 0 && displayName(key).toLowerCase().includes(text),
        );
        const named = new Set();
        if (tracker.lootGroup === 'monster') {
          for (const [key, sources] of Object.entries(tracker.lootSources)) {
            for (const [source, qty] of Object.entries(sources))
              if (qty > 0 && boxNamed(boxOf(source, key), text)) named.add(boxOf(source, key));
          }
        }
        let msg;
        if (!matches.length && named.size) {
          msg = '';
        } else if (!matches.length) {
          msg = 'No loot matches "' + $('loot-search').value.trim() + '".';
        } else if (matches.length === 1) {
          const [key, qty] = matches[0];
          const places = Object.entries(tracker.lootSources[key] || {})
            .filter(([, q]) => q > 0)
            .map(([src]) => src);
          let counted = 0;
          for (const q of Object.values(tracker.lootSources[key] || {})) if (q > 0) counted += q;
          if (qty > counted) places.push(''); // Earlier loot with no known source
          const onlyMonsters = places.every(src => src && src.charAt(0) !== '#');
          msg =
            capital(displayName(key)) +
            ': ' +
            formatNumber(qty) +
            ' in total' +
            (places.length
              ? ', from ' +
                places.length +
                (onlyMonsters
                  ? places.length === 1
                    ? ' monster'
                    : ' monsters'
                  : places.length === 1
                    ? ' source'
                    : ' sources')
              : '');
        } else {
          const total = matches.reduce((n, [, q]) => n + q, 0);
          msg = matches.length + ' items match · ' + formatNumber(total) + ' in total';
        }
        const names = named.size === 1 ? sourceName([...named][0]) : named.size ? named.size + ' boxes match' : '';
        el.textContent = [names, msg].filter(Boolean).join(' · ');
        el.classList.remove('hidden');
      }

      function renderLoot() {
        if (!shadow || tracker.activeView !== 'loot') return;

        updateSearchSummary();

        const boxes = tracker.lootGroup === 'monster';
        $('loot-list-header').classList.toggle('hidden', boxes);
        $('loot-list').classList.toggle('boxes', boxes);

        if (boxes) renderLootBoxes();
        else renderLootList();
      }

      // ------------------------------------------------------------
      // Loot view controls
      // ------------------------------------------------------------

      $('loot-group').value = tracker.lootGroup;
      $('loot-glow').value = tracker.lootGlow;
      $('loot-icons').textContent = 'Icons: ' + (tracker.lootIcons ? 'on' : 'off');

      $('loot-group').addEventListener('change', () => {
        tracker.lootGroup = $('loot-group').value === 'all' ? 'all' : 'monster';
        lootRev++;
        saveTracker();
        renderLoot();
      });

      $('loot-glow').addEventListener('change', () => {
        tracker.lootGlow = $('loot-glow').value;
        lootRev++;
        saveTracker();
        renderLoot();
      });

      $('loot-icons').addEventListener('click', () => {
        tracker.lootIcons = !tracker.lootIcons;
        $('loot-icons').textContent = 'Icons: ' + (tracker.lootIcons ? 'on' : 'off');
        lootRev++;
        saveTracker();
        renderLoot();
      });

      $('clear-loot').addEventListener('click', async () => {
        if (await askFirst('Clear all recorded loot?', 'Clear')) withLootUndo('All loot cleared.', clearAllLoot);
      });

      $('loot-fold').addEventListener('click', () => {
        const sources = new Set();
        for (const s of Object.values(tracker.lootSources)) for (const k of Object.keys(s)) sources.add(k);
        for (const s of sources) if (boxHidden(s) || /^outfit:/i.test(s)) sources.delete(s);
        sources.add(CRATES).add(OUTFIT_BOX);
        const anyOpen = [...sources].some(s => !tracker.lootCollapsed[s]);
        tracker.lootCollapsed = {};
        if (anyOpen) for (const s of sources) tracker.lootCollapsed[s] = true;
        lootRev++;
        saveTracker();
        renderLoot();
      });

      $('loot-list').addEventListener('click', event => {
        const view = event.target.closest('.view'),
          card = view && boxCard(view.closest('.lb').dataset.s);
        if (card) {
          viewCard(card);
          return;
        }
        const clear = event.target.closest('.lbx');
        const head = event.target.closest('.lbh');
        if (!head) return;

        const source = head.parentElement.dataset.s;

        if (event.target.closest('.share')) {
          shareBox(source, event.target.closest('.share'));
          return;
        }
        if (event.target.closest('.lbq')) {
          if (tracker.pinned[source]) delete tracker.pinned[source];
          else tracker.pinned[source] = true;
          lootRev++;
          saveTracker();
          renderLoot();
          return;
        }

        if (clear) {
          askFirst('Clear the loot of ' + sourceName(source) + '?', 'Clear').then(ok => {
            if (ok) withLootUndo(sourceName(source) + ' cleared.', () => clearSource(source));
          });
          return;
        }

        tracker.lootCollapsed[source] = !tracker.lootCollapsed[source];
        if (!tracker.lootCollapsed[source]) delete tracker.lootCollapsed[source];
        lootRev++;
        saveTracker();
        renderLoot();
      });

      // ------------------------------------------------------------
      // Combined loot statistics
      // ------------------------------------------------------------

      function renderLootList() {
        const search = $('loot-search').value.toLowerCase();
        const sort = $('loot-sort').value;

        let entries = Object.entries(tracker.lootItems).filter(
          ([key, quantity]) => quantity > 0 && displayName(key).toLowerCase().includes(search),
        );

        const infos = new Map();
        for (const [key] of entries) infos.set(key, lootRarityInfo(key));

        entries.sort((a, b) => {
          if (sort === 'name') {
            return displayName(a[0]).localeCompare(displayName(b[0]));
          }
          if (sort === 'rarity' || sort === 'recent') {
            // Rarest tier first, then the longest odds within a tier.
            const ia = infos.get(a[0]);
            const ib = infos.get(b[0]);
            return (
              (RARITY_RANK[ia.rarity] ?? 99) - (RARITY_RANK[ib.rarity] ?? 99) ||
              ib.n - ia.n ||
              displayName(a[0]).localeCompare(displayName(b[0]))
            );
          }
          return b[1] - a[1];
        });

        $('loot-list').innerHTML = '';

        for (const [name, quantity] of entries) {
          const row = document.createElement('div');
          row.className = 'loot-row';

          const label = document.createElement('span');
          const shown = displayName(name);
          label.textContent = shown ? shown.charAt(0).toLocaleUpperCase() + shown.slice(1) : shown;
          const info = infos.get(name);
          const rarityColor = RARITY_COLORS[info.rarity];
          if (rarityColor) label.style.color = rarityColor;
          row.title = lootTooltip(info);

          const amount = document.createElement('span');
          amount.textContent = formatNumber(quantity);

          row.append(label, amount);
          $('loot-list').appendChild(row);
        }

        if (!entries.length) {
          const empty = document.createElement('div');
          empty.className = 'muted';
          empty.style.padding = '15px';
          empty.textContent = search ? 'No matching loot found.' : 'No loot recorded yet.';

          $('loot-list').appendChild(empty);
        }
      }

      // ------------------------------------------------------------
      // Item parsing
      // ------------------------------------------------------------

      function parseQuantityLoot(message, markerRegex) {
        const marker = message.match(markerRegex);
        if (!marker) return null;

        const content = message
          .slice(marker.index + marker[0].length)
          .replace(/\.\s*Sent to your bank\.?$/, '')
          .trim();
        if (!content) return null;

        // Splits between items, but not at the commas inside quantities (80,079).
        const items = content.split(/,\s+(?=[\d,]+\s*×)/);
        const parsed = [];
        for (const item of items) {
          const match = item.match(/^([\d,]+)\s*×\s*(.+?)\s*$/);
          if (!match) continue;
          const quantity = Number(match[1].replace(/,/g, ''));
          const name = match[2].trim();
          if (Number.isFinite(quantity) && quantity > 0 && name) {
            parsed.push({ name, quantity });
          }
        }
        return parsed.length ? parsed : null;
      }

      function parseChestLoot(message) {
        return parseQuantityLoot(message, /You loot the chest:/i);
      }

      function parseClueLoot(message) {
        return parseQuantityLoot(message, /Casket opened\s*\([^)]*\):\s*/i);
      }

      function parseMonsterDrop(message) {
        const marker = message.match(/\bdropped:\s*/i);

        if (!marker) return null;

        const content = message
          .slice(marker.index + marker[0].length)
          .replace(/\.\s*$/, '')
          .trim();

        if (!content) return null;

        const items = content.split(/,\s+/);
        const parsed = [];

        for (const item of items) {
          const trimmed = item.trim();
          if (!trimmed) continue;

          const match = trimmed.match(/^([\d,]+)(?:\s*×\s*|\s+)(.+)$/);

          if (match) {
            const quantity = Number(match[1].replace(/,/g, ''));
            const name = match[2].trim();

            if (Number.isFinite(quantity) && quantity > 0 && name) {
              parsed.push({ name, quantity });
              continue;
            }
          }

          parsed.push({
            name: trimmed,
            quantity: 1,
          });
        }

        return parsed.length ? parsed : null;
      }

      // ------------------------------------------------------------
      // Record loot
      // ------------------------------------------------------------

      // Adds one item to the session totals.
      function nthKill(source, key) {
        const e = entryFor(source, key),
          s = newest;
        if (awayNow || !s || !e || e.typical || e.rarity === 'Always' || e.rarity === 'Common') return 0;
        if (RAIDS[source])
          return Math.max(s.raids && s.raids[source] ? s.raids[source].done : 0, tracker.raidClears[source] || 0);
        if (source === STORM) return s.storm ? s.storm.done : 0;
        return Number(s.monsters[source === 'fight_caves' ? CAVE_BOSS : source]) || 0;
      }

      const nthText = (source, n) =>
        'your first, on ' +
        (RAIDS[source] ? 'clear ' : source === STORM ? 'subdue ' : source === 'fight_caves' ? 'completion ' : 'kill ') +
        formatNumber(n);
      let newest = null;
      function plainObject(o) {
        return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
      }

      function addLoot(name, quantity, source, id, isFirst) {
        const key = aliasKey('', canonKey(name));
        if (!key || !(quantity > 0)) return;

        if (!tracker.lootNames[key]) tracker.lootNames[key] = name;
        if (id && !tracker.lootIds[key]) tracker.lootIds[key] = id;
        tracker.lootTimes[boxOf(source, key)] = Date.now();
        lootRev++;

        tracker.lootItems[key] = (tracker.lootItems[key] || 0) + quantity;

        const sources = tracker.lootSources[key] || (tracker.lootSources[key] = {});
        sources[source] = (sources[source] || 0) + quantity;

        tracker.totalLootQuantity += quantity;
        noteDrop(source, key);
        const nth = isFirst ? nthKill(source, key) : 0;
        if (nth) (tracker.firstKill[source] || (tracker.firstKill[source] = {}))[key] = nth;
        maybeAlert(source, key, quantity, nth);
      }

      // Remembers the kill count at a drop, for dry streaks.
      function noteDrop(source, key) {
        if (!source || source.charAt(0) === '#' || source === 'pets') return;
        const e = entryFor(source, key);
        if (!e || e.typical || e.rarity === 'Always' || e.rarity === 'Common') return;
        const kills = sourceKills(source),
          last = tracker.lastDrop[source] || (tracker.lastDrop[source] = {});
        last[key] = kills;
        if (GOLD_PETS.has(key)) last[GOLD_PETS.get(key)] = kills;
        if (e.rarity === 'Rare' || e.rarity === 'Very rare' || e.rarity === 'Gold') {
          tracker.lastRare[source] = { key, kills, t: Date.now() };
        }
      }

      // Chance of at least one drop at 1/n odds in this many kills.
      function chanceByNow(n, kills) {
        if (!(n >= 2) || !(kills > 0)) return 0;
        return 1 - Math.pow(1 - 1 / n, kills);
      }

      function fmtChance(p) {
        const pct = p * 100;
        if (pct < 1) return '<1%';
        if (pct > 99.5) return '>99%';
        return Math.round(pct) + '%';
      }

      function missingRares(source) {
        const table = tableFor(source);
        if (!table) return null;
        const life = previous && previous.monsters ? Number(previous.monsters[source]) : NaN;
        const kills = life > 0 ? life : sourceKills(source);
        if (!(kills > 0)) return null;

        const have = new Set();
        const mark = k => {
          have.add(k);
          have.add(aliasKey(source, k));
          have.add(canonKey(displayName(k)));
        };
        const saveLoot =
          previous && previous.loot && previous.loot[source]
            ? Object.assign({}, previous.loot.pets, previous.loot[source])
            : null;
        if (saveLoot) {
          for (const [id, qty] of Object.entries(saveLoot)) {
            if (Number(qty) > 0) mark(aliasKey('', canonKey(idToName(id))));
          }
        } else {
          for (const [key, srcs] of Object.entries(tracker.lootSources)) {
            if (srcs[source] > 0) mark(key);
          }
        }

        const list = [];
        for (const [key, e] of table.drops) {
          if (!e || e.typical || !(e.rarity === 'Rare' || e.rarity === 'Very rare') || !(e.n >= 2)) continue;
          const name = WIKI_NAMES.get(key) || idToName(key);
          if (have.has(key) || have.has(canonKey(name))) continue;
          list.push({ name, n: e.n, rarity: e.rarity, p: chanceByNow(e.n, kills) });
        }
        if (!list.length) return null;
        list.sort((x, y) => y.n - x.n);
        return { kills, list };
      }

      function killsText(source, n) {
        return n === 0 ? 'on the latest ' + unitOf(source, 1) : formatNumber(n) + ' ' + unitOf(source, n) + ' ago';
      }

      // ------------------------------------------------------------
      // Rare drop alert
      // ------------------------------------------------------------

      let alertsLive = false; // Switched on a few seconds after load
      let flashUntil = 0;
      let flashColor = '#f7c948';
      let audioCtx = null;

      const flashStyle = document.createElement('style');
      flashStyle.textContent =
        '@keyframes ivt-pulse{0%,100%{box-shadow:0 0 0 0 transparent}' +
        '50%{box-shadow:0 0 0 3px var(--ivt-flash),0 0 18px 4px var(--ivt-flash)}}' +
        '.ivt-flash{animation:ivt-pulse 1s ease-in-out infinite!important}';
      document.head.appendChild(flashStyle);

      onDocument(
        'pointerdown',
        () => {
          try {
            audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();
          } catch (e) {}
        },
        { capture: true, passive: true },
      );

      function playChime(rank) {
        try {
          audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const notes = rank <= 0 ? [660, 880, 1320] : [660, 990];
          notes.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            const t = audioCtx.currentTime + i * 0.13;
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
            osc.connect(gain).connect(audioCtx.destination);
            osc.start(t);
            osc.stop(t + 0.26);
          });
        } catch (e) {}
      }

      function applyFlash() {
        const on = Date.now() < flashUntil && tracker.panelHidden;
        win.flash('rare', on ? flashColor : null);
      }

      function maybeAlert(source, key, quantity, nth) {
        if (!alertsLive && !awayNow) return;
        const entry = entryFor(source, key);
        if (!entry) return;
        const rank = RARITY_RANK[entry.rarity];
        if (rank !== undefined && rank <= 1) {
          const day = today(tracker.days);
          day.r = (day.r || 0) + 1;
          tracker.rareLog.push({
            t: Date.now(),
            source,
            key,
            qty: quantity,
            rarity: entry.rarity,
            n: entry.n,
            ...(nth ? { nth } : {}),
          });
          while (tracker.rareLog.length > 100)
            tracker.rareLog.splice(
              Math.max(
                0,
                tracker.rareLog.findIndex(r => tracker.unlisted[r.key]),
              ),
              1,
            );
        }
        if (awayNow) return; // Listed, but nothing rings or flashes

        const limit = { Uncommon: 2, Rare: 1, 'Very rare': 0 }[tracker.alertTier];
        if (limit === undefined || rank === undefined || rank > limit) return;

        if (tracker.muted[key]) return;
        if (tracker.alertSound) playChime(rank);
        alarm(
          'rare',
          capital(displayName(key)) + ' from ' + sourceName(source) + (nth ? ', ' + nthText(source, nth) : ''),
        );
        flashColor = RARITY_COLORS[entry.rarity] || '#f7c948';
        flashUntil = Date.now() + 60000;
        applyFlash();
        lootRev++;
      }

      // Counts how much the save's per-monster `loot` table grew since the last poll.
      function applySaveLoot(prevLoot, curLoot, golden) {
        let gained = false;
        const grew = new Set();
        const gold = (id, source) => {
          golden.delete(id);
          goldFrom.add(source);
          const pet = aliasKey('', canonKey(idToName(id)));
          if (!tracker.lootNames[pet]) tracker.lootNames[pet] = idToName(id); // "giant squirrel", with its space
          addLoot(goldName(pet), 1, source, '', true);
        };
        // One golden pet among these is that, the rest are normal ones.
        const take = (id, n, source, isFirst) => {
          if (golden.has(id)) {
            gold(id, source);
            n--;
          }
          addLoot(idToName(id), n, source, id, isFirst);
        };

        for (const [source, table] of Object.entries(curLoot)) {
          if (SAVE_LOOT_EXCLUDE.test(source)) continue;
          if (!table || typeof table !== 'object') continue;

          const old = prevLoot[source] || {};

          for (const [id, count] of Object.entries(table)) {
            const difference = (Number(count) || 0) - (Number(old[id]) || 0);

            if (difference > 0) {
              grew.add(id);
              take(id, difference, lootHome(source), !(Number(old[id]) > 0));
              gained = true;
            }
          }
        }

        const had = prevLoot.pets || {};
        for (const [id, count] of Object.entries(curLoot.pets || {})) {
          const more = (Number(count) || 0) - (Number(had[id]) || 0);
          if (!(more > 0) || grew.has(id)) continue;
          take(id, more, petHome(id, curLoot), !(Number(had[id]) > 0));
          gained = true;
        }

        for (const id of [...golden]) {
          gold(id, petHome(id, curLoot));
          gained = true;
        }

        return gained;
      }

      // The pets that turned golden between two saves.
      const goldFrom = new Set(); // Where those of this read came from
      const newGold = (was, is) => new Set(was && is ? Object.keys(is).filter(id => is[id] && !was[id]) : []);

      // The raid or monster that drops a pet.
      function petHome(id, loot) {
        const key = aliasKey('', canonKey(idToName(id)));
        const raid = raidOfItem(key);
        if (raid) return raid;
        for (const [source, t] of DROP_SOURCES) {
          if (!t.drops.has(key)) continue;
          return loot[source]
            ? source
            : Object.keys(loot).find(s => !SAVE_LOOT_EXCLUDE.test(s) && (tableFor(s) || {}).drops === t.drops) ||
                source;
        }
        return 'pets';
      }

      function recordLoot(message, type) {
        if (type === 'monster') return;

        if (type === 'raidstart') {
          const id = raidIdFor((message.match(/You\s+step\s+into\s+the\s+([^.]+)\./i) || [])[1]);
          if (id) {
            noteRaidStart(id, Date.now());
            saveTracker();
            if (previous) render(previous);
          }
          return;
        }

        if (type === 'stormstart') {
          stormState().start = Date.now();
          saveTracker();
          renderNow();
          return;
        }

        if (type === 'stormrun') {
          const m = message.match(/^Run\s+time\s+(?:(\d+):)?(\d+):(\d{2}),/);
          const secs = m ? (Number(m[1] || 0) * 60 + Number(m[2])) * 60 + Number(m[3]) : 0;
          if (secs > 0) {
            noteStormRun(secs, Date.now());
            saveTracker();
            if (previous) render(previous);
          }
          return;
        }

        if (type === 'raidrun') {
          const m = message.match(/Run\s+time\s+(?:(\d+):)?(\d+):(\d{2})\./);
          if (m) {
            const total = m[1]
              ? (Number(m[1]) * 60 + Number(m[2])) * 60 + Number(m[3])
              : Number(m[2]) * 60 + Number(m[3]);
            if (total > 0) {
              const before = message
                .slice(0, message.search(/Run\s+time/))
                .replace(/^\d{1,2}:\d{2}\s*[AP]M\s*/, '')
                .trim();
              const named = before.match(/^The\s+(.+?)\s+(?:is|are|has been|have been)\s+cleared/i);
              const label = named ? named[1] : before.replace(/[!.:\s]+$/, '');
              // "Your raid ends.
              const id = raidIdFor(label) || (named && canonKey(label));
              if (!id) return;
              clearFromChat(id, total, Date.now());
              saveTracker();
              if (previous) {
                render(previous);
                renderLoot();
              }
            }
          }
          return;
        }

        if (type === 'caverun') {
          const m = message.match(/Run\s+time\s+(?:(\d+):)?(\d+):(\d{2})\./);
          if (m) {
            const secs = (Number(m[1] || 0) * 60 + Number(m[2])) * 60 + Number(m[3]);
            const total = m[1] ? secs : Number(m[2]) * 60 + Number(m[3]);
            if (total > 0) {
              noteCaveRun(total, Date.now());
              saveTracker();
              if (previous) render(previous);
            }
          }
          return;
        }

        const items =
          type === 'chest'
            ? parseChestLoot(message)
            : type === 'clue'
              ? parseClueLoot(message)
              : parseMonsterDrop(message);

        if (!items) {
          return;
        }

        const tier = type === 'clue' ? /Casket opened\s*\(\s*([a-z]+)\s+clue/i.exec(message) : null;
        const casketSource = tier ? '#casket:' + tier[1].toLowerCase() : '#casket';

        if (type === 'chest') {
          tracker.sessionChests++;
          noteActive('#chests', 1, Date.now());
          tracker.lootKills['#chest'] = (tracker.lootKills['#chest'] || 0) + 1;
          tracker.lastChestTime = Date.now();
        } else if (type === 'clue') {
          tracker.sessionClues++;
          noteActive('#clues', 1, Date.now());
          tracker.lootKills[casketSource] = (tracker.lootKills[casketSource] || 0) + 1;
          tracker.lastClueTime = Date.now();
        }

        for (const item of items) {
          addLoot(item.name, item.quantity, type === 'chest' ? '#chest' : casketSource);
        }

        saveTracker();
        render(previous);
        renderLoot();
      }

      // Handles one of the player's own chat lines.
      function chatLine(message) {
        let type = '';
        if (/Run\s+time\s+(?:\d+:)?\d+:\d{2}\./.test(message))
          type = /^Run\s+time/.test(message) ? 'caverun' : 'raidrun';
        else if (/^Run\s+time\s+(?:\d+:)?\d+:\d{2},\s*[\d,]+\s+points?\b/.test(message)) type = 'stormrun';
        else if (/\bthe\s+Maelstrom\s+rises\s+out\s+of\s+the\s+sea\b/i.test(message))
          type = arriving() ? '' : 'stormstart';
        else if (/You\s+step\s+into\s+the\s+[^.]+\./i.test(message)) type = 'raidstart';
        else if (/Casket opened\s*\([^)]*\):/i.test(message)) type = 'clue';
        else if (message.includes('You loot the chest:')) type = 'chest';
        if (/run$/.test(type) && arriving()) lateLines.push([message, type]);
        else if (type) recordLoot(message, type);
      }

      const lateLines = [];

      function readLateLines() {
        if (lateLines.length && !arriving()) for (const l of lateLines.splice(0)) recordLoot(...l);
      }

      // ------------------------------------------------------------
      // Kill tracking
      // ------------------------------------------------------------

      // Runes used in combat.
      const SUPPLIES = Object.fromEntries(
        `
        anchovies anglerfish bread cake cooked_beef cooked_chicken dark_crab karambwan lobster monkfish salmon
        saradomin_brew shark shrimp swordfish trout anti_venom antidote_pp antifire_potion combat_potion
        elder_overload greater_combat_potion greater_prayer_potion lesser_combat_potion magic_potion overload
        prayer_potion ranging_potion super_restore air_rune water_rune earth_rune fire_rune mind_rune chaos_rune
        death_rune zulrahs_scales bronze_arrow iron_arrow steel_arrow mithril_arrow adamant_arrow rune_arrow
        dragon_arrow starmetal_arrow broad_arrow bone_bolts bronze_bolts iron_rivets steel_bolts mithril_bolts
        adamant_bolts rune_bolts dragon_bolts starmetal_bolts broad_bolts`
          .trim()
          .split(/\s+/)
          .map(id => [id, 1]),
      );
      const WATCHED = Object.assign({ nature_rune: 1, law_rune: 1 }, SUPPLIES);
      const AMMO = /_rune$|_scales$|_arrow$|_bolts$|_rivets$/;
      const FIGHT_SKILLS = new Set(['attack', 'strength', 'defence', 'ranged', 'hitpoints', 'slayer']);
      const FIGHT_MS = 45 * 1000;
      let foughtAt = 0,
        stock = null;

      function less(a, b) {
        const out = Object.assign({}, a);
        for (const id in b) out[id] = (out[id] || 0) - b[id];
        return out;
      }

      // Supplies used at a source, less what dropped there.
      function netSupplies(source) {
        return less(tracker.supplies[source], tracker.suppliesGot[source]);
      }

      function noteSupplies(before, current, now) {
        const a = before.data,
          b = current.data;
        if (a === b) return false;
        const had = stock && stock.data === a ? stock.held : countItems(a, WATCHED),
          held = countItems(b, WATCHED);
        stock = { data: b, held };

        const up = [],
          told = awayNow && awayNow.bought ? awayNow.net : null; // Bought food would hide what was eaten
        const more = id => (told ? told[id] || 0 : (held[id] || 0) - (had[id] || 0));
        for (const k in b.xp || {}) {
          const d = b.xp[k] - ((a.xp || {})[k] || 0);
          if (d < 0) {
            foughtAt = 0;
            for (const s in cleared) delete cleared[s];
            return false;
          }
          if (d > 0) up.push(k);
        }
        const killed = Object.keys(current.monsters).filter(m => current.monsters[m] > (before.monsters[m] || 0));
        const inside = (read, id) => !!(read.raids && read.raids[id] && read.raids[id].inRun);
        const raid =
          Object.keys(RAIDS).find(id => inside(current, id)) ||
          Object.keys(RAIDS).find(id => inside(before, id) || raidInRaid(tracker.activity[RAID_PREFIX + id]));
        const made = () =>
          ['bank', 'bag'].some(p =>
            Object.keys(b[p] || {}).some(id => /_e$/.test(id) && b[p][id] > ((a[p] || {})[id] || 0)),
          );
        const fight =
          !!raid ||
          killed.length > 0 ||
          (up.some(k => FIGHT_SKILLS.has(k)) && !leapingFish(up)) ||
          (up.length === 1 && up[0] === 'magic' && more('nature_rune') > -10 && more('law_rune') >= 0 && !made());
        if (fight) foughtAt = now;
        else if (up.length) foughtAt = 0;

        let found = false;
        const open = tracker.suppliesOpen,
          dropped = {};
        const coins = ((b.bank || {}).coins || 0) - ((a.bank || {}).coins || 0);
        if (now - foughtAt < FIGHT_MS && (fight || coins <= 0))
          for (const id in SUPPLIES) {
            if (!more(id)) continue;
            let got = 0;
            if (a.loot && b.loot)
              for (const from in b.loot) {
                const d = ((b.loot[from] || {})[id] || 0) - ((a.loot[from] || {})[id] || 0);
                if (!(d > 0)) continue;
                got += d;
                if (SAVE_LOOT_EXCLUDE.test(from)) continue;
                const source = lootHome(from);
                dropped[source] = addUp(dropped[source], { [id]: d });
              }
            if ((!had[id] && !told) || (!fight && AMMO.test(id))) continue;
            const n = got - more(id);
            if (n > 0) {
              open[id] = (open[id] || 0) + n;
              usedAt[id] = now;
              found = true;
            }
          }
        const target =
          raid ||
          (killed.some(m => CAVE_IDS.has(m))
            ? 'fight_caves'
            : awayNow && killed.includes(awayNow.main)
              ? awayNow.main
              : killed[0]);
        const clocks = tracker.suppliesClock,
          had2 = Object.assign({}, target && tracker.supplies[target]),
          net = target ? netSupplies(target) : {};
        const start = () => ({ ms: 0, n: 0, base: Object.assign({}, net), used: Object.assign({}, net) });
        const some = !!target && Object.keys(open).length > 0;
        for (const s in dropped) {
          tracker.suppliesGot[s] = addUp(tracker.suppliesGot[s], dropped[s]);
          found = true;
        }
        if (some) {
          tracker.supplies[target] = addUp(had2, open);
          tracker.suppliesOpen = {};
        }
        if (raid || target === 'fight_caves') {
          const began = raid ? !inside(before, raid) && inside(current, raid) : !Object.keys(had2).length;
          if (!clocks[target] && began) clocks[target] = start();
          const c = clocks[target],
            all = netSupplies(target);
          if (c && !cleared[target] && raid && inside(before, raid) && !inside(current, raid)) {
            for (const id in all) c.base[id] = (c.base[id] || 0) + all[id] - (c.used[id] || 0);
            c.used = Object.assign({}, all);
          }
        } else
          for (const m of killed) {
            const t = timed[m] && timed[m].at === now ? timed[m].ms : 0;
            const c =
              clocks[m] || (clocks[m] = m === target ? start() : { ms: 0, n: 0, base: netSupplies(m), used: {} });
            if (t > 0) c.ms += t;
            else c.base = less(m === target ? addUp(c.base, open) : c.base, dropped[m]);
            c.used = netSupplies(m);
          }
        for (const s in cleared) {
          if (RAIDS[s] && inside(current, s)) continue;
          const all = netSupplies(s),
            c = clocks[s];
          if (!c || c.late) clocks[s] = { ms: 0, n: 0, base: Object.assign({}, all), used: Object.assign({}, all) };
          else {
            c.ms += cleared[s].ms;
            c.n += cleared[s].n;
            c.used = Object.assign({}, all);
          }
          delete cleared[s];
          found = true;
        }
        return found || some;
      }

      // Supplies used per hour or per clear.
      function supplyPace(source, id, gain) {
        const c = tracker.suppliesClock[source],
          run = source === 'fight_caves' || !!RAIDS[source];
        if (!c || !(run ? c.n > 0 && c.ms > 0 : c.ms >= 3 * 60000)) return null;
        const n = ((c.used[id] || 0) - (c.base[id] || 0)) * (gain ? -1 : 1);
        return n > 0 ? { n, hour: n / (c.ms / 3600000), run: run ? n / c.n : 0 } : null;
      }

      const runWord = source => (RAIDS[source] ? 'clear' : source === STORM ? 'subdue' : 'completion');

      function supplyRate(source, id) {
        const uses = supplyPace(source, id),
          p = uses || supplyPace(source, id, true),
          about = uses ? '~' : '+';
        const short = x => (x >= 10 ? formatNumber(Math.round(x)) : String(+x.toFixed(1)));
        return p
          ? (p.run ? about + short(p.run) + ' a ' + runWord(source) + ' · ' : '') + about + short(p.hour) + '/h'
          : '';
      }

      // How many are left and how long they last.
      function leftText(source, id, left) {
        if (!(left > 0)) return 'None left';
        const p = supplyPace(source, id),
          text = formatNumber(left) + ' left';
        if (!p) return text;
        const m = (left / p.hour) * 60,
          h = Math.floor(m / 60),
          rest = Math.round((m - h * 60) / 10) * 10;
        const n = p.run ? Math.floor(left / p.run + 1e-9) : 0,
          word = runWord(source);
        if (p.run && n < 1) return text + ', not enough for another ' + word;
        return (
          text +
          (p.run
            ? ', enough for about ' + formatNumber(n) + ' ' + word + (n === 1 ? '' : 's') + ' or '
            : ', lasts about ') +
          (m < 1
            ? 'a minute'
            : m < 60
              ? Math.floor(m) + ' min'
              : m < 600
                ? (rest === 60 ? h + 1 : h) + ' h' + (rest % 60 ? ' ' + rest + ' min' : '')
                : m < 2880
                  ? Math.round(m / 60) + ' h'
                  : Math.round(m / 1440) + ' days')
        );
      }

      function checkKills() {
        if (watchFight()) {
          renderNow();
          if (tracker.activeView === 'monsters' && !tracker.panelHidden) renderMonsters(previous);
        }
        const current = readGameData();

        if (!current) return;

        if (!previous || saveNo(previous.data) !== saveNo(current.data)) {
          previous = current;
          run = ended = null;
          carry = {};
          first = true;
          foughtAt = 0;
          syncRaids(current, Date.now());
          if (stormKills(current)) saveTracker();
          render(current);
          return;
        }

        let changed = false;
        const now = Date.now();
        const away = awayBetween(previous.data, current.data);
        awayNow = null;
        if (away) {
          startAway(away);
          run = ended = null;
          carry = {};
          first = true;
        }

        {
          const before = JSON.stringify(
            Object.values(tracker.activity)
              .filter(a => a && a.start !== undefined)
              .map(a => a.start),
          );
          syncRaids(current, now);
          if (
            before !==
            JSON.stringify(
              Object.values(tracker.activity)
                .filter(a => a && a.start !== undefined)
                .map(a => a.start),
            )
          )
            changed = true;
        }

        const totalDifference = current.total - previous.total;
        newest = current;

        if (totalDifference > 0) {
          tracker.sessionKills += totalDifference;
          const day = today(tracker.days);
          day.k = (day.k || 0) + totalDifference;
          noteActive('#all', totalDifference, now);
          changed = true;
        }

        for (const [monster, count] of Object.entries(current.monsters)) {
          const oldCount = Number(previous.monsters[monster]) || 0;
          const difference = count - oldCount;

          if (difference > 0) {
            tracker.monsterKills[monster] = (tracker.monsterKills[monster] || 0) + difference;
            tracker.lootKills[monster] = (tracker.lootKills[monster] || 0) + difference;
            noteActive(monster, difference, now);
            if (CAVE_IDS.has(monster)) noteCave(now);
            if (monster === CAVE_BOSS) {
              tracker.lootKills.fight_caves = (tracker.lootKills.fight_caves || 0) + difference;
              if (awayNow) addAwayRuns('fight_caves', caveState(), difference, 0, now);
            }
            lootRev++;

            changed = true;
          }
        }

        if (clearFromSave(previous, current, now)) changed = true;
        if (stormFromSave(previous, current, now)) changed = true;

        if (!current.loot) current.loot = previous.loot;
        if (!current.gold) current.gold = previous.gold;
        goldFrom.clear();
        const lootGained =
          previous.loot && current.loot
            ? applySaveLoot(previous.loot, current.loot, newGold(previous.gold, current.gold))
            : false;
        if (stormKills(current)) changed = true;

        for (const id in RAIDS)
          if (
            current.raids &&
            current.raids[id] &&
            current.raids[id].inRun &&
            !(previous.raids && previous.raids[id] && previous.raids[id].inRun)
          )
            tracker.raidStart[id] = Object.assign({}, tracker.supplies[id]);
        if (noteSupplies(previous, current, now)) changed = true;
        if (logRaids(current, now)) changed = true;
        if (current.data !== previous.data) {
          if (settle(previous.monsters, current.monsters)) changed = true;
          if (awayNow) steady = false;
          else learnFight(Object.keys(current.monsters).filter(m => current.monsters[m] > (previous.monsters[m] || 0)));
        }

        if (changed || lootGained) {
          saveTracker();
          previous = current;
          render(current);
        }

        previous = current;
        awayNow = null;
        readLateLines();
      }

      // ------------------------------------------------------------
      // Game bar button
      // ------------------------------------------------------------

      // Icon for the game's bar.
      const DOCK_ICON =
        '<svg class="dock-e" viewBox="10 8 80 80" width="96" height="96" aria-hidden="true" focusable="false" ' +
        'xmlns="http://www.w3.org/2000/svg">' +
        '<defs><clipPath id="ivt-shade"><rect x="55" y="0" width="40" height="96"/></clipPath>' +
        '<path id="ivt-skull" d="M42 12c-16 0-28 11-28 26 0 9 4 16 11 21v9c0 3 2 5 5 5h24c3 0 5-2 5-5v-9c7-5 11-12 11-21 0-15-12-26-28-26z"/></defs>' +
        '<use href="#ivt-skull" fill="#ebe4d2" stroke="#6b604a" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<use href="#ivt-skull" fill="#c9bea4" clip-path="url(#ivt-shade)"/>' +
        '<ellipse cx="31" cy="40" rx="7" ry="8.5" fill="#262c37"/>' +
        '<ellipse cx="53" cy="40" rx="7" ry="8.5" fill="#262c37"/>' +
        '<path d="M42 50l-4.5 8h9z" fill="#262c37"/>' +
        '<rect x="32" y="66" width="3" height="9" rx="1.5" fill="#b9ad92"/>' +
        '<rect x="40.5" y="66" width="3" height="9" rx="1.5" fill="#b9ad92"/>' +
        '<rect x="49" y="66" width="3" height="9" rx="1.5" fill="#b9ad92"/>' +
        '<circle cx="69" cy="68" r="19" fill="#e0a526"/>' +
        '<circle cx="69" cy="66" r="19" fill="#f7c948"/>' +
        '<circle cx="69" cy="66" r="12.5" fill="none" stroke="#e0a526" stroke-width="3.5"/>' +
        '<path d="M60 58a12 12 0 0 1 12-4" fill="none" stroke="#fff3b8" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>';

      const win = addWindow({
        label: 'Loot Tracker',
        name: 'Loot',
        mark: 'data-ivt',
        el: host,
        typing: true,
        icon(old) {
          const holder = document.createElement('span');
          holder.innerHTML = DOCK_ICON;
          const svg = holder.firstChild;
          if (old && old.className && typeof old.className === 'string') svg.setAttribute('class', old.className);
          return svg;
        },
        onButton(button) {
          // Use the game's own font.
          const label = button.querySelector('.dock-n');
          if (label)
            for (const e of [host, scoreHost]) e.style.setProperty('--ivt-font', getComputedStyle(label).fontFamily);
          applyFlash();
        },
        show(on) {
          tracker.panelHidden = !on;
          if (!on) viewKey = null;
          host.style.display = on ? '' : 'none';
          if (on) {
            flashUntil = 0;
            if (previous) render(previous);
          }
          saveTracker();
          applyFlash();
        },
      });
      const setPanelHidden = hidden => win.set(!hidden);

      // ------------------------------------------------------------
      // Initialize
      // ------------------------------------------------------------

      previous = readGameData();

      updateView();

      if (previous) {
        render(previous);
      }

      onChat(chatLine);
      setTimeout(() => updateBackupNag(true), 3000);

      saveTracker();
      onLast(checkKills);
      for (const id of [
        'ancestral_hat',
        'ancestral_top',
        'ancestral_bottom',
        'veyl_hat',
        'veyl_top',
        'veyl_bottom',
        'hunters_cloak',
        'ring_of_fortune',
      ]) {
        const key = aliasKey('', canonKey(id));
        for (const [source, qty] of Object.entries(tracker.lootSources[key] || {})) {
          const e = entryFor(source, key),
            t = tracker.lootTimes[source] || Date.now();
          if (!(qty > 0) || !e || e.typical || (tracker.lastDrop[source] || {})[key] !== undefined) continue;
          noteDrop(source, key);
          if (tracker.lastRare[source] && tracker.lastRare[source].key === key) tracker.lastRare[source].t = t;
          tracker.rareLog.push({ t, source, key, qty, rarity: e.rarity, n: e.n });
          tracker.rareLog.sort((x, y) => x.t - y.t);
          lootRev++;
          saveTracker();
        }
      }

      setInterval(checkKills, POLL_INTERVAL);

      setInterval(() => {
        copyOldPoints();
        drawScore();
        renderNow();
        $('cph').textContent = formatRate(getCPH());
        $('clues').textContent = formatNumber(tracker.sessionClues);
        $('cluesph').textContent = formatRate(getCluesPerHour());
        renderAllUndo();

        updateChestVisibility();
        updateClueVisibility();

        updateBoxStats();
        renderRecent();
        updateBackupNag();
        checkSupplies();
        if (!tracker.panelHidden && tracker.activeView === 'dashboard') drawWeek();
        checkGoals();
        if (tracker.activeView === 'missing' && !tracker.panelHidden) renderMissing();
        raidEnds();
        applyFlash();
        readPetPics();
      }, 1000);

      setTimeout(() => {
        alertsLive = true;
      }, 5000);

      saveTracker();
    },
  });

  // ------------------------------------------------------------
  // XP Tracker
  // ------------------------------------------------------------
  PARTS.push({
    id: 'skilling',
    name: 'XP Tracker',
    old: 'IdleVale Skilling Tracker',
    host: 'idlevale-skilling-tracker',
    keys: ['idlevale-skilling-tracker-v1'],
    solo: ['idlevale-skilling-tracker-v1'],
    marks: '',
    run({
      onStop,
      gameSave,
      saveNo,
      awayBetween,
      arriving,
      countItems,
      onLast,
      onChat,
      newCount,
      saveCopy,
      backups,
      addWindow,
      alerts,
      alarm,
      canCall,
      localStorage,
      console,
      setInterval,
      setTimeout,
      clearTimeout,
      requestAnimationFrame,
      MutationObserver,
      ResizeObserver,
      onWindow,
      onDocument,
    }) {
      const TRACKER_KEY = 'idlevale-skilling-tracker-v1';
      const POLL_MS = 250; // The game saves about every 15 s
      const GAP_MS = 5 * 60 * 1000; // A longer pause stops a skill's clock
      const RUN_MS = 20 * 60 * 1000;
      const SWITCH_MS = 60 * 1000;
      const TWICE_MS = 2000; // Two saves this close together aren't a pace
      const RATE_MS = 2 * 60 * 60 * 1000;
      const PART_MS = 5 * 60 * 1000; // Kept in parts of about this long
      const RECENT_MS = 10 * 60 * 1000;
      const UNDO_MS = 8000;

      // ------------------------------------------------------------
      // Prices
      // ------------------------------------------------------------

      const VALUES = Object.create(null);
      for (const part of VALUES_RAW.split(/[;\n]+/)) {
        const [id, value] = part.trim().split(':');
        if (!id) continue;
        VALUES[id] = Number(value);
      }

      const known = id => typeof id === 'string' && id in VALUES;

      const BASES = {
        sell: { label: 'Sell to Herbert (40% of value)', rate: 0.4 },
        pet: { label: 'Sell with Gutrot Jr. (44% of value)', rate: 0.44, shop: 0.9 },
        pet5: { label: 'Sell with Gutrot Jr., bond 5 (48% of value)', rate: 0.48, shop: 0.8 },
        alch: { label: 'Alch (70% of value, less 400 for runes)', rate: 0.7 },
        full: { label: 'Full item value', rate: 1 },
      };

      // Replacement cost, where it differs from the selling price.
      const COST = { nature_rune: 40 };
      const FOOD = [
        'anchovies',
        'anglerfish',
        'bread',
        'saradomin_brew',
        'cake',
        'cooked_beef',
        'cooked_chicken',
        'karambwan',
        'dark_crab',
        'lobster',
        'monkfish',
        'salmon',
        'shark',
        'shrimp',
        'swordfish',
        'trout',
      ];
      const ALCH_RUNES = 10;
      const shopRune = () => COST.nature_rune * (BASES[tracker.basis].shop || 1);
      // Cost of a used life rune: the player's price, or Herbert's.
      const runeCost = () => tracker.runeCost ?? tracker.prices.nature_rune ?? shopRune();
      const alchCoins = id => Math.floor((VALUES[id] || 0) * 0.7);

      // Price of one item. A negative quantity means it was used.
      function priceOf(id, n) {
        if (id === 'coins') return 1;
        if (n < 0 && id === 'nature_rune') return runeCost();
        const own = tracker.prices[id];
        if (own !== undefined) return own;
        const value = VALUES[id] || 0,
          sell = value * (BASES[tracker.basis].shop ? BASES[tracker.basis] : BASES.sell).rate;
        if (tracker.basis === 'full') return value;
        if (tracker.basis === 'alch') return Math.max(sell, alchCoins(id) - ALCH_RUNES * runeCost());
        return sell;
      }

      function worth(items) {
        let sum = 0;
        for (const id in items) sum += items[id] * priceOf(id, items[id]);
        return sum;
      }

      // Finds alched items by matching lost items with the coins gained.
      function takeAlched(items) {
        let coins = items.coins || 0;
        const alched = {};
        const gone = Object.keys(items)
          .filter(id => items[id] < 0 && !id.endsWith('_rune') && alchCoins(id) > 0)
          .sort((a, b) => VALUES[b] - VALUES[a]);
        for (const id of gone) {
          const n = Math.min(-items[id], Math.floor(coins / alchCoins(id)));
          if (n <= 0) continue;
          alched[id] = n;
          coins -= n * alchCoins(id);
          items[id] += n;
          if (!items[id]) delete items[id];
        }
        return alched;
      }

      // ------------------------------------------------------------
      // Levels
      // ------------------------------------------------------------
      const TOP_LEVEL = 120;
      const XP_FOR = [0, 0];
      for (let l = 1, p = 0; l < TOP_LEVEL; l++) {
        p += Math.floor(l + 300 * Math.pow(2, l / 7));
        XP_FOR[l + 1] = Math.floor(p / 4);
      }

      function levelFor(xp) {
        let l = 1;
        while (l < TOP_LEVEL && xp >= XP_FOR[l + 1]) l++;
        return l;
      }

      // Reads a goal: "85" is a level; "15m", "500k" and "13,034,431" are XP.
      function parseGoal(text) {
        const t = String(text || '')
          .trim()
          .toLowerCase()
          .replace(/[,\s]/g, '');
        const m = t.match(/^(\d+(?:\.\d+)?)([km]?)$/);
        if (!m) return null;
        const n = Number(m[1]);
        if (m[2]) return { xp: n * (m[2] === 'k' ? 1e3 : 1e6) };
        if (Number.isInteger(n) && n >= 2 && n <= TOP_LEVEL) return { xp: XP_FOR[n], level: n };
        return n >= 1000 ? { xp: n } : null;
      }

      // ------------------------------------------------------------
      // Reading the save
      // ------------------------------------------------------------
      const ID_KEYS = ['id', 'item', 'i', 'k', 'key'];
      const QTY_KEYS = ['n', 'q', 'qty', 'count', 'amount', 'c', 'num'];

      function quantityIn(obj) {
        for (const k of QTY_KEYS) if (typeof obj[k] === 'number') return obj[k];
        return null;
      }

      function collect(v, add) {
        if (!v) return;
        if (typeof v === 'string') {
          if (known(v)) add(v, 1);
          return;
        }
        if (typeof v !== 'object') return;
        if (Array.isArray(v)) {
          if (v.length === 2 && known(v[0]) && typeof v[1] === 'number') add(v[0], v[1]);
          else for (const e of v) collect(e, add);
          return;
        }
        const idKey = ID_KEYS.find(k => known(v[k]));
        if (idKey) {
          const n = quantityIn(v);
          add(v[idKey], n === null ? 1 : n);
          return;
        }
        for (const k in v) {
          const e = v[k];
          if (typeof e === 'number') {
            if (known(k)) add(k, e);
          } else if (known(k) && e && typeof e === 'object' && quantityIn(e) !== null) add(k, quantityIn(e));
          else collect(e, add);
        }
      }

      function holdings(data) {
        const held = {};
        const add = (id, n) => {
          if (Number.isFinite(n)) held[id] = (held[id] || 0) + n;
        };
        collect(data.bank, add);
        collect(data.bag, add);
        collect(data.pack, add);
        collect(data.belt, add);
        collect(data.eq, add);
        if (!(data.eq && data.eq.ammo)) collect(data.ammo, add);
        if (typeof data.coalBag === 'number') add('coal', data.coalBag);
        if (typeof data.pouch === 'number') add('rune_essence', data.pouch);
        else collect(data.pouch, add);
        if (typeof data.ammo === 'number' && data.eq && known(data.eq.ammo)) add(data.eq.ammo, data.ammo - 1); // One is already counted in eq
        return held;
      }

      let lastRaw = null;
      const addItemsOf = (...tables) => {
        const out = {};
        for (const t of tables) for (const id in t || {}) out[id] = (out[id] || 0) + (Number(t[id]) || 0);
        return out;
      };

      function readGame() {
        try {
          const raw = gameSave();
          if (!raw || raw === lastRaw) return null; // Unchanged: nothing to parse
          const data = raw;
          lastRaw = raw;
          if (!data || !data.xp || typeof data.xp !== 'object') return null;
          const xp = {};
          for (const k in data.xp) if (typeof data.xp[k] === 'number') xp[k] = data.xp[k];
          const banked = {};
          collect(data.bank, (id, n) => {
            banked[id] = (banked[id] || 0) + n;
          });
          return {
            raw,
            no: saveNo(raw),
            xp,
            held: holdings(data),
            banked,
            hasBank: !!data.bank,
            kills: (data.stats && Number(data.stats.kills)) || 0,
            grown: (data.loot && data.loot.farming) || {},
            spoils: data.loot
              ? addItemsOf(data.loot.raids, data.loot.raids2, data.loot.fight_caves, data.loot.tempoross)
              : {},
          };
        } catch (e) {
          return null;
        }
      }

      // ------------------------------------------------------------
      // Tracker data
      // ------------------------------------------------------------
      const newTotal = () => ({
        ms: 0,
        last: 0,
        items: {},
        alched: {},
        timedItems: {},
        timedAlched: {},
        gained: {},
        used: {},
      });
      const OUTFITS = {
        mining: 'prospector_helmet prospector_jacket prospector_legs prospector_boots',
        woodcutting: 'lumberjack_hat lumberjack_top lumberjack_legs lumberjack_boots',
        thieving: 'rogue_mask rogue_top rogue_trousers rogue_boots',
        fishing: 'angler_hat angler_top angler_waders angler_boots',
        smithing: 'smith_tunic smith_trousers smith_gloves smith_boots',
        herblore: 'herbalist_wreath herbalist_top herbalist_robe herbalist_sandals',
        runecraft: 'riftwalker_hood riftwalker_top riftwalker_robe riftwalker_boots',
        cooking: 'chef_hat chef_jacket chef_trousers chef_clogs',
        prayer: 'lightbearer_hood lightbearer_top lightbearer_robe lightbearer_sandals',
        crafting: 'artisan_loupe artisan_apron artisan_trousers artisan_boots',
        fletching: 'artisan_loupe artisan_apron artisan_trousers artisan_boots',
        farming: 'farmer_strawhat farmer_shirt farmer_trousers farmer_boots',
        agility: 'graceful_hood graceful_top graceful_legs graceful_gloves graceful_boots graceful_cape',
      };
      const EXTRA_GEAR = {
        mining: { ruby_necklace_e: 'Miner’s charm (+3% success)' },
        woodcutting: { emerald_necklace_e: 'Woodsman’s charm (+3% success)' },
        fishing: { sapphire_necklace_e: 'Angler’s charm (+3% success)' },
        smithing: { forgeheart_ring: 'Forgeheart ring (10% chance to save a bar)' },
        thieving: { dodgy_necklace: 'Dodgy necklace (25% chance to escape)' },
      };
      const HELPERS = {
        mining: 'canary',
        woodcutting: 'stumpy',
        fishing: 'heron',
        cooking: 'sous_chef_rat',
        smithing: 'anvil_pup',
        herblore: 'herb_bee',
        crafting: 'gem_beetle',
        fletching: 'woodpecker',
        runecraft: 'riftling',
        farming: 'tangleroot',
        thieving: 'rocky',
        agility: 'giant_squirrel',
        prayer: 'halo_moth',
      };

      // Owned outfits, tools and pets that are not in use for a skill.
      function unused(k, data) {
        const outfit = (OUTFITS[k] || '').split(' ').filter(Boolean),
          extra = EXTRA_GEAR[k] || {},
          ids = [...outfit, ...Object.keys(extra)];
        const worn = new Set(Object.values(data.eq || {}).filter(v => typeof v === 'string')),
          own = countItems(data, Object.fromEntries(ids.map(id => [id, 1])));
        const left = outfit.filter(id => own[id] > 0 && !worn.has(id)),
          more = Object.keys(extra).filter(id => own[id] > 0 && !worn.has(id));
        const pet = HELPERS[k],
          pets = Array.isArray(data.pets) ? data.pets : Object.keys(data.pets || {}),
          out = [];
        const set = left.length && outfit.every(id => worn.has(id) || own[id] > 0);
        if (left.length) out.push(left.map(itemName).join(', ') + (set ? ' (full set: +2.5% XP)' : ' (+0.5% XP each)'));
        for (const id of more) out.push(extra[id]);
        if (pet && pets.includes(pet) && data.pet !== pet)
          out.push('Your pet ' + (pet === 'tangleroot' ? 'Knotroot' : itemName(pet)));
        return out.length ? out : null;
      }

      const fresh = () => ({
        combat: {},
        days: {},
        itemGoals: {},
        goalsMet: {},
        noGear: {},
        skills: {},
        reached: {},
        all: newTotal(),
        goals: {},
        prices: {},
        runeCost: null,
        basis: 'sell',
        view: '',
        open: true,
      });
      let tracker = fresh();
      try {
        const saved = JSON.parse(localStorage.getItem(TRACKER_KEY));
        if (saved && typeof saved === 'object') {
          for (const k in tracker) if (saved[k] !== undefined && saved[k] !== null) tracker[k] = saved[k];
          if (!BASES[tracker.basis]) tracker.basis = 'sell';
          if (!(tracker.runeCost >= 0)) tracker.runeCost = null;
        }
      } catch (e) {}

      if (!tracker.all.gained) {
        tracker.all.gained = {};
        tracker.all.used = {};
        for (const s of Object.values(tracker.skills)) split(tracker.all, s.items || {}, {});
        split(tracker.all, {}, tracker.all.alched || {});
      }

      // Adds items to the gained and used totals.
      function split(to, items, alched) {
        for (const id in items)
          if (items[id]) {
            const side = items[id] > 0 ? to.gained : to.used;
            side[id] = (side[id] || 0) + Math.abs(items[id]);
          }
        for (const id in alched) if (alched[id]) to.used[id] = (to.used[id] || 0) + alched[id];
      }

      function save() {
        try {
          localStorage.setItem(TRACKER_KEY, JSON.stringify(tracker));
        } catch (e) {}
      }

      for (const s of Object.values(tracker.skills)) s.last = 0;
      tracker.all.last = 0;
      if (tracker.skills.farming && tracker.skills.farming.ran === undefined) {
        const s = tracker.skills.farming;
        Object.assign(s, { ms: 0, timedXp: 0, timedItems: {}, recent: [], stale: false, ran: s.seen || 0 });
        delete s.profitFrom;
      }
      const stopCombat = () => {
        for (const s of Object.values(tracker.combat)) s.last = 0;
      };
      stopCombat();

      const newSkill = () => ({
        xp: 0,
        items: {}, // Everything since the last reset
        ms: 0,
        timedXp: 0,
        timedItems: {}, // Only what has a measured time
        recent: [],
        stale: false,
        last: 0,
        seen: 0,
        span: [], // The last RATE_MS, in parts
        twice: {},
      });

      function addItems(target, delta) {
        for (const id in delta) {
          const n = (target[id] || 0) + delta[id];
          if (n) target[id] = n;
          else delete target[id];
        }
      }

      // XP, profit and items per hour all come from here.
      function addSpan(s, ms, xp, items) {
        const part = Math.min(1, RATE_MS / ms),
          last = s.span[s.span.length - 1];
        const to = last && !last.old && last.ms + ms <= PART_MS ? last : { ms: 0, xp: 0, items: {} };
        if (to !== last) s.span.push(to);
        to.ms += ms * part;
        to.xp += xp * part;
        addItems(to.items, share(items, part));
        let total = s.span.reduce((a, r) => a + r.ms, 0);
        while (s.span.length > 1 && total - s.span[0].ms >= RATE_MS) total -= s.span.shift().ms;
      }

      for (const s of [...Object.values(tracker.skills), ...Object.values(tracker.combat)]) {
        delete s.pace;
        if (s.span) continue;
        s.span = [];
        if (!(s.ms > 0) || s === tracker.skills.farming) continue;
        const paid = Math.max(0, s.ms - (s.profitFrom || 0)),
          ms = Math.min(paid, RATE_MS),
          old = Math.min(s.ms - paid, RATE_MS - ms);
        if (old > 0) s.span.push({ ms: old, xp: (s.timedXp * old) / s.ms, items: {}, old: true });
        if (ms > 0) s.span.push({ ms, xp: (s.timedXp * ms) / s.ms, items: { ...share(s.timedItems, ms / paid) } });
      }

      // Combat skills
      const FIGHT = new Set(['attack', 'strength', 'defence', 'ranged', 'hitpoints', 'slayer']);
      if (tracker.skills.slayer && !tracker.combat.slayer) tracker.combat.slayer = tracker.skills.slayer;
      for (const k of FIGHT) delete tracker.skills[k];
      if (tracker.view === 'combat') tracker.view = ''; // A page of its own until 1.1.0
      {
        const day = tracker.days[dayKey()],
          c = tracker.combat;
        if (day && day.by && day.by.combat && !day.fight && c.all && Math.abs(c.all.xp - day.by.combat) <= 5) {
          const others = Object.keys(c).filter(k => k !== 'all' && k !== 'slayer'),
            left = Math.round(c.all.xp - others.reduce((a, k) => a + c[k].xp, 0));
          if (left >= 0)
            day.fight = {
              ...Object.fromEntries(others.map(k => [k, Math.round(c[k].xp)])),
              ...(left > 0 ? { slayer: left } : {}),
            };
        }
      }
      const COMBAT = new Set(['attack', 'strength', 'defence', 'ranged', 'magic', 'hitpoints', 'prayer', 'slayer']);

      // What was counted since a reset, for as long as it can be undone.
      let since = null,
        again = false;

      function count(fn) {
        fn();
        if (since) since.push(fn);
      }

      function record(skill, xp, items, now, into = tracker.skills, away = null, part = 0) {
        const s = into[skill] || (into[skill] = newSkill());
        const d = s.last ? now - s.last : 0;
        s.xp += xp;
        const day = today(tracker.days),
          name = into === tracker.skills ? skill : 'combat';
        if (skill !== 'all' && !again) {
          day.x = Math.round((day.x || 0) + xp);
          (day.by = day.by || {})[name] = Math.round((day.by[name] || 0) + xp);
          if (name === 'combat') (day.fight = day.fight || {})[skill] = Math.round((day.fight[skill] || 0) + xp);
        }
        addItems(s.items, items);
        if (into === tracker.skills && skill === 'farming') {
          if (!garden) addRun(s, xp, items, now);
          s.last = s.seen = now;
          return;
        }
        if (away) {
          if (part > 0) {
            addTime(s, d > 0 ? Math.min(away.ms, d) : away.ms, xp * part, share(items, away.bought ? 1 : part));
            s.last = now;
          }
          s.seen = now;
          return;
        }
        if (d > 0 && d < TWICE_MS) {
          s.seen = now;
          return;
        }
        if (d > 0 && d <= GAP_MS) {
          addTime(s, d, xp, items);
        } else {
          s.stale = true;
        }
        s.last = s.seen = now;
      }

      // Crops give their XP when they are picked, but the time goes into growing them.
      let garden = false; // Farming in a raid's room is no run

      function addRun(s, xp, items, now) {
        const d = s.ran ? Math.max(0, now - s.ran) : 0,
          same = d <= RUN_MS;
        s.ran = now;
        s.recent = [];
        s.stale = false;
        if (same && !(s.ms > 0)) return;
        s.ms += d;
        s.timedXp += xp;
        if (same && s.ms - d <= (s.profitFrom || 0)) s.profitFrom = s.ms;
        else addItems(s.timedItems, items);
      }

      // Hours at once weigh no more here than the time that rate looks back.
      function addTime(s, ms, xp, items) {
        s.ms += ms;
        s.timedXp += xp;
        addItems(s.timedItems, items);
        addSpan(s, ms, xp, items);
        if (s.stale) {
          s.recent = [];
          s.stale = false;
        }
        const part = Math.min(1, RECENT_MS / ms);
        s.recent.push(part < 1 ? { ms: RECENT_MS, xp: xp * part, items: share(items, part) } : { ms, xp, items });
        let total = s.recent.reduce((a, r) => a + r.ms, 0);
        while (s.recent.length > 1 && total - s.recent[0].ms >= RECENT_MS) total -= s.recent.shift().ms;
      }

      function share(items, part) {
        if (part === 1) return items;
        const out = {};
        for (const id in items) out[id] = items[id] * part;
        return out;
      }

      const partAway = (away, skill, xp) => {
        if (!away || !(away.ms > 0) || !(xp > 0)) return 0;
        const n = Math.min(1, (away.xp[skill] || 0) / xp);
        return n > 0.9999 ? 1 : n;
      };

      // Records combat XP.
      function recordFight(gains, killed, now, away, raid) {
        const c = tracker.combat,
          got = gains.filter(g => COMBAT.has(g[0])),
          sum = got.reduce((a, g) => a + g[1], 0);
        for (const [k, d] of got) record(k, d, {}, now, c, away, partAway(away, k, d));
        if (sum) record('all', sum, {}, now, c, away, got.reduce((a, [k, d]) => a + d * partAway(away, k, d), 0) / sum);
        if (away)
          for (const [k, d] of gains)
            if (!COMBAT.has(k)) record(k, d, k === 'farming' ? away.grown : {}, now, tracker.skills, away);
        if (!away && raid) for (const [k, d] of gains) if (!COMBAT.has(k)) record(k, d, {}, now);
        for (const [k, s] of Object.entries(c))
          if (!got.some(g => g[0] === k) && k !== 'all' && (k === 'slayer' ? killed : now - s.last > SWITCH_MS))
            s.last = 0;
        if (!justTold()) latest = 'combat';
        if (sum || raid) save();
      }

      const inRaid = read => ['raid', 'raid2'].some(k => read.raw[k] && read.raw[k].run);

      function recordAll(items, alched, now, away, part) {
        const a = tracker.all,
          d = a.last ? now - a.last : 0;
        addItems(a.items, items);
        addItems(a.alched, alched);
        split(a, items, alched);
        if (away ? part > 0 : d > 0 && d <= GAP_MS) {
          if (away && !away.bought) {
            items = share(items, part);
            alched = share(alched, part);
          }
          a.ms += !away ? d : d > 0 ? Math.min(away.ms, d) : away.ms;
          addItems(a.timedItems, items);
          addItems(a.timedAlched, alched);
        }
        a.last = now;
      }

      const madeNow = id =>
        Math.max(
          0,
          Object.values(tracker.skills).reduce((a, s) => a + (s.items[id] || 0), 0),
        );
      const twiceNow = id => Object.values(tracker.skills).reduce((a, s) => a + ((s.twice && s.twice[id]) || 0), 0);

      function madeAndAlched(alched) {
        const out = {};
        for (const id in alched) {
          const n = Math.min(alched[id], madeNow(id) - twiceNow(id));
          if (n > 0) out[id] = n;
        }
        return out;
      }

      // After a reset there may be less left that was made.
      function trimTwice() {
        for (const s of Object.values(tracker.skills))
          for (const id in s.twice) {
            const over = twiceNow(id) - madeNow(id);
            if (over > 0) s.twice[id] = Math.max(0, s.twice[id] - over);
            if (!s.twice[id]) delete s.twice[id];
          }
      }

      if (tracker.skills.magic && !tracker.skills.magic.twice) {
        const s = tracker.skills.magic,
          all = madeAndAlched(tracker.all.alched || {});
        let coins = s.items.coins || 0;
        s.twice = {};
        for (const id in all) {
          const n = Math.min(all[id], Math.floor(coins / alchCoins(id)));
          if (n > 0) {
            s.twice[id] = n;
            coins -= n * alchCoins(id);
          }
        }
      }

      // ------------------------------------------------------------
      // Live progress
      // ------------------------------------------------------------
      let live = null;

      function readStatus() {
        const box = document.getElementById('status');
        const row = box && box.querySelector('.st-row');
        if (!row) return null;
        const num = t => Number(t.replace(/,/g, ''));
        const left = row.textContent.match(/^(.*?\D)([\d,]+) left/);
        if (left) {
          const casts = row.textContent.match(/Runes for ([\d,]+) cast/);
          return { key: left[1], left: num(left[2]), stored: null, casts: casts ? num(casts[1]) : Infinity };
        }
        const m = box.textContent.match(/Backpack ([\d,]+)\/[\d,]+(?:\D*Notes ([\d,]+))?/);
        return (
          m && {
            key: row.textContent.replace(/[\d,.%]+/g, '#'),
            left: null,
            stored: num(m[1]) + (m[2] ? num(m[2]) : 0),
          }
        );
      }

      function stepLive() {
        const now = readStatus();
        if (!now) {
          const was = !!live;
          live = null;
          return was;
        }
        if (!live || live.key !== now.key) {
          live = { ...now, skip: true, done: 0, acts: 0, xp: 0, items: {}, alched: {}, skill: '', at: 0, pace: [] };
          return true;
        }
        const d = now.left !== null ? live.left - now.left : now.stored - live.stored;
        live.left = now.left;
        live.stored = now.stored;
        live.casts = now.casts;
        if (d <= 0 || d > 60) return false;
        live.done += d;
        // Average time of the last 40 actions.
        const t = Date.now();
        if (live.at && t - live.at <= 30000) {
          live.pace.push([d, t - live.at]);
          if (live.pace.length > 40) live.pace.shift();
        }
        live.at = t;
        return true;
      }

      function learnLive(skill, xp, items = {}, alched = {}) {
        if (!live) return;
        const acts = Object.values(alched).reduce((a, n) => a + n, 0) || live.done;
        live.done = 0;
        if (live.skip) {
          live.skip = false;
          return;
        }
        if (!skill || !acts) return;
        if (live.skill !== skill) Object.assign(live, { skill, acts: 0, xp: 0, items: {}, alched: {} });
        live.acts += acts;
        live.xp += xp;
        addItems(live.items, items);
        addItems(live.alched, alched);
      }

      function pending() {
        if (!live || !live.acts || !live.done) return null;
        const scale = from => {
          const out = {};
          for (const id in from) {
            const each = from[id] / live.acts;
            if (Math.abs(each) >= 0.5) out[id] = Math.round(each * live.done);
          }
          return out;
        };
        return {
          skill: live.skill,
          xp: (live.xp / live.acts) * live.done,
          items: scale(live.items),
          alched: scale(live.alched),
        };
      }

      // Estimates when a material runs out.
      function supplies(p) {
        if (live && live.left !== null && /^alch/i.test(live.key)) {
          const acts = live.pace.reduce((a, q) => a + q[0], 0),
            ms = live.pace.reduce((a, q) => a + q[1], 0);
          const runesFirst = live.casts < live.left;
          return {
            skill: live.skill || 'magic',
            title: live.key.trim(),
            verb: runesFirst ? 'Runes run out' : 'Runs out',
            ms: acts ? (Math.min(live.left, live.casts) * ms) / acts : null,
            note: whole(live.left) + ' left' + (runesFirst ? ', runes for ' + whole(live.casts) : ''),
          };
        }
        const box = document.getElementById('status'),
          d = doing(),
          said =
            box &&
            !d.fight &&
            box.textContent.match(/Supplies for ([\d,]+) more\D{0,20}?((?:\d+ ?(?:d|h|min|m|s) ?)+)/);
        if (said) {
          const UNIT = { d: 864e5, h: 36e5, min: 6e4, m: 6e4, s: 1e3 };
          const ms = [...said[2].matchAll(/(\d+) ?(min|d|h|m|s)/g)].reduce((a, q) => a + q[1] * UNIT[q[2]], 0);
          return {
            skill: d.skill || latest,
            title: d.what,
            verb: 'Runs out',
            ms,
            note: 'Supplies for ' + said[1] + ' more',
          };
        }
        const k = latest,
          s = tracker.skills[k];
        if (!s || !s.last || s.stale || !s.recent.length || Date.now() - s.last > SWITCH_MS) return null;
        if (k === 'farming' || (COMBAT.has(k) && k !== 'magic')) return null;
        let first = null;
        for (const id in s.recent[s.recent.length - 1].items) {
          if (id === 'coins' || (k === 'magic' && !id.endsWith('_rune'))) continue;
          let used = 0,
            ms = 0,
            idle = 0,
            none = 0;
          for (let i = s.recent.length - 1; i >= 0 && !(s.recent[i].items[id] > 0); i--) {
            if (!s.recent[i].items[id]) {
              if (++none > 4) break;
              idle += s.recent[i].ms;
              continue;
            }
            ms += idle;
            idle = none = 0;
            if (used && s.recent[i].ms > SWITCH_MS) break;
            used -= s.recent[i].items[id];
            ms += s.recent[i].ms;
          }
          if (!used) continue;
          const held = previous.held[id] || 0;
          const end = s.last + (held * ms) / used;
          if (!first || end < first.end) first = { id, end, held };
        }
        if (!first) return null;
        const left = Math.max(0, first.held + ((p && p.skill === k && p.items[first.id]) || 0));
        const bank = Math.min(left, previous.banked[first.id] || 0);
        return {
          skill: k,
          title: title(k) + ': ' + itemName(first.id),
          verb: 'Runs out',
          ms: Math.max(0, first.end - Date.now()),
          note: whole(left) + ' left' + (bank ? ' (' + whole(bank) + ' in the bank)' : ''),
        };
      }

      function plus(a, b) {
        const out = Object.assign({}, a);
        addItems(out, b);
        return out;
      }

      let previous = null;
      let latest = '';
      const HERBS = ['guam', 'tarromin', 'toadflax', 'ranarr', 'kwuarm', 'snapdragon', 'torstol'].map(h => [
        'grimy_' + h,
        h === 'guam' ? 'guam_leaf' : h === 'ranarr' ? 'ranarr_weed' : h,
      ]);
      let cleaned = {},
        brewAt = 0;
      let told = null,
        toldAt = 0; // Skill in the status box

      function followStatus() {
        const d = doing(),
          xp = previous ? Object.keys(previous.xp) : [];
        let k =
          (d.skill && (xp.find(x => x === d.skill) || xp.find(x => x.startsWith(d.skill) || d.skill.startsWith(x)))) ||
          '';
        if (d.fight) {
          const news = Date.now() - lastFight > 30000 || told !== 'fight' || latest !== 'combat';
          latest = 'combat';
          lastFight = Date.now();
          told = 'fight';
          toldAt = lastFight;
          return news;
        }
        if (/^idle\b/i.test(d.what)) {
          const was = told;
          told = 'idle';
          lastFight = 0;
          return was === 'fight';
        }
        if (k === 'prayer' || (k === 'magic' && !/^(?:super\S*\s+)?(?:high\S*\s+)?(?:alch|enchant)/i.test(d.what)))
          k = '';
        if (k === told || !xp.length) return false;
        toldAt = told === null ? 0 : Date.now();
        told = k;
        if (FIGHT.has(k)) {
          lastFight = Date.now();
          return true;
        }
        if (!k) return false;
        latest = k;
        lastFight = 0;
        return true;
      }

      const justTold = () =>
        told && told !== 'fight' && told !== 'idle' && !FIGHT.has(told) && Date.now() - toldAt < 20000;
      let lastFight = 0;

      function skipFight(now) {
        for (const [k, s] of Object.entries(tracker.skills))
          if (k !== 'farming' && now - s.last > SWITCH_MS) s.last = 0;
        if (now - tracker.all.last > SWITCH_MS) tracker.all.last = 0;
        learnLive('');
        paint();
      }

      // Crops picked between two saves, and the seeds used up for them.
      function grownIn(before, current) {
        const out = {};
        for (const id in current.grown) {
          const n = (Number(current.grown[id]) || 0) - (Number(before.grown[id]) || 0);
          if (n > 0 && known(id)) out[id] = n;
        }
        for (const id in before.held)
          if (/_seed$/.test(id)) {
            const n = (current.held[id] || 0) - before.held[id];
            if (n < 0) out[id] = n;
          }
        return out;
      }

      function noteReached(before, gains, now, away) {
        for (const [k, d] of gains) {
          const short = XP_FOR[99] - before.xp[k];
          if (!(short > 0) || d < short) continue;
          tracker.reached[k] = Math.round(away ? now - away.idle - away.ms * (1 - short / d) : now);
          save();
        }
      }

      function poll() {
        const current = readGame();
        if (!current) return;
        const now = Date.now();
        const before = previous;
        previous = current;
        if (!before || before.no !== current.no) {
          for (const s of Object.values(tracker.skills)) s.last = 0;
          tracker.all.last = 0;
          stopCombat();
          told = null;
          learnLive('');
          paint();
          return;
        }

        const away = awayBetween(before.raw, current.raw);
        if (away)
          for (const s of [...Object.values(tracker.skills), ...Object.values(tracker.combat), tracker.all])
            if (s.last) s.last = Math.min(now, s.last + away.idle);
        garden =
          (inRaid(before) || inRaid(current) || (!!away && /^raid\b/i.test(away.label))) &&
          !Object.keys(grownIn(before, current)).length;
        const gains = [];
        for (const k in current.xp) {
          const d = current.xp[k] - (before.xp[k] || 0);
          if (d < 0) {
            stopCombat();
            for (const s of Object.values(tracker.skills)) s.last = 0;
            tracker.all.last = 0;
            learnLive('');
            paint();
            return;
          }
          if (d > 0 && before.xp[k] !== undefined) gains.push([k, d]);
        }
        noteReached(before, gains, now, away);
        // Fighting before or after the work that the report is about: apart from it.
        const work = away ? away.label.split(':')[0].trim().toLowerCase() : '',
          fought = /^(?:fighting|raid|cinder cave)$/.test(work);
        const raiding = inRaid(before) || inRaid(current);
        if (!away && !raiding && current.kills === before.kills && leapingFish(gains.map(g => g[0]))) {
          const strength = gains.filter(g => g[0] === 'strength');
          count(() => recordFight(strength, false, now));
          gains.splice(0, gains.length, ...gains.filter(g => g[0] !== 'strength'));
        } else if (
          away &&
          !fought &&
          gains.some(g => title(g[0]).toLowerCase() === work && !FIGHT.has(g[0])) &&
          gains.some(g => FIGHT.has(g[0]))
        ) {
          const own = g => !COMBAT.has(g[0]) || g[0] === work;
          const fight = gains.filter(g => !own(g));
          count(() => recordFight(fight, current.kills > before.kills, now, away));
          gains.splice(0, gains.length, ...gains.filter(own));
        } else if (
          current.kills > before.kills ||
          (fought && gains.some(g => COMBAT.has(g[0]))) ||
          gains.some(g => FIGHT.has(g[0]))
        ) {
          if (away) away.grown = grownIn(before, current);
          const plot = garden;
          count(() => {
            garden = plot;
            recordFight(gains, current.kills > before.kills, now, away, raiding);
          });
          if (!justTold() && told !== 'idle') lastFight = now;
          skipFight(now);
          return;
        }
        if (!gains.length) {
          learnLive('');
          paint();
          return;
        }
        gains.sort((a, b) => b[1] - a[1]);
        // After time away, the report says what you were training, whatever else came in more.
        const main = away ? gains.findIndex(g => title(g[0]).toLowerCase() === work) : 0;
        if (main > 0) gains.unshift(...gains.splice(main, 1));

        const items = {};
        if (before.hasBank && current.hasBank) {
          // Bought something and left at once: what the report says, not what the bank does.
          const told = away && away.bought ? away.net : null;
          for (const id of told
            ? Object.keys(told).filter(known)
            : new Set([...Object.keys(before.held), ...Object.keys(current.held)])) {
            const n =
              (told ? told[id] : (current.held[id] || 0) - (before.held[id] || 0)) -
              Math.max(0, (current.spoils[id] || 0) - (before.spoils[id] || 0));
            if (n) items[id] = n;
          }
        }
        // Crops picked in between are of Farming, and so are the seeds that went in.
        const crops =
          away && gains[0][0] !== 'farming' && gains.some(g => g[0] === 'farming') ? grownIn(before, current) : {};
        for (const id in crops) {
          items[id] = (items[id] || 0) - crops[id];
          if (!items[id]) delete items[id];
        }
        if (items.law_rune < 0 && !gains.some(g => g[0] === 'magic' || g[0] === 'runecraft'))
          for (const id in items) if (id.endsWith('_rune') && items[id] < 0) delete items[id];
        if (gains.some(g => g[0] === 'herblore')) {
          const herb = id => HERBS.some(h => h.includes(id));
          if (Object.keys(items).some(id => items[id] > 0 && id !== 'coins' && !herb(id))) brewAt = now;
          if (now - brewAt >= SWITCH_MS) cleaned = {};
          else
            for (const [grimy, clean] of HERBS) {
              const out = -(items[grimy] || 0),
                used = out - (items[clean] || 0),
                open = (cleaned[grimy] || 0) + out;
              if (out < 0 || used < 0 || !open) continue;
              const own = Math.min(used, open),
                put = (id, n) => {
                  if (n) items[id] = -n;
                  else delete items[id];
                };
              cleaned[grimy] = open - own;
              put(grimy, own);
              put(clean, used - own);
            }
        } else cleaned = {};
        let alched = {};
        const eaten = {},
          alching = items.nature_rune <= -ALCH_RUNES || (!!live && /^alch/i.test(live.key));
        const eat = () => {
          const gone = FOOD.filter(id => items[id] < 0),
            price = gone.reduce((a, id) => a - items[id] * VALUES[id] * BASES.sell.rate, 0);
          if ((alching || !COMBAT.has(gains[0][0])) && (items.coins || 0) >= Math.floor(price)) return;
          for (const id of gone) {
            eaten[id] = items[id];
            delete items[id];
          }
        };
        if (!alching) eat();
        if (gains.some(g => g[0] === 'magic')) {
          alched = takeAlched(items);
          const casts = Object.values(alched).reduce((a, n) => a + n, 0);
          if (casts && !(items.nature_rune < 0)) items.nature_rune = -ALCH_RUNES * casts;
        }
        if (!away && gains.length === 1 && gains[0][0] === 'magic' && !alching && !Object.keys(alched).length) {
          const thing = way =>
            Object.keys(items).some(id => id !== 'coins' && !id.endsWith('_rune') && items[id] * way > 0);
          if (told === 'fight' || (now - lastFight < SWITCH_MS && !(items.law_rune < 0)))
            count(() => recordFight(gains, false, now));
          if (now - lastFight < SWITCH_MS || !thing(1) || !thing(-1)) {
            skipFight(now);
            return;
          }
        }
        const bought = (items.coins || 0) < 0 && !(away && away.net);
        eat();
        const part = away ? partAway(away, ...gains[0]) : 0,
          plot = garden;
        count(() => {
          garden = plot;
          if (!bought) split(tracker.all, eaten, {});
          gains.forEach(([k, d], i) =>
            record(
              k,
              d,
              i === 0 && !bought ? items : k === 'farming' ? crops : {},
              now,
              tracker.skills,
              away,
              i === 0 ? part : 0,
            ),
          );
          if (!bought) {
            const s = tracker.skills[gains[0][0]];
            addItems((s.twice = s.twice || {}), madeAndAlched(alched));
          }
          recordAll(bought ? {} : items, bought ? {} : alched, now, away, part);
        });
        learnLive(bought || away ? '' : gains[0][0], gains[0][1], items, alched);
        latest = justTold() ? told : gains[0][0];

        const names = gains.map(g => g[0]);
        for (const [k, s] of Object.entries(tracker.skills)) {
          if (!s.last || names.includes(k) || k === 'farming' || now - s.last <= SWITCH_MS) continue;
          if (!COMBAT.has(k) || names.some(n => !COMBAT.has(n))) s.last = 0;
        }
        for (const s of Object.values(tracker.combat)) if (now - s.last > SWITCH_MS) s.last = 0;
        save();
        paint();
      }

      function rates(s) {
        if (!s) return null;
        const per = (ms, n) => (ms > 0 ? n / (ms / 3.6e6) : null),
          sum = (list, of) => list.reduce((a, r) => a + of(r), 0);
        const ms = sum(s.span, r => r.ms),
          paid = s.span.filter(r => !r.old),
          paidMs = sum(paid, r => r.ms);
        const avg = { xp: per(s.ms, s.timedXp), profit: per(s.ms - (s.profitFrom || 0), worth(s.timedItems)) };
        const now =
          ms > 0
            ? {
                xp: per(
                  ms,
                  sum(s.span, r => r.xp),
                ),
                profit:
                  per(
                    paidMs,
                    sum(paid, r => worth(r.items)),
                  ) ?? avg.profit,
              }
            : avg;
        return now.xp === null ? null : { now, avg };
      }

      // The same time as the profit per hour, for every item.
      function itemRate(s, id) {
        const paid = s.span.filter(r => !r.old),
          ms = paid.length ? paid.reduce((a, r) => a + r.ms, 0) : s.ms - (s.profitFrom || 0);
        const n =
          ms > 0
            ? (paid.length ? paid.reduce((a, r) => a + (r.items[id] || 0), 0) : s.timedItems[id] || 0) / (ms / 3.6e6)
            : 0;
        return !n ? '' : Math.abs(n) < 10 ? (n < 0 ? '−' : '') + Math.abs(n).toFixed(1) : short(n);
      }

      const whole = n => Math.round(n).toLocaleString('en-US');

      function short(n) {
        const a = Math.abs(n),
          sign = n < 0 ? '−' : '';
        if (a >= 1e6) return sign + (a / 1e6).toFixed(2) + 'M';
        if (a >= 1e4) return sign + (a / 1e3).toFixed(1) + 'k';
        return sign + Math.round(a).toLocaleString('en-US');
      }

      const signed = n => (Math.round(n) > 0 ? '+' : '') + short(n);

      function duration(hours) {
        if (!Number.isFinite(hours)) return '–';
        const min = Math.max(1, Math.ceil(hours * 60));
        if (min < 60) return min + ' min';
        const h = Math.floor(min / 60);
        if (h < 48) return h + 'h ' + (min % 60) + ' min';
        return Math.floor(h / 24).toLocaleString('en-US') + 'd ' + (h % 24) + 'h';
      }

      const title = k => k.charAt(0).toUpperCase() + k.slice(1);

      // ------------------------------------------------------------
      // Panel
      // ------------------------------------------------------------
      const host = document.createElement('div');
      host.id = 'idlevale-skilling-tracker';
      const shadow = host.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
<style>
:host { all: initial; }
* { box-sizing: border-box; }
.hidden { display: none !important; }
.ui { font: 500 14px/1.4 Montserrat, system-ui, sans-serif; color: #e6eaf2; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; min-height: 36px; padding: 0 12px; background: #262c37; border: 1px solid #3a4252; border-radius: 9px; font-weight: 600; }
button:hover { background: #303846; }
button:disabled { opacity: .45; cursor: default; }
button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid #f2c14e; outline-offset: 2px; }
.panel { position: fixed; z-index: 99998; width: min(380px, calc(100vw - 20px)); display: flex; flex-direction: column; background: #1c2029; border-radius: 16px; box-shadow: 0 6px 0 #0c0e13, 0 0 0 1px #2e3440; }
.head { display: flex; align-items: center; gap: 4px; padding: 10px 10px 0 16px; }
.head b { flex: 1; font-size: 18px; font-weight: 800; }
.x { width: 34px; padding: 0; }
.tabs { display: flex; gap: 2px; padding: 6px 10px; border-bottom: 2px solid #262c37; }
.tab { flex: 1 1 auto; background: none; border-color: transparent; padding: 0 6px; }
.tab.on { background: #262c37; }
.body { flex: 1 1 0; min-height: 0; overflow-y: auto; padding: 12px 14px 14px; scrollbar-width: thin; scrollbar-color: #59627a transparent; }
select, input { width: 100%; height: 38px; padding: 0 10px; background: #14181f; border: 1px solid #3a4252; border-radius: 9px; }
option { background: #14181f; color: #e6eaf2; }
.level { display: flex; justify-content: space-between; align-items: baseline; margin-top: 10px; }
.level b { font-size: 16px; font-weight: 800; }
.muted { color: #a7afbe; }
.bar { height: 6px; margin: 6px 0 10px; background: #14181f; border-radius: 3px; overflow: hidden; }
.bar i { display: block; height: 100%; width: 0; background: #6fd07e; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.stat { background: #262c37; border-radius: 9px; padding: 7px 10px; min-width: 0; }
.stat .muted { font-size: 13px; }
.stat .v { font-size: 19px; line-height: 1.3; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
.stat .s { color: #a7afbe; font-size: 12px; overflow-wrap: anywhere; }
.wide { margin-top: 6px; }
.up { color: #6fd07e; } .down { color: #f29b9b; }
.field { display: block; margin-top: 14px; }
.field > span:not(.clr-wrap), h3 { display: block; margin: 0 0 6px; font-size: 14px; font-weight: 700; }
h3 { margin-top: 16px; }
.clr-wrap { position: relative; display: block; }
.clr-wrap input { padding-right: 36px; }
.clr-x { position: absolute; right: 3px; top: 3px; min-height: 32px; width: 32px; padding: 0; background: none; border: 0; }
.row { display: flex; gap: 8px; align-items: center; width: 100%; padding: 4px 0; font-variant-numeric: tabular-nums; }
.row > :first-child { flex: 1; min-width: 0; text-align: left; overflow-wrap: anywhere; }
button.row { min-height: 32px; background: none; border: 0; padding: 4px 6px; margin: 0 -6px; width: calc(100% + 12px); font-weight: 500; }
button.row:hover { background: #262c37; }
.foot { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px; }
.foot button { flex: 1; }
.err { color: #f29b9b; font-size: 13px; margin-top: 4px; }
.add { display: grid; grid-template-columns: 1fr 106px; gap: 6px; }
#more #gear { position: relative; padding: 8px 36px 8px 10px; border: 1px solid #f2c14e; }
#gear .s { color: #e6eaf2; white-space: pre-line; }
#gearX { position: absolute; right: 4px; top: 4px; width: 28px; height: 28px; min-height: 0; padding: 6px; background: none; border: 0; color: #a7afbe; }
#gearBack { width: 100%; margin-top: 6px; color: #a7afbe; font-size: 13px; }
#gearX svg { width: 14px; height: 14px; display: block; }
.week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 8px; padding: 10px 10px 6px; background: #262c37; border-radius: 9px; }
.week span { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; min-height: 64px; }
.week i { width: 100%; background: #55a8ff; border-radius: 3px 3px 0 0; }
.week small { color: #a7afbe; font-size: 11px; }
.total { display: flex; justify-content: space-between; gap: 8px; font-variant-numeric: tabular-nums; }
.card { margin-top: 8px; background: #262c37; border: 1px solid #3a4252; border-radius: 10px; font-variant-numeric: tabular-nums; cursor: pointer; }
.card:not(.open):hover { background: #303846; }
.top:hover { background: none; }
.card.now { border-color: #6fd07e; }
.top { display: block; width: 100%; padding: 9px 11px 10px; background: none; border: 0; border-radius: 10px; font-weight: 500; text-align: left; }
.top > span { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.top .cn { font-size: 16px; font-weight: 800; }
.top .chev { width: 8px; height: 8px; margin: 0 3px 4px 0; border: solid #a7afbe; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.card.open .top .chev { margin-bottom: -4px; transform: rotate(225deg); }
.top .nums { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 16px; margin: 4px 0 7px; font-size: 13px; }
.nums > span { display: flex; justify-content: space-between; gap: 6px; white-space: nowrap; }
.nums b { font-weight: 700; }
.top .lvbar { position: relative; height: 18px; padding: 0 8px; background: #10141b; border-radius: 5px; overflow: hidden; color: #f4f7fb; font-size: 12px; line-height: 18px; font-weight: 700; }
.top .grow { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 6px; margin: 7px 0 0; font-size: 13px; white-space: nowrap; }
.top .grow b { margin-left: auto; }
.card.open .top .grow { display: none; }
.top .mark { display: block; margin: 3px 0 0; color: #8a93a6; font-size: 11.5px; }
.top .mark[hidden] { display: none; }
.lvbar i { position: absolute; left: 0; top: 0; bottom: 0; background: #2f7d49; }
.lvbar span { position: relative; }
#batch { padding: 0 11px 10px; font-size: 13px; }
#batchV { font-size: 15px; font-weight: 800; }
#batchT { color: #a7afbe; font-weight: 500; }
.card:not(.open) #batchL, .card:not(.open) #batchS { display: none; }
#more { padding: 0 11px 11px; }
#more > * { margin-top: 0; padding-top: 9px; border-top: 1px solid #3a4252; }
#more > * + * { margin-top: 9px; }
#more .row, #heads { display: grid; grid-template-columns: minmax(0, 1fr) 58px 58px 58px; gap: 6px; padding: 2px 0; font-size: 13px; text-align: right; }
#heads { margin-top: 7px; color: #a7afbe; font-size: 12px; }
#heads :first-child { text-align: left; }
#more .line { display: flex; justify-content: space-between; gap: 8px; }
#more .line b { font-weight: 700; }
#more .clr-wrap { margin-top: 6px; }
textarea { width: 100%; height: 110px; margin-top: 8px; padding: 8px 10px; background: #14181f; color: #e6eaf2; border: 1px solid #3a4252; border-radius: 9px; font: 12px/1.4 monospace; }
p { margin: 6px 0; color: #a7afbe; font-size: 13px; }
.msg { display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-top: 2px solid #262c37; }
.msg { background: #3b2128; border-top-color: #ff6b6b; color: #ffe3e3; }
.msg span { flex: 1; }
.msg button { min-height: 34px; padding: 0 16px; background: #14181f; border: 2px solid #ff6b6b; color: #ff8585; font-size: 15px; font-weight: 800; }
.msg button:hover { background: #ff6b6b; color: #14181f; }
</style>
<section class="ui panel hidden" id="panel" aria-label="XP Tracker">
  <div class="head"><b>XP Tracker</b><button class="x" id="close" aria-label="Close" title="Close">✕</button></div>
  <div class="tabs"><button class="tab on" id="tabTrack">Skills</button><button class="tab" id="tabPrices">Prices</button></div>
  <div class="body" id="track">
    <p id="none"></p>
    <div id="totals"><div class="total"><span class="muted">Total profit</span><b id="totalV"></b></div><div class="total" id="fight"><span class="muted">Combat</span><b id="fightV"></b></div></div>
    <div id="cards"></div>
    <h3>XP in the last 7 days</h3><div class="week" id="week"></div><p id="weekSum"></p>
    <div class="foot"><button id="resetAllProfit">Reset all profit</button><button id="resetAll">Reset all skills</button></div>
    <div id="park" class="hidden">
      <div id="batch"><div><span id="batchV"></span><span id="batchT"></span></div><div id="batchF"></div><div class="muted" id="batchL"></div><div class="muted" id="batchS"></div></div>
      <div id="more">
        <div><div class="line"><span class="muted">Total XP</span><b id="xp"></b></div><div class="line"><span class="muted">Average XP/h</span><b id="xphS"></b></div></div>
        <div><div class="line"><span class="muted" id="goalL"></span><b id="goal"></b></div><input type="text" id="goalIn" placeholder="A level, or XP such as 10m" autocomplete="off" aria-label="Goal: a level, or XP such as 10m">
        <div class="err hidden" id="goalErr">Enter a level from 2 to ${TOP_LEVEL}, or XP such as 500k or 10m.</div></div>
        <div id="itemsBox"><div class="line"><span class="muted">Profit per hour</span><b id="pph"></b></div><div class="line"><span class="muted">Total profit</span><b id="pphS"></b></div><div id="heads"><span>Item</span><span>Per hour</span><span>Amount</span><span>Profit</span></div><div id="items"></div></div>
        <div id="inLoot" class="muted">Kills, drops and supplies are in Loot.</div>
        <div class="stat hidden" id="gear"><button id="gearX" title="Don’t show this for this skill" aria-label="Don’t show this for this skill">✕</button><div class="muted">You own this but aren’t using it</div><div class="s" id="gearV"></div></div>
        <button id="gearBack" class="hidden">Show the gear you aren’t using</button>
        <div class="foot"><button id="resetProfit">Reset profit</button><button id="resetOne"></button><button id="resetFight">Reset all combat</button></div>
      </div>
    </div>
  </div>
  <div class="body hidden" id="prices">
    <label class="field" style="margin-top:0"><span>Value items as</span><select id="basis"></select></label>
    <p>Item values come from the IdleVale wiki (22 Dec 2026).</p>
    <label class="field"><span>What a life rune costs you</span><input type="text" id="runeIn" inputmode="decimal" autocomplete="off"></label>
    <div class="err hidden" id="runeErr">Enter a price of 0 or more.</div>
    <p id="runeHint" style="margin-top:8px"></p>
    <h3>Your own price for an item</h3>
    <div class="add"><input type="text" id="pName" list="names" placeholder="Item name" aria-label="Item name" autocomplete="off"><input type="text" id="pVal" inputmode="decimal" placeholder="Price" aria-label="Coins each" autocomplete="off"></div>
    <datalist id="names"></datalist>
    <div class="err hidden" id="pErr"></div>
    <div class="foot" style="margin-top:8px"><button id="pAdd">Save price</button></div>
    <div id="pList"></div>
    <h3>Something looks wrong?</h3>
    <button id="diag">Show item storage details</button>
    <textarea id="diagOut" class="hidden" readonly aria-label="Item storage details"></textarea>
  </div>
  <div class="msg hidden" id="msg" role="status"><span>Reset done.</span><button id="undo">Undo</button></div>
</section>`;
      document.body.appendChild(host);
      const $ = id => shadow.getElementById(id);

      for (const type of ['keydown', 'keyup', 'keypress']) {
        host.addEventListener(type, e => {
          const el = e.composedPath()[0];
          if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || '')) e.stopPropagation();
        });
      }

      // Adds a clear button to every text field.
      function makeClearable(input) {
        const wrap = document.createElement('span');
        wrap.className = 'clr-wrap';
        input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clr-x hidden';
        btn.textContent = '✕';
        btn.title = 'Clear';
        btn.setAttribute('aria-label', 'Clear');
        wrap.appendChild(btn);
        input.syncClear = () => btn.classList.toggle('hidden', !input.value);
        input.addEventListener('input', input.syncClear);
        btn.addEventListener('click', e => {
          e.preventDefault();
          input.value = '';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.focus();
        });
        input.syncClear();
      }

      shadow.querySelectorAll('input').forEach(makeClearable);

      const put = (id, text) => {
        const el = $(id);
        if (el.textContent !== text) el.textContent = text;
      };
      const tone = (id, n) => {
        $(id).className = n > 0 ? 'up' : n < 0 ? 'down' : '';
      };

      function span(text, cls) {
        const el = document.createElement('span');
        el.textContent = text;
        if (cls) el.className = cls;
        return el;
      }

      const signatures = {};

      function list(id, rows, build) {
        const sig = JSON.stringify(rows);
        if (signatures[id] === sig) return;
        signatures[id] = sig;
        $(id).replaceChildren(...rows.map(build));
      }

      // '' at the top level, and until there is an XP per hour.
      function finish(xp, perHour, ms) {
        if (!(xp >= 0) || !(perHour > 0) || ms === null || levelFor(xp) >= TOP_LEVEL) return '';
        const end = xp + (perHour * ms) / 3.6e6,
          level = levelFor(end);
        return (
          'You’ll finish at level ' +
          level +
          (level >= TOP_LEVEL
            ? ''
            : ', ' +
              Math.floor((100 * (end - XP_FOR[level])) / (XP_FOR[level + 1] - XP_FOR[level])) +
              '% to level ' +
              (level + 1))
        );
      }

      let goalFor = null;
      const cards = new Map();
      const quiet = {};
      const busy = s => !!s && !!s.last && Date.now() - s.last < SWITCH_MS;
      const lastOf = (a, c) => (c && (!a || c.seen > a.seen) ? c : a);

      function makeCard(k) {
        const el = document.createElement('div'),
          top = document.createElement('button'),
          part = {};
        const add = (to, name, tag = 'span') => {
          const e = document.createElement(tag);
          e.className = name;
          to.append(e);
          return (part[name] = e);
        };
        el.className = 'card';
        el.dataset.skill = k;
        const head = add(top, 'ch');
        add(head, 'cn', 'b').textContent = title(k);
        add(head, 'chev');
        const nums = add(top, 'nums');
        for (const [name, text] of [
          ['gain', 'Gained'],
          ['rate', 'XP/h'],
          ['left', 'XP left'],
          ['next', 'Level in'],
        ]) {
          const pair = document.createElement('span');
          pair.append(span(text, 'muted'));
          add(pair, name, 'b');
          nums.append(pair);
        }
        const bar = add(top, 'lvbar');
        for (const [name, tag] of [
          ['fill', 'i'],
          ['from', 'span'],
          ['done', 'span'],
          ['to', 'span'],
        ])
          add(bar, name, tag);
        add(top, 'mark').hidden = true;
        const grow = add(top, 'grow');
        add(grow, 'goalL').className = 'muted';
        add(grow, 'goalT', 'b');
        top.className = 'top';
        top.type = 'button';
        const own = e => !!e.target.closest('input, .clr-wrap, button:not(.top)');
        let held = false;
        el.addEventListener('pointerdown', e => {
          held = own(e);
        });
        el.addEventListener('click', e => {
          const skip = held || own(e);
          held = false;
          if (skip) return;
          tracker.view = tracker.view === k ? '' : k;
          save();
          paint();
        });
        el.append(top);
        return { el, top, part };
      }

      function reachedText(k) {
        const at = tracker.reached[k];
        if (!at) return '';
        const d = new Date(at),
          year = d.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' };
        return (
          'Level 99 reached ' +
          d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...year }) +
          ', ' +
          d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
        );
      }

      // How long a goal still takes, and when that is.
      function goalTime(left, r, when) {
        if (left <= 0) return 'Done';
        const hours = r && r.now.xp > 0 ? left / r.now.xp : 0;
        return hours
          ? duration(hours) + when(clockTime(Date.now() + hours * 3.6e6))
          : short(Math.ceil(left)) + ' XP left';
      }

      const write = (el, text) => {
        if (el.textContent !== text) el.textContent = text;
      };

      function paintCards(p, withLive, b) {
        const c = tracker.combat,
          fighting = latest === 'combat',
          order = [...COMBAT];
        const keys = new Set([...Object.keys(tracker.skills), ...order.filter(k => c[k])]);
        for (const k of [fighting ? '' : latest, b ? b.skill : '']) if (k && previous.xp[k] !== undefined) keys.add(k);
        const seen = k => Math.max(tracker.skills[k] ? tracker.skills[k].seen : 0, c[k] ? c[k].seen : 0);
        const first = k => (fighting ? busy(c[k]) : k === latest);
        const now = k =>
          told !== 'idle' && (fighting ? busy(c[k]) : k === latest && (told === k || busy(tracker.skills[k])));
        const place = k => (order.includes(k) ? order.indexOf(k) : -1);
        const sorted = [...keys].sort(
          (x, y) => first(y) - first(x) || (first(x) ? 0 : seen(y) - seen(x)) || place(x) - place(y),
        );

        for (const [k, card] of cards)
          if (!keys.has(k)) {
            $('park').append(...card.el.querySelectorAll('#more, #batch'));
            card.el.remove();
            cards.delete(k);
          }
        for (const k of sorted) {
          if (!cards.has(k)) cards.set(k, makeCard(k));
          const { el, top, part } = cards.get(k),
            s = withLive(k),
            r = rates(lastOf(s, c[k])),
            open = tracker.view === k;
          const xp = (previous.xp[k] || 0) + (p && p.skill === k ? p.xp : 0),
            level = levelFor(xp),
            from = XP_FOR[level],
            to = XP_FOR[level + 1];
          const maxed = level >= TOP_LEVEL,
            done = maxed ? 100 : (100 * (xp - from)) / (to - from);
          write(part.gain, short((s ? s.xp : 0) + (c[k] ? c[k].xp : 0)));
          write(part.rate, r ? short(r.now.xp) : now(k) && k !== 'farming' ? 'Measuring…' : '–');
          write(part.left, maxed ? '–' : short(Math.ceil(to - xp)));
          write(part.next, maxed ? 'Maxed' : r && r.now.xp > 0 ? duration((to - xp) / r.now.xp) : '–');
          write(part.from, String(level));
          write(part.done, maxed ? 'Maxed' : Math.floor(done) + '%');
          write(part.to, maxed ? '' : String(level + 1));
          part.fill.style.width = done.toFixed(1) + '%';
          const mark = level > 98 ? reachedText(k) : '',
            goal = parseGoal(tracker.goals[k]);
          part.mark.hidden = !mark;
          write(part.mark, mark);
          part.grow.classList.toggle('hidden', !goal);
          if (goal) {
            write(part.goalL, goal.level ? 'Goal Level: ' + goal.level : 'Goal: ' + short(goal.xp) + ' XP');
            write(
              part.goalT,
              goalTime(goal.xp - xp, r, at => ' (est ' + at + ')'),
            );
          }
          el.classList.toggle('now', now(k));
          el.classList.toggle('open', open);
          top.setAttribute('aria-expanded', String(open));
        }
        // Moving a card would take the cursor out of its goal field.
        const box = $('cards'),
          typing =
            shadow.activeElement && box.contains(shadow.activeElement) && shadow.activeElement.tagName === 'INPUT';
        const want = sorted.map(k => cards.get(k).el),
          have = [...box.children];
        if (want.some(e => e.parentNode !== box) || (!typing && want.some((e, i) => e !== have[i]))) {
          if (typing) box.append(...want.filter(e => e.parentNode !== box));
          else box.append(...want);
        }
        const put1 = (el, k) => {
          const to = k && cards.has(k) ? cards.get(k).el : $('park');
          if (el.parentNode !== to) to.append(el);
        };
        put1($('batch'), b ? b.skill : '');
        put1($('more'), tracker.view);
        if ($('batch').parentNode === $('more').parentNode && $('more').nextSibling === $('batch'))
          $('more').before($('batch'));

        put('none', keys.size ? '' : 'Skills show up here as you train them.');
        $('none').classList.toggle('hidden', keys.size > 0);
        $('totals').classList.toggle('hidden', !keys.size);
        const profit = sorted.reduce((a, k) => {
            const s = tracker.skills[k];
            if (!s) return a;
            const live = p && p.skill === k && quiet[k] !== s.last ? worth(madeAndAlched(p.alched)) : 0;
            return a + worth(withLive(k).items) - worth(s.twice || {}) - live;
          }, 0),
          rf = rates(c.all);
        put('totalV', signed(profit));
        tone('totalV', Math.round(profit));
        $('fight').classList.toggle('hidden', !fighting);
        put('fightV', rf ? short(rf.now.xp) + ' XP/h' : 'Measuring…');
        return keys.size;
      }

      // What the open card shows below its numbers.
      function paintMore(k, p, s) {
        const c = tracker.combat[k],
          r = rates(lastOf(s, c)),
          xp = (previous.xp[k] || 0) + (p && p.skill === k ? p.xp : 0);
        put('xp', whole(Math.floor(xp)));
        put('xphS', r ? short(r.avg.xp) : '–');

        const text = tracker.goals[k] || '',
          goal = parseGoal(text),
          left = goal ? goal.xp - xp : 0;
        put('goalL', goal ? 'Goal: ' + (goal.level ? 'level ' + goal.level : short(goal.xp) + ' XP') : 'Goal');
        put('goal', !goal ? '' : goalTime(left, r, at => ', about ' + at));
        $('goalErr').classList.toggle('hidden', !text || !!goal);
        if (goalFor !== k) {
          goalFor = k;
          $('goalIn').value = text;
          $('goalIn').syncClear();
        }

        const rs = rates(s);
        $('itemsBox').classList.toggle('hidden', !s);
        $('inLoot').classList.toggle('hidden', !c);
        const perHour = rs ? rs.now.profit : null;
        put('pph', perHour === null ? '–' : signed(perHour));
        tone('pph', Math.round(perHour || 0));
        put('pphS', s ? signed(worth(s.items)) : '–');
        const items = s
          ? Object.entries(s.items)
              .map(([id, n]) => [id, n, n * priceOf(id, n)])
              .filter(i => i[2])
              .sort((a, b) => Math.abs(b[2]) - Math.abs(a[2]))
          : [];
        const rows = items
          .slice(0, 12)
          .map(([id, n, v]) => [itemName(id), signed(n), signed(v), v < 0 ? 'down' : 'up', itemRate(s, id)]);
        $('heads').classList.toggle('hidden', !rows.length);
        list('items', rows, ([name, n, v, cls, rate]) => {
          const row = document.createElement('div');
          row.className = 'row';
          row.append(span(name), span(rate), span(n, 'muted'), span(v, cls));
          return row;
        });

        const tip = lastRaw ? unused(k, lastRaw) : null,
          away = !!tracker.noGear[k];
        $('gear').classList.toggle('hidden', !tip || away);
        $('gearBack').classList.toggle('hidden', !tip || !away);
        if (tip) put('gearV', tip.join('\n'));
        $('resetProfit').classList.toggle('hidden', !s);
        $('resetProfit').disabled = !s || !Object.keys(s.items).length;
        put('resetOne', 'Reset ' + title(k));
        $('resetOne').disabled = !s && !c;
        $('resetFight').classList.toggle('hidden', !c);
      }

      function paint() {
        if (!tracker.open) return;
        if (!previous) {
          put('none', 'Waiting for the game…');
          $('totals').classList.add('hidden');
          return;
        }
        const p = pending(),
          b = supplies(p);
        const withLive = key => {
          const o = tracker.skills[key];
          return o && p && p.skill === key
            ? { ...o, xp: o.xp + p.xp, items: quiet[key] === o.last ? o.items : plus(o.items, p.items) }
            : o;
        };
        if (b) {
          put('batchL', b.title);
          put('batchV', b.ms === null ? 'Timing…' : b.verb + ' in ' + duration(b.ms / 3.6e6));
          const pace = rates(withLive(b.skill));
          put(
            'batchF',
            finish(previous.xp[b.skill] + (p && p.skill === b.skill ? p.xp : 0), pace && pace.now.xp, b.ms),
          );
          put('batchS', b.note);
          put(
            'batchT',
            b.ms === null
              ? ''
              : ' · around ' +
                  new Date(Date.now() + b.ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
          );
        }
        const some = paintCards(p, withLive, b);
        if (cards.has(tracker.view)) paintMore(tracker.view, p, withLive(tracker.view));

        weekBars(
          $('week'),
          tracker.days,
          'x',
          d =>
            whole(d.x || 0) +
            ' XP' +
            Object.entries(d.by || {})
              .sort((a, b) => b[1] - a[1])
              .slice(0, 6)
              .map(
                ([k, n]) =>
                  '\n' +
                  title(k) +
                  ': ' +
                  whole(n) +
                  (k === 'combat'
                    ? Object.entries(d.fight || {})
                        .sort((a, b) => b[1] - a[1])
                        .map(([f, m]) => '\n    ' + title(f) + ': ' + whole(m))
                        .join('')
                    : ''),
              )
              .join(''),
        );
        const beforeXp = weekSum(tracker.days, 'x', 7);
        put(
          'weekSum',
          short(weekSum(tracker.days, 'x', 0)) +
            ' XP.' +
            (beforeXp ? ' The 7 days before: ' + short(beforeXp) + ' XP.' : ''),
        );
        $('resetAll').disabled = !some;
        $('resetAllProfit').disabled = !Object.values(tracker.skills).some(s => Object.keys(s.items).length);
      }

      // ------------------------------------------------------------
      // Controls
      // ------------------------------------------------------------
      $('goalIn').addEventListener('input', () => {
        const k = tracker.view,
          text = $('goalIn').value.trim();
        if (!k) return;
        if (text) tracker.goals[k] = text;
        else delete tracker.goals[k];
        save();
        paint();
      });

      // Profit starts over, XP and its clock go on.
      function dropProfit(k) {
        const s = tracker.skills[k],
          p = pending();
        if (!s) return;
        s.items = {};
        s.timedItems = {};
        s.twice = {};
        s.profitFrom = s.ms;
        for (const r of s.span) r.old = true;
        if (s.last || (p && p.skill === k)) quiet[k] = s.last;
      }

      $('resetProfit').addEventListener('click', () => reset(() => dropProfit(tracker.view)));
      $('resetAllProfit').addEventListener('click', () => reset(() => Object.keys(tracker.skills).forEach(dropProfit)));

      let undoState = null,
        undoTimer = 0;

      function reset(change) {
        undoState = JSON.stringify([tracker.skills, tracker.all, tracker.combat]);
        since = [];
        change();
        trimTwice();
        save();
        paint();
        $('msg').classList.remove('hidden');
        clearTimeout(undoTimer);
        undoTimer = setTimeout(() => {
          undoState = since = null;
          $('msg').classList.add('hidden');
        }, UNDO_MS);
      }

      $('resetOne').addEventListener('click', () =>
        reset(() => {
          const k = tracker.view,
            c = tracker.combat;
          delete tracker.skills[k];
          if (!c[k]) return;
          if (c.all) c.all.xp = Math.max(0, c.all.xp - c[k].xp);
          delete c[k];
          if (Object.keys(c).every(x => x === 'all')) tracker.combat = {};
        }),
      );
      $('resetFight').addEventListener('click', () =>
        reset(() => {
          tracker.combat = {};
        }),
      );
      $('resetAll').addEventListener('click', () =>
        reset(() => {
          tracker.skills = {};
          tracker.all = newTotal();
          tracker.combat = {};
        }),
      );
      $('undo').addEventListener('click', () => {
        for (const k in quiet) delete quiet[k];
        if (undoState) {
          const missed = since,
            was = latest;
          since = null;
          [tracker.skills, tracker.all, tracker.combat] = JSON.parse(undoState);
          again = true;
          try {
            for (const fn of missed) fn();
          } finally {
            again = false;
          }
          latest = was;
        }
        undoState = null;
        clearTimeout(undoTimer);
        $('msg').classList.add('hidden');
        save();
        paint();
      });

      $('gearX').addEventListener('click', () => {
        tracker.noGear[tracker.view] = true;
        save();
        paint();
      });
      $('gearBack').addEventListener('click', () => {
        delete tracker.noGear[tracker.view];
        save();
        paint();
      });

      function tab(to) {
        for (const [id, button] of [
          ['track', 'tabTrack'],
          ['prices', 'tabPrices'],
        ]) {
          $(id).classList.toggle('hidden', id !== to);
          $(button).classList.toggle('on', id === to);
        }
        if (to === 'prices' && !$('names').childElementCount) {
          $('names').replaceChildren(
            ...Object.keys(VALUES)
              .filter(id => id !== 'coins')
              .map(id => new Option(itemName(id)))
              .sort((a, b) => a.value.localeCompare(b.value)),
          );
        }
      }

      $('tabTrack').addEventListener('click', () => tab('track'));
      $('tabPrices').addEventListener('click', () => tab('prices'));

      $('basis').replaceChildren(...Object.entries(BASES).map(([k, b]) => new Option(b.label, k)));
      $('basis').value = tracker.basis;

      // Shows the current rune price in the options.
      function paintRune() {
        const runes = Math.round(ALCH_RUNES * runeCost());
        $('basis').querySelector('[value=alch]').textContent =
          'Alch (70% of value, ' + (runes ? 'less ' + whole(runes) + ' for runes)' : 'runes are free)');
        const usual = tracker.prices.nature_rune ?? shopRune();
        $('runeIn').placeholder = String(usual);
        put(
          'runeHint',
          'For every life rune you use, and 10 for each alch. Empty means ' +
            usual +
            (tracker.prices.nature_rune === undefined ? ', Herbert’s price.' : ', your own price for it below.') +
            ' Enter 0 if you make your own.',
        );
      }

      $('basis').addEventListener('change', () => {
        tracker.basis = $('basis').value;
        save();
        paintRune();
        paint();
      });
      $('runeIn').value = tracker.runeCost ?? '';
      $('runeIn').syncClear();
      $('runeIn').addEventListener('input', () => {
        const text = $('runeIn').value.replace(/[,\s]/g, ''),
          good = !text || /^\d*\.?\d+$|^\d+\.$/.test(text);
        $('runeErr').classList.toggle('hidden', good);
        if (!good) return;
        tracker.runeCost = text ? Number(text) : null;
        save();
        paintRune();
        paint();
      });

      const canon = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');

      function paintPrices() {
        paintRune();
        const rows = Object.entries(tracker.prices).map(([id, p]) => [id, itemName(id), whole(p)]);
        list('pList', rows, ([id, name, p]) => {
          const row = document.createElement('div');
          row.className = 'row';
          const del = document.createElement('button');
          del.textContent = 'Remove';
          del.setAttribute('aria-label', 'Remove price for ' + name);
          del.addEventListener('click', () => {
            delete tracker.prices[id];
            save();
            paintPrices();
            paint();
          });
          row.append(span(name), span(p), del);
          return row;
        });
      }

      function addPrice() {
        const name = canon($('pName').value);
        const id = Object.keys(VALUES).find(i => i !== 'coins' && (canon(itemName(i)) === name || canon(i) === name));
        const text = $('pVal').value.replace(/[,\s]/g, '');
        const bad = !id
          ? 'Pick an item from the list.'
          : !/^\d+(\.\d+)?$/.test(text)
            ? 'Enter a price of 0 or more.'
            : '';
        $('pErr').textContent = bad;
        $('pErr').classList.toggle('hidden', !bad);
        if (bad) return;
        tracker.prices[id] = Number(text);
        for (const f of ['pName', 'pVal']) {
          $(f).value = '';
          $(f).syncClear();
        }
        save();
        paintPrices();
        paint();
      }

      $('pAdd').addEventListener('click', addPrice);
      for (const f of ['pName', 'pVal'])
        $(f).addEventListener('keydown', e => {
          if (e.key === 'Enter') addPrice();
        });
      paintPrices();

      $('diag').addEventListener('click', () => {
        const lines = ['XP Tracker, item storage'];
        try {
          const data = gameSave() || {};
          for (const k of ['bag', 'pack', 'belt', 'eq', 'ammo', 'pouch', 'coalBag', 'farm', 'bank']) {
            lines.push(k + ': ' + String(JSON.stringify(data[k])).slice(0, k === 'bank' ? 200 : 500));
          }
          lines.push('c: ' + Object.keys(data.c || {}).join(', '));
        } catch (e) {
          lines.push('Could not read the save.');
        }
        $('diagOut').value = lines.join('\n');
        $('diagOut').classList.remove('hidden');
        $('diagOut').focus();
        $('diagOut').select();
      });

      // ------------------------------------------------------------
      // Game bar button
      // ------------------------------------------------------------

      // Rune stone with a clock on it, drawn flat in the same style as the game's bar icons.
      const DOCK_ICON =
        '<svg class="dock-e" viewBox="0 0 96 96" width="96" height="96" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
        '<linearGradient id="ivs-rune-stone" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#e2dac7"/>' +
        '<stop offset="1" stop-color="#c4b89f"/>' +
        '</linearGradient>' +
        '<linearGradient id="ivs-rune-sign" gradientUnits="userSpaceOnUse" x1="24" y1="22" x2="66" y2="70">' +
        '<stop offset="0" stop-color="#6d76e8"/>' +
        '<stop offset=".55" stop-color="#2a35c4"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<path d="M48 4C81.9 4 92 14.1 92 48S81.9 92 48 92S4 81.9 4 48S14.1 4 48 4z" fill="#84785f"/>' +
        '<path d="M47 4.0C79.0 4.0 88.6 13.6 88.6 45.6S79.0 87.2 47 87.2S5.399999999999999 77.6 5.399999999999999 45.6S15.0 4.0 47 4.0z" fill="#e9e2d0"/>' +
        '<path d="M47.6 5.600000000000001C79.0 5.600000000000001 88.4 15.0 88.4 46.4S79.0 87.19999999999999 47.6 87.19999999999999S6.800000000000004 77.8 6.800000000000004 46.4S16.2 5.600000000000001 47.6 5.600000000000001z" fill="url(#ivs-rune-stone)"/>' +
        '<g transform="translate(-3.4 -4.6) scale(1.06)">' +
        '<path d="M76.9 41.9A29.5 29.5 0 1 1 60.9 21.5L56.8 30.0A20 20 0 1 0 67.6 43.8z" fill="url(#ivs-rune-sign)"/>' +
        '<path d="M54.3 34.4L69.6 34.5L62.8 16.3z" fill="url(#ivs-rune-sign)"/>' +
        '<path transform="rotate(0 48 48)" d="M44.25 49.5L45.0 32H51.0L51.75 49.5z" fill="url(#ivs-rune-sign)"/>' +
        '<path transform="rotate(118 48 48)" d="M44.25 49.5L45.0 35H51.0L51.75 49.5z" fill="url(#ivs-rune-sign)"/>' +
        '<circle cx="48" cy="48" r="5" fill="url(#ivs-rune-sign)"/>' +
        '</g>' +
        '</svg>';
      const win = addWindow({
        label: 'Skilling Tracker',
        name: 'XP Tracker',
        title: 'XP Tracker',
        mark: 'data-ivs',
        el: $('panel'),
        icon(old) {
          const holder = document.createElement('span');
          holder.innerHTML = DOCK_ICON;
          const svg = holder.firstChild;
          if (old && old.className && typeof old.className === 'string') svg.setAttribute('class', old.className);
          return svg;
        },
        show(on) {
          tracker.open = on;
          $('panel').classList.toggle('hidden', !on);
          save();
          paint();
        },
      });
      $('close').addEventListener('click', () => win.set(false));

      // ------------------------------------------------------------
      // Start
      // ------------------------------------------------------------
      tracker.open = false;
      stepLive();
      poll();
      setInterval(() => {
        const a = stepLive(),
          b = followStatus();
        if (a || b) paint();
        poll();
      }, POLL_MS);
      onLast(poll);
      setInterval(paint, 1000);
    },
  });

  // ------------------------------------------------------------
  // Style
  // ------------------------------------------------------------
  PARTS.push({
    id: 'ui',
    name: 'Style',
    old: 'IdleVale UI & Chat',
    host: 'idlevale-ui-chat',
    keys: ['idlevale-ui-chat-v1', 'idlevale-ui-chat-log-v1'],
    solo: ['idlevale-ui-chat-log-v1'],
    marks: '[data-ivu-tab], .ivu-log',
    run({
      onStop,
      gameSave,
      saveNo,
      awayBetween,
      arriving,
      countItems,
      onLast,
      onChat,
      newCount,
      saveCopy,
      backups,
      addWindow,
      alerts,
      alarm,
      canCall,
      localStorage,
      console,
      setInterval,
      setTimeout,
      clearTimeout,
      requestAnimationFrame,
      MutationObserver,
      ResizeObserver,
      onWindow,
      onDocument,
    }) {
      const STORE_KEY = 'idlevale-ui-chat-v1'; // Settings
      const LOG_KEY = 'idlevale-ui-chat-log-v1'; // Lines of the added chat tabs
      const LOG_MAX = 50; // Lines kept per tab
      const HOST_ID = 'idlevale-ui-chat';
      const UNDO_MS = 8000;
      const BASE = '#1c2029'; // The game's own panel color
      const EDGE = 10; // Margin around panels
      const PHONE = '(max-width: 700px)';

      // Every part of the screen that can be hidden or moved.
      const PARTS = {
        status: { name: 'Status box', sel: '#status', hud: true, fixed: true },
        top: { name: 'Top bar', sel: '#top-c', hud: true },
        map: { name: 'Minimap', sel: '#mini', hud: true },
        chunk: { name: 'Next chunk', sel: '#chip', hud: true },
        chat: { name: 'Chat', sel: '#chat' },
        bar: { name: 'Bottom bar', sel: '#dock' },
        score: { name: 'Raid points', sel: '#idlevale-aio-raid-points' }, // Drawn by the Loot Tracker
      };
      const LINES = {
        left: ['Items left and warnings', '#status > .st-row > div > :not(b)'],
        hp: ['Health', '#status > .st-hp'],
        lvl: ['Level bar', '#status > .st-xp'],
        rate: ['XP per hour', '#status > .st-xp2'],
        luck: ['Luck and players online', '#status > .pot-chip'],
        boost: ['Boosts and timers', '#status > .tiny:not(.st-xp2):not(.pot-chip)'],
        pack: ['Backpack and notes', '#status > .small.dim'],
      };
      // Boxes that let clicks through, and what stays clickable in them.
      const THRU = {
        status: ['#status', 'button, a, input, [data-act]', 'Its buttons still work.'],
        top: ['#top-c, #top-r', '#top-r button, #top-r a, #top-r input, #top-r [data-act]', 'Its buttons still work.'],
        chunk: ['#chip, #chip *', '', 'This whole box is one button, so it won’t open the map while this is on.'],
        chat: [
          '#chat',
          'button, a, input, .chat-b [data-act], .chat-ov, .chat-ov *, #notice *, #cmd-pop, #cmd-pop *',
          'Tabs, names, buttons and scrolling still work.',
        ],
      };
      const HUD = Object.keys(PARTS).filter(k => PARTS[k].hud);
      const el = key => document.querySelector(PARTS[key].sel);
      const present = key =>
        key === 'score'
          ? !!el(key) && alerts().raidPoints !== false
          : key !== 'chunk' || !!(el(key) && el(key).getBoundingClientRect().width);

      // Outside a raid there is no score, so the editor asks for an example.
      function exampleScore(on) {
        const e = el('score');
        if (!e) return;
        e.toggleAttribute('data-example', on);
        e.dispatchEvent(new Event('ivt-score'));
      }

      // ------------------------------------------------------------
      // Layouts
      // ------------------------------------------------------------
      const plainFont = () => ({ f: '', s: 0, w: 0, o: true, c: {} });
      const fontName = t =>
        String(t)
          .replace(/[^\p{L}\p{N} ._-]/gu, '')
          .replace(/ +/g, ' ')
          .trim()
          .slice(0, 50);
      const INKS = {
        pub: ['Player messages', '#7fb8ff'],
        who: ['Player names', '#ffffff'],
        pm: ['Private messages', '#44e5e7'],
        help: ['Help', '#c9b6ff'],
        drop: ['Your drops', '#f4d6a0'],
        others: ['Other players’ drops', '#f2c14e'],
        lvl: ['Level-ups', '#b9db7e'],
        big: ['Raids and big moments', '#f2c14e'],
        own: ['Your other activity', '#f4ead5'],
        ts: ['Timestamps', '#a8977a'],
      };
      const blank = name => ({
        font: plainFont(),
        name,
        pos: {},
        hide: [],
        off: [],
        order: [],
        vertical: false,
        size: 0,
        names: true,
        chat: null,
        lines: [],
        look: {},
        thru: [],
        win: {},
      });
      const copy = o => JSON.parse(JSON.stringify(o));
      const num = (n, min, max, or) =>
        Number.isFinite(Number(n)) && n !== null ? Math.min(max, Math.max(min, Math.round(Number(n)))) : or;
      const words = a => (Array.isArray(a) ? [...new Set(a.filter(s => typeof s === 'string' && s.length < 60))] : []);

      // Validates saved data and backup files.
      function clean(raw) {
        const l = blank(String((raw && raw.name) || 'Layout').slice(0, 30));
        if (!raw || typeof raw !== 'object') return l;
        l.hide = words(raw.hide).filter(k => PARTS[k]);
        l.off = words(raw.off).filter(k => k !== 'Style');
        l.order = words(raw.order);
        l.lines = words(raw.lines).filter(k => LINES[k]);
        l.thru = words(raw.thru).filter(k => Object.hasOwn(THRU, k));
        l.vertical = raw.vertical === true;
        l.names = raw.names !== false;
        for (const k in PARTS) {
          const o = raw.look && raw.look[k];
          if (!o || typeof o !== 'object') continue;
          const c = /^#[0-9a-f]{6}$/i.test(o.c) ? o.c.toLowerCase() : '',
            a = Number.isFinite(o.a) ? num(o.a, 0, 100, 0) : null;
          if (c || a !== null) l.look[k] = { c, a };
        }
        if (raw.font && typeof raw.font === 'object') {
          const o = raw.font,
            c = o.c && typeof o.c === 'object' ? o.c : {};
          l.font = {
            f: typeof o.f === 'string' ? fontName(o.f) : '',
            s: o.s ? num(o.s, 10, 28, 0) : 0,
            w: [400, 700, 900].includes(o.w) ? o.w : 0,
            o: o.o !== false,
            c: {},
          };
          for (const k in INKS) if (/^#[0-9a-f]{6}$/i.test(c[k])) l.font.c[k] = c[k].toLowerCase();
        }
        for (const k of [
          'own',
          'game',
          ...Object.keys(raw.win && typeof raw.win === 'object' ? raw.win : {}).filter(k => /^x\d{1,4}$/.test(k)),
        ]) {
          const o = raw.win && raw.win[k],
            w = {};
          if (!o || typeof o !== 'object') continue;
          if (/^#[0-9a-f]{6}$/i.test(o.c)) w.c = o.c.toLowerCase();
          for (const [f, min, max] of [
            ['a', 1, 100],
            ['r', 0, 30],
            ['z', 80, 130],
            ['h', k.charAt(0) === 'x' ? 60 : 300, 3000],
          ])
            if (Number.isFinite(o[f])) w[f] = num(o[f], min, max, min);
          if (Object.keys(w).length) l.win[k] = w;
        }
        l.size = raw.size ? num(raw.size, 44, 90, 0) : 0;
        if (raw.chat && typeof raw.chat === 'object')
          l.chat = { w: num(raw.chat.w, 300, 1200, 400), h: num(raw.chat.h, 60, 900, 250) };
        for (const k in PARTS) {
          const p = raw.pos && raw.pos[k];
          if (!p || typeof p !== 'object') continue;
          l.pos[k] = {
            h: ['l', 'r', 'c'].includes(p.h) ? p.h : 'l',
            x: num(p.x, 0, 9999, EDGE),
            v: ['t', 'b', 'c'].includes(p.v) ? p.v : 't',
            y: num(p.y, 0, 9999, EDGE),
            w: num(p.w, 0, 4000, 0),
            t: num(p.t, 0, 4000, 0),
          };
          const parked =
            k === 'bar' && l.vertical && l.pos.bar.h === 'r' && l.pos.bar.x === EDGE && l.pos.bar.v === 'c';
          if (p.home === true || parked || (raw.auto === true && PARTS[k].hud)) l.pos[k].home = true;
        }
        return l;
      }

      const chatDefaults = () => ({
        drops: true,
        you: true,
        combine: true,
        gap: 5,
        full: true,
        others: false,
        news: false,
        words: [],
        marks: [],
      });

      function cleanChat(raw) {
        const c = chatDefaults();
        if (!raw || typeof raw !== 'object') return c;
        for (const k in c) if (typeof c[k] === 'boolean' && typeof raw[k] === 'boolean') c[k] = raw[k];
        c.gap = num(raw.gap, 1, 60, 5);
        for (const k of ['words', 'marks'])
          c[k] = words(raw[k])
            .map(w => w.trim().toLowerCase())
            .filter(Boolean)
            .slice(0, 100);
        return c;
      }

      // A hotkey is a letter, number, symbol or F-key, with or without Shift.
      const KEY_OK = /^(shift\+)?([^\s]|F([1-46-9]|10))$/u;

      function cleanKeys(raw) {
        const out = {};
        if (raw && typeof raw === 'object')
          for (const k of Object.keys(raw).slice(0, 60)) {
            if (
              k.length < 60 &&
              k !== '__proto__' &&
              (raw[k] === '' || (typeof raw[k] === 'string' && KEY_OK.test(raw[k])))
            )
              out[k] = raw[k];
          }
        return out;
      }

      function fresh() {
        const boss = blank('Bossing');
        boss.hide = ['map', 'chunk', 'top'];
        boss.off = ['skills', 'perks', 'map', 'collection'];
        return { layouts: [blank('AFK'), boss], active: 0, chat: chatDefaults(), keys: {}, others: {}, v: 3 }; // -1 is the original game
      }

      function cleanAll(raw) {
        const s = fresh();
        if (raw && Array.isArray(raw.layouts) && raw.layouts.length) {
          s.layouts = raw.layouts.slice(0, 20).map(clean);
          if (!(raw.v >= 2))
            for (const l of s.layouts) if (l.hide.includes('map') && !l.hide.includes('chunk')) l.hide.push('chunk');
          s.active = num(raw.active, -1, s.layouts.length - 1, 0);
        }
        s.chat = cleanChat(raw && raw.chat);
        if (raw && !(raw.v >= 3) && s.chat.gap === 1) s.chat.gap = 5;
        s.keys = cleanKeys(raw && raw.keys);
        s.others = cleanOthers(raw && raw.others);
        return s;
      }

      let store = fresh();
      try {
        store = cleanAll(JSON.parse(localStorage.getItem(STORE_KEY)));
      } catch (e) {}
      const save = () => {
        try {
          localStorage.setItem(STORE_KEY, JSON.stringify(store));
        } catch (e) {}
      };

      const ORIGINAL = Object.freeze(blank('Original game'));
      const now = () => store.layouts[store.active] || ORIGINAL;
      const locked = () => store.active < 0;

      let open = false,
        editing = false,
        picking = false;

      // ------------------------------------------------------------
      // Bar buttons
      // ------------------------------------------------------------
      const SHOWN = { 'Skilling Tracker': 'XP Tracker' };
      const keyOf = b => b.dataset.v || b.getAttribute('aria-label') || b.textContent.trim();
      const pick = key => (/^[a-z]/.test(key) ? '[data-v=' : '[aria-label=') + JSON.stringify(key) + ']';
      let known = [];

      function buttons() {
        const bar = el('bar');
        const found = bar
          ? [...bar.querySelectorAll('.dock-b')].map(b => ({
              key: keyOf(b),
              name: SHOWN[b.getAttribute('aria-label')] || b.getAttribute('aria-label') || keyOf(b),
              b,
            }))
          : [];
        if (found.length) known = found;
        const order = now().order;
        const at = k => {
          const i = order.indexOf(k);
          return i >= 0 ? i : order.length ? 50 : k === 'more' ? 3 : k === 'Style' ? 2 : /^[a-z]/.test(k) ? 0 : 1;
        };
        return known
          .map((b, i) => [b, at(b.key), i])
          .sort((a, b) => a[1] - b[1] || a[2] - b[2])
          .map(a => a[0]);
      }

      // ------------------------------------------------------------
      // Page styles
      // ------------------------------------------------------------
      const pageStyle = document.createElement('style');
      const spotStyle = document.createElement('style');
      const otherSheet = document.createElement('style');
      document.head.append(pageStyle, spotStyle, otherSheet);
      const put = (style, text) => {
        if (style.textContent !== text) style.textContent = text;
      };
      const rule = (sel, body) =>
        sel
          .split(',')
          .map(s => 'html body ' + s.trim())
          .join(',') +
        '{' +
        body.replace(/;/g, '!important;') +
        '}\n';

      // The game stops drawing its minimap when that has a fixed position.
      const MAP_BOX = rule(
        '#hud-rgt',
        'position:fixed;inset:0;width:auto;height:auto;margin:0;padding:10px;transform:none;pointer-events:none;',
      );

      function place(key, p) {
        const css = ['position:' + (key === 'map' ? 'absolute' : 'fixed') + ';margin:0;transform:none;'];
        if (p.h === 'c') css.push('left:0;right:0;margin-inline:auto;' + (key === 'chat' ? '' : 'width:fit-content;'));
        else
          css.push(
            (p.h === 'l' ? 'right:auto;left:' : 'left:auto;right:') +
              'max(0px,min(' +
              p.x +
              'px,calc(100vw - ' +
              p.w +
              'px)));',
          );
        if (p.v === 'c') css.push('top:0;bottom:0;margin-block:auto;height:fit-content;');
        else
          css.push(
            (p.v === 't' ? 'bottom:auto;top:' : 'top:auto;bottom:') +
              'max(0px,min(' +
              p.y +
              'px,calc(100vh - ' +
              p.t +
              'px)));',
          );
        if (PARTS[key].fixed && p.w) css.push('box-sizing:border-box;width:' + p.w + 'px;');
        return (key === 'map' ? MAP_BOX : '') + rule(PARTS[key].sel, css.join(''));
      }

      function barMetrics(l) {
        const shown = buttons().filter(b => !l.off.includes(b.key)).length || 1;
        const want = l.size || 58;
        // Shrinks the buttons of a vertical bar to fit the screen.
        const high = l.vertical
          ? Math.max(24, Math.min(want, Math.floor((innerHeight - 2 * EDGE - 12 - (shown - 1) * 5) / shown)))
          : want;
        return { want, high, icon: Math.max(16, Math.min(64, high - (l.names ? 24 : 12))) };
      }

      // ------------------------------------------------------------
      // Color and fading
      // ------------------------------------------------------------
      const fadeOf = k => (k === 'chat' || k === 'score' ? 8 : 0); // Default transparency
      const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
      const mix = (c, to, n) => rgb(c).map((v, i) => Math.round(v + (to[i] - v) * n));
      const paintOf = (v, a) => 'rgba(' + v.join() + ',' + a + ')';

      function light(c) {
        const [x, y, z] = rgb(c).map(v => {
          v /= 255;
          return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * x + 0.7152 * y + 0.0722 * z > 0.26;
      }

      function lookStyle(k, o) {
        const fade = o.a === null ? fadeOf(k) : o.a,
          a = +(1 - fade / 100).toFixed(2);
        if (k === 'map') {
          return (
            (o.a ? rule('#mini', 'opacity:' + Math.max(0.1, a) + ';') : '') +
            (o.c ? rule('#mini', 'box-shadow:0 0 0 3px ' + o.c + ';') : '')
          );
        }
        const c = o.c || BASE,
          bright = light(c),
          to = bright ? [0, 0, 0] : [255, 255, 255];
        const tile = n => paintOf(mix(c, to, n), a);
        const inks = !bright ? '' : '--ink:#1c2029;--muted:#3f4756;--good:#1f6b2d;--bad:#a02a1e;color:#1c2029;';
        const box = 'background:' + paintOf(rgb(c), a) + ';--shadow:' + paintOf(mix(c, [0, 0, 0], 0.55), a) + ';';
        if (k === 'chat')
          return (
            rule('#chat', box) +
            (!bright
              ? ''
              : rule('#chat .ctab:not(.on)', 'color:#3f4756;') + rule('#chat-in', 'background:rgba(0,0,0,.7);'))
          );
        // Keeps text readable on a faded background.
        const line = bright ? '#ffffff' : '#000000';
        const clear =
          fade < 15
            ? ''
            : 'text-shadow:' + ['0 0 2px', '0 0 2px', '0 0 3px', '0 1px 2px'].map(o => o + ' ' + line).join() + ';';
        const text = inks + clear + (clear && !bright ? '--muted:#cdd4e0;' : '');
        if (k === 'status') return rule('#status', box + text);
        if (k === 'score') {
          return rule(
            PARTS.score.sel,
            '--score-bg:' +
              paintOf(rgb(c), a) +
              ';--score-shadow:' +
              paintOf(mix(c, [0, 0, 0], 0.55), a) +
              ';--score-track:' +
              paintOf(mix(c, [0, 0, 0], bright ? 0.25 : 0.4), Math.max(a, 0.5)) +
              ';' +
              (bright
                ? '--score-ink:#1c2029;--score-gold:#7a4f00;--score-good:#1f6b2d;'
                : clear
                  ? '--score-ink:#e6eaf2;'
                  : '') +
              clear.replace('text-shadow', '--score-glow'),
          );
        }
        if (k === 'chunk') return rule('#chip .chip-b', box + text);
        if (k === 'top') {
          return (
            rule('#top-r', box + text) +
            rule('#top-r .btn', clear + 'background:' + tile(0.08) + ';' + (bright ? 'color:#1c2029;' : ''))
          );
        }
        return (
          rule('#dock', box + text) +
          rule('#dock > .dock-b:not(.on)', clear + 'background:' + tile(0.06) + ';') +
          rule('#dock > .dock-b:not(.on):hover', 'background:' + tile(0.16) + ';')
        );
      }

      // Window look: c color, a transparency, r corners, z size, h height.
      const cornersOf = k => (otherOf(k) ? otherOf(k).r : 16);
      const popOf = (l, k) => ({ c: '', a: 0, r: cornersOf(k), z: 100, h: 0, ...(l.win && l.win[k]) });

      function popColors(o) {
        const c = o.c || BASE,
          bright = light(c),
          to = bright ? [0, 0, 0] : [255, 255, 255],
          a = +(1 - o.a / 100).toFixed(2);
        const over = (v, least) => paintOf(v, Math.max(a, least)),
          shade = (n, own) => over(o.c ? mix(c, to, n) : rgb(own), 0.35);
        return {
          bright,
          bg: paintOf(rgb(c), a),
          solid: c,
          tile: shade(0.07, '#262c37'),
          hover: shade(0.13, '#303846'),
          line: shade(0.17, '#3a4252'),
          field: over(o.c ? mix(c, bright ? [255, 255, 255] : [0, 0, 0], bright ? 0.45 : 0.3) : rgb('#14181f'), 0.5),
          shadow: paintOf(mix(c, [0, 0, 0], 0.55), a),
          glow:
            o.a < 15
              ? 'none'
              : ['0 0 2px', '0 0 2px', '0 0 3px', '0 1px 2px'].map(p => p + (bright ? ' #ffffff' : ' #000000')).join(),
          ...(bright
            ? {
                ink: '#1c2029',
                muted: '#3f4756',
                good: '#1f6b2d',
                bad: '#a02a1e',
                gold: '#7a4f00',
                link: '#1d4fa0',
                tint: 'brightness(.55) saturate(1.5)',
              }
            : {
                ink: '#e6eaf2',
                muted: o.a >= 15 ? '#cdd4e0' : '#a7afbe',
                good: '#6fd07e',
                bad: '#f29b9b',
                gold: '#f2c14e',
                link: '#8fb8ff',
                tint: 'none',
              }),
        };
      }

      const OWN_WINDOWS = ['idlevale-kill-tracker', 'idlevale-skilling-tracker', HOST_ID, 'idlevale-aio']
        .map(id => '#' + id)
        .join(', ');

      function popStyle(l) {
        let css = '';
        const own = popOf(l, 'own'),
          game = popOf(l, 'game');
        if (own.r !== 16) css += rule(OWN_WINDOWS, '--w-r:' + own.r + 'px;');
        if (own.c || own.a) {
          const p = popColors(own);
          css += rule(
            OWN_WINDOWS,
            [
              'bg',
              'solid',
              'tile',
              'hover',
              'line',
              'field',
              'shadow',
              'glow',
              'ink',
              'muted',
              'good',
              'bad',
              'gold',
              'link',
              'tint',
            ]
              .map(k => '--w-' + k + ':' + p[k] + ';')
              .join(''),
          );
        }
        if (game.r !== 16) css += rule('#window', 'border-radius:' + game.r + 'px;');
        if (game.c || game.a) {
          const p = popColors(game);
          css += rule(
            '#window',
            'background:' +
              p.bg +
              ';--panel:' +
              p.solid +
              ';--panel2:' +
              p.tile +
              ';--line:' +
              p.line +
              ';--shadow:' +
              p.shadow +
              ';--muted:' +
              p.muted +
              ';' +
              (p.bright ? '--ink:' + p.ink + ';--good:' + p.good + ';--bad:' + p.bad + ';' : '') +
              (p.glow === 'none' ? '' : 'text-shadow:' + p.glow + ';'),
          );
          if (p.glow !== 'none')
            css += rule(
              '#window .on, #window .who, #window .ptl, #window [class*="fx-"], #window [class*="pt-"]',
              'text-shadow:none;',
            );
        }
        return css;
      }

      // ------------------------------------------------------------
      // Windows of other plugins
      // ------------------------------------------------------------
      const STATE =
        /^(?:is|has)-|^(?:open|opened|closed|active|visible|shown|show|hidden|hide|on|off|dragging|moving|collapsed|expanded|min|minimi[sz]ed|selected|focus|focused|hover|dark|light)$/i;
      const steady = s => /^[A-Za-z_][\w-]{0,59}$/.test(s) && !/\d{4}/.test(s) && !STATE.test(s);
      const KNOWN = '#window, #dock, #chat, #hud-top, #status, #top-c, #mini, #chip';

      function cleanOthers(raw) {
        const out = {};
        if (raw && typeof raw === 'object')
          for (const id of Object.keys(raw)
            .filter(k => /^\d{1,4}$/.test(k))
            .slice(0, 20)) {
            const o = raw[id];
            if (
              !o ||
              !Array.isArray(o.path) ||
              !o.path.length ||
              o.path.length > 5 ||
              !o.path.every(s => typeof s === 'string' && /^[\w#.>:() -]{1,300}$/.test(s))
            )
              continue;
            out[id] = {
              name: String(o.name || 'Window').slice(0, 30),
              path: o.path.slice(),
              c: /^#[0-9a-f]{6}$/.test(o.c) ? o.c : BASE,
              ink: /^#[0-9a-f]{6}$/.test(o.ink) ? o.ink : '#e6eaf2',
              r: num(o.r, 0, 30, 0),
              h: num(o.h, 40, 3000, 300),
              flow: o.flow === true,
              btn: typeof o.btn === 'string' && o.btn.length < 60 ? o.btn : '',
            };
          }
        return out;
      }

      const otherOf = k => (k.charAt(0) === 'x' ? store.others[k.slice(1)] : null);
      const kinds = () => ['own', 'game', ...Object.keys(store.others).map(id => 'x' + id)];

      function findOther(o) {
        let root = document,
          e = null;
        for (const sel of o.path) {
          e = root && root.querySelector(sel);
          if (!e) return null;
          root = e.shadowRoot;
        }
        return e;
      }

      const parse = c => {
        const m = String(c).match(/[\d.]+/g);
        return m && m.length >= 3
          ? [Number(m[0]), Number(m[1]), Number(m[2]), m.length > 3 ? Number(m[3]) : 1]
          : [0, 0, 0, 0];
      };
      const hex = v =>
        '#' +
        v
          .slice(0, 3)
          .map(n => Math.round(n).toString(16).padStart(2, '0'))
          .join('');
      const FRAMES = /^(?:IFRAME|EMBED|OBJECT)$/;

      // Something with a box of its own, large enough for a window, that doesn't cover the screen.
      function isBox(e) {
        const r = e.getBoundingClientRect(),
          c = getComputedStyle(e);
        if (
          r.width < 60 ||
          r.height < 30 ||
          (r.width > innerWidth * 0.97 && r.height > innerHeight * 0.97) ||
          c.visibility === 'hidden'
        )
          return false;
        return (
          FRAMES.test(e.tagName) ||
          parse(c.backgroundColor)[3] > 0.05 ||
          c.backgroundImage !== 'none' ||
          parseFloat(c.borderTopWidth) > 0
        );
      }

      const covers = (e, x, y) => {
        const r = e.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      };

      function boxInside(root, x, y) {
        let row = [...root.children];
        for (let deep = 0; row.length && deep < 12; deep++) {
          const hit = row.filter(e => covers(e, x, y) && isBox(e)).pop();
          if (hit) return hit;
          row = row.flatMap(e => [...(e.shadowRoot || e).children]);
        }
        return null;
      }

      function windowAt(x, y) {
        const top = document.elementsFromPoint(x, y).find(e => e !== host);
        if (!top || top === document.body || top === document.documentElement) return { why: 'Point at a window.' };
        if (top.closest(OWN_WINDOWS))
          return { key: 'own', e: boxInside(top.closest(OWN_WINDOWS).shadowRoot, x, y), name: 'This plugin' };
        if (top.closest('#window')) return { key: 'game', e: top.closest('#window'), name: 'The game’s pop-ups' };
        if (top.closest(KNOWN) || top.id === 'game' || (top.tagName === 'CANVAS' && top.closest('#game')))
          return { why: 'That’s part of the game’s screen. Use Move & Edit Things for it.' };
        let e = null;
        for (let n = top; n && n !== document.body && n.id !== 'game'; n = n.parentElement) if (isBox(n)) e = n;
        if (!e)
          for (let n = top; n && n !== document.body && !e; n = n.parentElement)
            if (n.shadowRoot) e = boxInside(n.shadowRoot, x, y);
        if (!e) return { why: 'This window can’t be reached.' };
        const key = kinds().find(k => otherOf(k) && findOther(otherOf(k)) === e);
        return key ? { key, e, name: otherOf(key).name } : { e, name: nameOf(e) };
      }

      function nameOf(e) {
        const head = [...e.querySelectorAll('h1, h2, h3, h4, [class*="title" i], [class*="head" i] b, b, strong')]
          .map(n => squash(n.textContent))
          .find(t => t.length > 1 && t.length <= 30);
        const root = e.getRootNode(),
          id = [e.id, root.host && root.host.id, e.classList[0]].find(s => s && steady(s));
        return (
          head ||
          (id
            ? id
                .replace(/[-_]+/g, ' ')
                .replace(/^./, c => c.toUpperCase())
                .slice(0, 30)
            : 'Window')
        );
      }

      // A selector for this element alone. '' when nothing about it is sure to stay.
      function wayTo(e, root) {
        const only = s => root.querySelectorAll(s).length === 1,
          tag = e.tagName.toLowerCase();
        const mark = n => {
          if (n.id && steady(n.id) && only('#' + n.id)) return '#' + n.id;
          const cls = [...n.classList]
            .filter(steady)
            .slice(0, 4)
            .map(c => '.' + c)
            .join('');
          return cls && only(n.tagName.toLowerCase() + cls) ? n.tagName.toLowerCase() + cls : '';
        };
        if (mark(e)) return mark(e);
        if (!/^[a-z][a-z0-9-]*$/.test(tag)) return '';
        const steps = [];
        for (let n = e; n && steps.length < 6; n = n.parentElement) {
          if (n !== e && mark(n)) return [mark(n), ...steps].join(' > ');
          if (n === document.body) return '';
          const same = n.parentNode ? [...n.parentNode.children].filter(o => o.tagName === n.tagName) : [n];
          steps.unshift(n.tagName.toLowerCase() + ':nth-of-type(' + (same.indexOf(n) + 1) + ')');
        }
        return root !== document && steps.length < 6 && only(steps.join(' > ')) ? steps.join(' > ') : '';
      }

      function pathOf(e) {
        const path = [];
        for (let n = e; n;) {
          const root = n.getRootNode(),
            s = wayTo(n, root);
          if (!s) return null;
          path.unshift(s);
          n = root.host;
        }
        return path;
      }

      const OURS = ['Loot Tracker', 'Skilling Tracker', 'Style'];
      let pressed = '';

      function litButton() {
        const b = [...document.querySelectorAll('.dock-b.on, .dock-b[aria-pressed="true"]')].find(
          n => !n.dataset.v && !OURS.includes(keyOf(n)),
        );
        return b ? keyOf(b) : pressed;
      }

      const opener = o => (o.btn ? [...document.querySelectorAll('.dock-b')].find(b => keyOf(b) === o.btn) : null);
      const onScreen = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';

      function addOther(e) {
        const path = pathOf(e);
        if (!path || path.length > 5) {
          say('This window has nothing Style could know it by after a reload, so it can’t be added.');
          return '';
        }
        if (Object.keys(store.others).length >= 20) {
          say('20 windows is the most you can add.');
          return '';
        }
        const c = getComputedStyle(e),
          bg = parse(c.backgroundColor),
          id = String(Math.max(0, ...Object.keys(store.others).map(Number)) + 1);
        const paint1 = bg[3] > 0.05 ? bg : parse((c.backgroundImage.match(/rgba?\([^)]*\)/) || [''])[0]);
        const made = cleanOthers({
          [id]: {
            name: nameOf(e),
            path,
            c: paint1[3] > 0.05 ? hex(paint1) : BASE,
            ink: hex(parse(c.color)),
            r: parseFloat(c.borderTopLeftRadius) || 0,
            h: e.offsetHeight,
            flow: c.overflowY === 'visible',
            btn: litButton(),
          },
        });
        if (!made[id]) {
          say('This window can’t be added.');
          return '';
        }
        store.others[id] = made[id];
        return 'x' + id;
      }

      const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
      const gray = v => Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2]) < 48;
      const level = v => 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2];

      function inkOf(v, wasBright) {
        if (gray(v)) return (wasBright ? level(v) < 80 : level(v) > 200) ? 'ink' : 'muted';
        const [r, g, b] = v;
        if (r >= g && r > b) return g < r * 0.72 ? 'bad' : 'gold';
        return g >= b ? 'good' : 'link';
      }

      const TAG = 'data-ivs';

      function sort(e, o, base, wasBright) {
        const up = e.parentElement,
          over = (up && up.getAttribute(TAG)) || '';
        e.removeAttribute(TAG);
        const c = getComputedStyle(e),
          bg = parse(c.backgroundColor),
          out = [];
        const kept = /\bkept\b/.test(over),
          field = /^(?:INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && !/^(?:checkbox|radio|range|color)$/.test(e.type);
        let own = c.backgroundImage !== 'none' && !/url\(/.test(c.backgroundImage);
        if (!own && bg[3] > 0.05) {
          if (near(bg, base) < 90 && gray(bg) >= gray(base)) out.push(field ? 'field' : 'tile');
          else own = true;
        }
        if (own || kept) out.push('kept');
        if (
          !own &&
          !kept &&
          parseFloat(c.borderTopWidth) + parseFloat(c.borderBottomWidth) > 0 &&
          near(parse(c.borderTopColor), base) < 130 &&
          gray(parse(c.borderTopColor)) >= gray(base)
        )
          out.push('line');
        const text = parse(c.color),
          above = up ? parse(getComputedStyle(up).color) : text;
        if (own && !kept && near(text, above) < 2) out.push('back');
        else if (!own && !kept)
          out.push(
            near(text, above) < 2
              ? (over.match(/\b(?:muted|good|bad|gold|link)\b/) || ['ink'])[0]
              : inkOf(text, wasBright),
          );
        e.setAttribute(TAG, out.join(' '));
      }

      const live = new Map();

      function sortAll(e, o, from) {
        const base = rgb(o.c),
          was = light(o.c),
          all = from ? [from, ...from.querySelectorAll('*')] : [...e.querySelectorAll('*')];
        for (const n of all.slice(0, 3000))
          if (n !== e && n instanceof Element && !n.closest('svg')) sort(n, o, base, was);
      }

      function otherStyle(sel, w, o, e) {
        const at = x => sel + (x ? ' ' + x : ''),
          line = (x, body) => x + '{' + body.replace(/;/g, '!important;') + '}\n',
          z = w.z / 100;
        let css = '';
        if (w.r !== o.r) css += line(at(''), 'border-radius:' + w.r + 'px;');
        if (w.h)
          css += line(
            at(''),
            'box-sizing:border-box;min-height:0;height:' +
              Math.round(w.h / z) +
              'px;max-height:' +
              Math.round((innerHeight - 20) / z) +
              'px;' +
              (o.flow ? 'overflow-y:auto;' : ''),
          );
        if (z !== 1 && e) {
          // It grows from the edges it is held by, so it stays put and can still be dragged.
          let x = '',
            y = '';
          for (let n = e; n && n.style && (!x || !y); n = n.parentElement) {
            x =
              x ||
              (n.style.left && n.style.left !== 'auto'
                ? 'left'
                : n.style.right && n.style.right !== 'auto'
                  ? 'right'
                  : '');
            y =
              y ||
              (n.style.top && n.style.top !== 'auto'
                ? 'top'
                : n.style.bottom && n.style.bottom !== 'auto'
                  ? 'bottom'
                  : '');
          }
          const r = e.getBoundingClientRect();
          css += line(
            at(''),
            'scale:' +
              z +
              ';transform-origin:' +
              (x || (r.left + r.right > innerWidth ? 'right' : 'left')) +
              ' ' +
              (y || (r.top + r.bottom > innerHeight ? 'bottom' : 'top')) +
              ';',
          );
        }
        if (w.c || w.a) {
          const p = popColors({ ...w, c: w.c || o.c }),
            t = x => at('[' + TAG + '~="' + x + '"]'),
            turned = p.bright !== light(o.c);
          if (e && FRAMES.test(e.tagName))
            return (
              css +
              line(
                at(''),
                (w.c ? 'background:' + p.bg + ';' : '') + 'opacity:' + Math.max(0.1, 1 - w.a / 100).toFixed(2) + ';',
              )
            );
          css += line(
            at(''),
            'background:' +
              p.bg +
              ';' +
              (turned ? 'color:' + p.ink + ';' : '') +
              (p.glow === 'none' ? '' : 'text-shadow:' + p.glow + ';'),
          );
          css +=
            line(t('tile'), 'background-color:' + p.tile + ';') +
            line(t('field'), 'background-color:' + p.field + ';') +
            line(t('line'), 'border-color:' + p.line + ';') +
            line(at(':is(button, a, [role="button"])[' + TAG + '~="tile"]:hover'), 'background-color:' + p.hover + ';');
          if (p.glow !== 'none') css += line(t('kept'), 'text-shadow:none;');
          if (turned)
            css +=
              ['ink', 'muted', 'good', 'bad', 'gold', 'link'].map(x => line(t(x), 'color:' + p[x] + ';')).join('') +
              line(t('back'), 'color:' + o.ink + ';');
        }
        return css;
      }

      function forget(k) {
        const v = live.get(k);
        if (!v) return;
        live.delete(k);
        v.watch.disconnect();
        if (v.sheet) v.sheet.remove();
        for (const n of v.e.querySelectorAll('[' + TAG + ']')) n.removeAttribute(TAG);
      }

      // Puts the settings of this layout on every picked window that is on screen.
      function dressOthers() {
        const l = now();
        let css = '';
        for (const k of [...live.keys()]) if (!otherOf(k)) forget(k);
        for (const id of Object.keys(store.others)) {
          const k = 'x' + id,
            o = store.others[id],
            w = popOf(l, k),
            e = findOther(o),
            set = !!(l.win && l.win[k]);
          let v = live.get(k);
          if (v && (v.e !== e || !set)) {
            forget(k);
            v = null;
          }
          const sel = o.path[o.path.length - 1],
            inShadow = o.path.length > 1;
          if (!inShadow && set) css += otherStyle('html body ' + sel, w, o, e);
          if (!e || !set) continue;
          if (!v) {
            v = {
              e,
              sorted: false,
              sheet: null,
              watch: new MutationObserver(list => {
                if (!v.sorted) return;
                for (const m of list) {
                  if (m.type === 'childList') {
                    for (const n of m.addedNodes)
                      if (n instanceof Element && n.isConnected && !n.closest('svg')) sortAll(e, o, n);
                  } else if (
                    m.target !== e &&
                    !m.target.closest('svg') &&
                    (m.attributeName !== 'style' ||
                      /background|color|border/.test(m.target.getAttribute('style') || ''))
                  )
                    sort(m.target, o, rgb(o.c), light(o.c));
                }
              }),
            };
            live.set(k, v);
            v.watch.observe(e, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ['class', 'style'],
            });
          }
          if ((w.c || w.a) && !v.sorted) {
            v.sorted = true;
            sortAll(e, o);
          }
          if (inShadow) {
            const root = e.getRootNode();
            if (!v.sheet) {
              v.sheet = document.createElement('style');
            }
            if (v.sheet.parentNode !== root) root.append(v.sheet);
            put(v.sheet, otherStyle(sel, w, o, e));
          }
        }
        put(otherSheet, css);
      }

      new MutationObserver(() => {
        if (Object.keys(store.others).length) dressOthers();
      }).observe(document.body, { childList: true });
      onStop(() => {
        for (const k of [...live.keys()]) forget(k);
      });

      function buildStyle(l) {
        let css = '',
          wide = '';
        for (const k of l.hide) {
          const s = PARTS[k].sel;
          if (editing) css += rule(s, 'opacity:.35;');
          else if (k !== 'chat') css += rule(s + ',' + s + ' *', 'visibility:hidden;pointer-events:none;');
          else {
            css +=
              rule(
                s + ':not(:focus-within)',
                'background:transparent;box-shadow:none;border-color:transparent;pointer-events:none;',
              ) +
              rule(s + ':not(:focus-within) > :not(#notice)', 'opacity:0;pointer-events:none;') +
              rule(s + ':not(:focus-within) > :not(#notice) *', 'pointer-events:none;');
          }
        }
        for (const k of l.off) {
          css += rule(
            '#dock > .dock-b' + pick(k),
            'position:absolute;inset:0;width:auto;height:auto;min-width:0;margin:0;visibility:hidden;pointer-events:none;',
          );
        }
        if (l.order.length) {
          css += rule('#dock > .dock-b', 'order:50;');
          l.order.forEach((k, i) => {
            css += rule('#dock > .dock-b' + pick(k), 'order:' + i + ';');
          });
        } else {
          css +=
            rule('#dock > .dock-b:not([data-v])', 'order:1;') +
            rule('#dock > .dock-b[data-ivu]', 'order:2;') +
            rule('#dock > .dock-b[data-v="more"]', 'order:3;');
        }
        if (!l.names) css += rule('#dock .dock-n', 'display:none;');
        for (const k of l.lines) css += rule(LINES[k][1], 'display:none;');
        for (const k in l.look) css += lookStyle(k, l.look[k]);
        css += popStyle(l);
        css += chatStyle();

        for (const k in l.pos) wide += place(k, l.pos[k]);
        for (const k of l.thru) {
          if (l.hide.includes(k)) continue;
          const [box, keep] = THRU[k];
          const root = k === 'chat' ? '#chat:not(:has(#chat-in:focus))' : '';
          wide += rule(
            root ? root + ', ' + root + ' *' : box + (k === 'status' ? ', #status *' : k === 'top' ? ', #top-r *' : ''),
            'pointer-events:none;',
          );
          if (keep)
            wide += rule(
              root || k === 'status'
                ? keep
                    .split(', ')
                    .map(x => (root || box) + ' ' + x)
                    .join(', ')
                : keep,
              'pointer-events:auto;',
            );
        }
        if (l.vertical || l.size) {
          const m = barMetrics(l);
          wide +=
            rule(
              '#dock > .dock-b',
              'flex:0 0 auto;min-width:' +
                m.want +
                'px;height:' +
                m.high +
                'px;padding:2px 7px;justify-content:center;',
            ) + rule('#dock .dock-b .dock-e', 'width:' + m.icon + 'px;height:' + m.icon + 'px;');
        }
        if (l.vertical)
          wide += rule(
            '#dock',
            'flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:flex-start;max-width:none;',
          );
        if (l.chat) {
          wide +=
            rule('#chat', 'box-sizing:border-box;width:min(' + l.chat.w + 'px,calc(100vw - 20px));max-width:none;') +
            rule(
              '#chat:not(.min) .chat-b, #chat:not(.min) .chat-ov, #chat:not(.min) .ivu-log',
              'height:' + l.chat.h + 'px;max-height:calc(100vh - 110px);',
            );
        }
        if (wide) css += '@media not all and ' + PHONE + '{\n' + wide + '}\n';
        return (
          css +
          '@keyframes ivu-pulse{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 3px var(--ivu-flash),0 0 18px 4px var(--ivu-flash)}}\n' +
          '.ivu-flash{animation:ivu-pulse 1s ease-in-out infinite!important}\n' +
          'body.titling #' +
          HOST_ID +
          ',body.peeking #' +
          HOST_ID +
          '{display:none!important}\n'
        );
      }

      // ------------------------------------------------------------
      // Chat
      // ------------------------------------------------------------
      let tab = '',
        peek = false,
        unread = 0;
      let log = { seen: [], drops: [], you: [] };
      const cleanEntry = e =>
        e &&
        typeof e.text === 'string' && {
          ts: String(e.ts || '').slice(0, 12),
          text: e.text.slice(0, 600),
          cls: String(e.cls || '')
            .replace(/[^a-z0-9 ]/gi, '')
            .slice(0, 20),
          at: num(e.at, 0, 1e15, 0),
          n: num(e.n, 1, 1e6, 1),
        };
      try {
        const raw = JSON.parse(localStorage.getItem(LOG_KEY));
        for (const k of ['drops', 'you'])
          if (raw && Array.isArray(raw[k])) log[k] = raw[k].map(cleanEntry).filter(Boolean).slice(-LOG_MAX);
        if (raw && Array.isArray(raw.seen)) log.seen = raw.seen.filter(n => typeof n === 'number').slice(-300);
      } catch (e) {}
      let logTimer = 0;

      function saveLog(soon) {
        clearTimeout(logTimer);
        if (soon) {
          logTimer = setTimeout(saveLog, 1000);
          return;
        }
        logTimer = 0;
        try {
          localStorage.setItem(LOG_KEY, JSON.stringify(log));
        } catch (e) {}
      }

      onWindow('pagehide', () => {
        if (logTimer) saveLog();
      });

      const chatOn = () => !locked();
      const tabOn = k => chatOn() && store.chat[k];
      const oldScript = () => typeof PAGE.chatDedupe === 'object' && !!PAGE.chatDedupe;

      function chatStyle() {
        let css = '#chat .ivu-log{display:none}\n';
        if (!chatOn()) return css + '#chat .ctab[data-ivu-tab]{display:none!important}\n';
        const c = store.chat;
        const ring = now().font.o
          ? 'text-shadow:' +
            ['1px 0', '-1px 0', '0 1px', '0 -1px', '1px 1px', '-1px 1px', '1px -1px', '-1px -1px', '0 0 2px']
              .map(o => o + ' #000')
              .join()
          : '';
        css +=
          '#chat .chat-b>[data-ivu-n]::after{content:" ×" attr(data-ivu-n);margin-left:6px;font-size:.9em;font-weight:700;' +
          ring +
          '}\n';
        css += rule(
          '#chat .chat-b > [data-ivu-mark]',
          'background:rgba(242,193,78,.24);box-shadow:-4px 0 0 #f2c14e;border-radius:2px;',
        );
        if (!peek)
          css +=
            rule('#chat .chat-b > [data-ivu-hide]', 'display:none;') +
            rule('#chat .chat-b > [data-ivu-old]', 'display:none;');
        else
          css +=
            rule('#chat .chat-b > [data-ivu-old]', 'display:none;') +
            rule('#chat .chat-b > [data-ivu-hide]', 'opacity:.5;');
        css +=
          '@media not all and ' +
          PHONE +
          '{\n' +
          rule('#chat.min .chat-b > div:nth-child(1 of :not([data-ivu-hide]))', 'display:block;') +
          (c.full ? rule('#chat.min .chat-b', 'max-height:90px;') : '') +
          '}\n';
        css += '#chat .ctabs{overflow-x:auto;scrollbar-width:none}\n#chat .ivu-n{margin-left:4px;color:#f2c14e}\n';
        if (tab) {
          css +=
            rule('#chat:not(.min) .chat-b', 'display:none;') +
            rule(
              '#chat .ctab.on:not([data-ivu-tab])',
              'background:transparent;border-color:transparent;box-shadow:none;color:#9aa3b2;',
            ) +
            rule('#chat .ctab[data-ivu-tab].on', 'background:#2a3040;color:#f2eee6;') +
            'html body #chat:not(.min) #chat-log:not(:has(.chat-ov)) .ivu-log{display:flex}\n' +
            '#chat .ivu-log{flex-direction:column-reverse;gap:5px;height:250px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;' +
            'scrollbar-color:#5a4e40 transparent;font:600 15px/1.4 system-ui,"Segoe UI",sans-serif;letter-spacing:.01em;overflow-wrap:anywhere;' +
            'text-shadow:1px 0 #000,-1px 0 #000,0 1px #000,0 -1px #000,1px 1px #000}\n' +
            '#chat .ivu-log span{color:#a8977a;margin-right:9px;font-variant-numeric:tabular-nums}#chat .ivu-log i{margin-left:6px;font-size:.9em;font-weight:700;font-style:normal;' +
            ring +
            '}\n' +
            '#chat .ivu-log .drop{color:#f4d6a0}#chat .ivu-log .rare,#chat .ivu-log .big{color:#f2c14e}#chat .ivu-log .rare{font-weight:800}' +
            '#chat .ivu-log .lvl{color:#b9db7e}#chat .ivu-log .bad{color:#f2a0a0}#chat .ivu-log p{margin:auto 0;text-align:center;color:#a8977a}\n';
        }
        return css + fontStyle(now().font);
      }

      // Fonts and colors.
      const PLAIN = '.who[class="who"]:not([style]):not(:has(> :not(img):not(.crown)))';
      const SHADOW = '1px 0 #000,-1px 0 #000,0 1px #000,0 -1px #000,1px 1px #000';

      function fontStyle(f) {
        if (!f.f && !f.s && !f.w && f.o && !Object.keys(f.c).length) return '';
        const L = '#chat .chat-b > div',
          c = f.c,
          box = document.querySelector('#chat .chat-b');
        const each = (list, body) => list.map(x => rule(x, body)).join('');
        const size = (box && getComputedStyle(box).fontSize) || '15px';
        let css =
          ':where(#chat .chat-b > div) > :where(.who, .ptl){font-size:' +
          size +
          ';font-weight:600;letter-spacing:.01em;text-shadow:' +
          SHADOW +
          '}\n';
        for (const [k, sel] of [
          ['pub', '.pub'],
          ['pm', '.pm'],
          ['help', '.help'],
        ])
          css += ':where(#chat .chat-b > ' + sel + ') > :where(.ptl){color:' + INKS[k][1] + '}\n';
        const look =
          (f.s ? 'font-size:' + f.s + 'px;' : '') +
          (f.w ? 'font-weight:' + f.w + ';' : '') +
          (f.o ? '' : 'text-shadow:none;');
        const face = f.f ? 'font-family:"' + f.f + '",system-ui,"Segoe UI",sans-serif;' : '';
        if (look) css += each([L, L + ' > ' + PLAIN, '#chat .ivu-log'], look);
        if (face) {
          css += each(
            [L, L + ' > :not(.who):not(.ptl):not(.fx)', L + ' > ' + PLAIN, '#chat .ivu-log', '#chat-in'],
            face,
          );
        }
        if (f.s)
          css +=
            '@media not all and ' +
            PHONE +
            '{\n' +
            rule(
              '#chat.min .chat-b',
              'max-height:' +
                (store.chat.full ? Math.max(90, Math.ceil(f.s * 5.6) + 6) : Math.ceil(f.s * 1.4) + 1) +
                'px;',
            ) +
            '}\n';
        const ink = (k, ...sel) => {
          if (c[k])
            css += each(
              sel.map(x => (x[0] === '#' ? x : '#chat .chat-b > ' + x)),
              'color:' + c[k] + ';',
            );
        };
        ink('own', '[data-ivu-kind="own"]', '#chat .ivu-log');
        ink('pub', '.pub');
        ink('help', '.help');
        ink('who', ':not(.pm) > ' + PLAIN);
        ink('pm', '.pm', '.pmsys', '.pm > ' + PLAIN);
        ink('lvl', '.lvl', '#chat .ivu-log .lvl');
        ink('big', '.big', '#chat .ivu-log .big');
        ink('drop', '[data-ivu-kind="drop"]', '#chat .ivu-log .drop', '#chat .ivu-log .rare');
        ink('others', '.annd');
        if (c.others)
          css += rule(
            '#chat .chat-b > .annd',
            'background:linear-gradient(90deg,' +
              paintOf(rgb(c.others), 0.24) +
              ',' +
              paintOf(rgb(c.others), 0) +
              ' 85%);',
          );
        ink('ts', 'div > .ts', '#chat .ivu-log span');
        return css;
      }

      // Checks whether a font is installed.
      const measured = {};

      function hasFont(name) {
        if (!name) return true;
        if (!(name in measured)) {
          const g = document.createElement('canvas').getContext('2d'),
            text = 'mmmwwwWilli10Oq@&';
          const wide = font => {
            g.font = '72px ' + font;
            return g.measureText(text).width;
          };
          measured[name] = ['monospace', 'serif', 'sans-serif'].some(b => wide('"' + name + '",' + b) !== wide(b));
        }
        return measured[name];
      }

      // ------------------------------------------------------------
      // Message types
      // ------------------------------------------------------------
      const has = (n, ...c) => c.some(x => n.classList.contains(x));
      const squash = t => t.replace(/\s+/g, ' ').trim();

      function readLine(n) {
        const tsEl = n.querySelector(':scope > .ts'),
          ts = tsEl ? squash(tsEl.textContent) : '';
        let text = '';
        for (const c of n.childNodes)
          if (c !== tsEl && !(c.classList && c.classList.contains('dd-badge'))) text += c.textContent;
        text = squash(text);
        const news = /(^|\s)ann/.test(n.className),
          pm = has(n, 'pm', 'pmsys');
        const shared =
          news ||
          pm ||
          has(n, 'pub', 'world', 'help', 'cmdl', 'votel') ||
          !!n.querySelector(':scope > .wtag, :scope > .who');
        const l = { ts, text, news, pm, own: !shared, drop: '', cls: '' };
        if (l.own) {
          // Patterns of the player's own messages.
          const rare = text.match(/^(?:[a-z’' -]{1,30} )?drop: (.+?)!/i);
          if (rare) {
            l.drop = 'rare';
            l.item = rare[1];
          } else if (
            /\bdropped: /.test(text) ||
            /^You loot the chest:/i.test(text) ||
            /^Casket opened\s*\(/i.test(text) ||
            /Run time [\d:]+\.? Loot:/i.test(text)
          )
            l.drop = 'drop';
          l.cls = l.drop || ['lvl', 'big', 'bad'].find(c => has(n, c)) || '';
        } else if (news) {
          const m = text.match(/received a drop: (.+?) (from .+?)!?$/i);
          if (m) {
            l.item = m[1];
            l.from = m[2];
          }
        }
        const pics = [...n.querySelectorAll('img')].map(i => i.getAttribute('src')).join();
        l.key = n.className + '|' + text + '|' + pics;
        let h = 5381;
        for (const ch of ts + l.key) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
        l.sig = h;
        return l;
      }

      function clock(ts) {
        const m = ts.match(/^(\d{1,2}):(\d{2})\s*([AP]M)?$/i),
          t = new Date();
        if (!m) return Date.now();
        t.setHours(m[3] ? (Number(m[1]) % 12) + (/p/i.test(m[3]) ? 12 : 0) : Number(m[1]), Number(m[2]), 0, 0);
        return t.getTime() > Date.now() + 60000 ? t.getTime() - 864e5 : t.getTime();
      }

      // ------------------------------------------------------------
      // Added chat tabs
      // ------------------------------------------------------------
      let claims = [];
      const same = (a, b) => a.toLowerCase() === b.toLowerCase();

      function record(l, at) {
        if (l.from) {
          const mine = log.drops
            .slice(-5)
            .reverse()
            .find(e => e.cls === 'rare' && e.text.includes(': ' + l.item + '!') && Math.abs(at - e.at) < 90000);
          if (mine) mine.text = mine.text.replace(l.item + '!', () => l.item + ' ' + l.from + '!');
          else claims = [...claims.slice(-9), { item: l.item, from: l.from, at }];
          return;
        }
        if (!l.own) return;
        const list = l.drop ? 'drops' : 'you',
          e = { ts: l.ts, text: l.text, cls: l.cls, at, n: 1 };
        if (l.drop === 'rare') {
          const i = claims.findIndex(c => same(c.item, l.item) && Math.abs(at - c.at) < 90000);
          if (i >= 0) {
            e.text = e.text.replace(l.item + '!', () => l.item + ' ' + claims[i].from + '!');
            claims.splice(i, 1);
          }
        }
        if (list === 'you' && store.chat.combine) {
          const i = log.you.findIndex(o => o.text === e.text && at - o.at <= store.chat.gap * 60000);
          if (i >= 0) {
            e.n = log.you[i].n + 1;
            log.you.splice(i, 1);
          }
        }
        log[list].push(e);
        if (log[list].length > LOG_MAX) log[list].shift();
        if (list === 'drops' && tab !== 'drops' && started) unread++;
      }

      // ------------------------------------------------------------
      // Repeated messages
      // ------------------------------------------------------------
      let groups = new Map();

      function combine(n, l, at) {
        if (!store.chat.combine || oldScript() || l.drop || l.pm || l.news || has(n, 'drop', 'big') || !l.text) return;
        const g = groups.get(l.key);
        if (g && g.node.isConnected && at - g.at <= store.chat.gap * 60000) {
          g.node.setAttribute('data-ivu-old', '');
          g.node.removeAttribute('data-ivu-n');
          n.setAttribute('data-ivu-n', String(g.n + 1));
          groups.set(l.key, { node: n, n: g.n + 1, at });
        } else groups.set(l.key, { node: n, n: 1, at });
      }

      function filter(n, l) {
        const c = store.chat,
          t = l.text.toLowerCase();
        const hide =
          !l.pm &&
          !l.drop &&
          ((c.others && l.news && !!l.from) || (c.news && l.news && !l.from) || c.words.some(w => t.includes(w)));
        n.toggleAttribute('data-ivu-hide', hide);
        // Matches whole words only.
        const whole = w => {
          for (let i = t.indexOf(w); i >= 0; i = t.indexOf(w, i + 1))
            if (!/[\p{L}\p{N}]/u.test(t[i - 1] || ' ') && !/[\p{L}\p{N}]/u.test(t[i + w.length] || ' ')) return true;
          return false;
        };
        n.toggleAttribute('data-ivu-mark', !hide && c.marks.some(whole));
      }

      let known2 = new WeakSet(),
        started = false,
        last = null;
      const texts = new WeakMap();

      function readChat() {
        const box = document.querySelector('#chat .chat-b');
        if (!box) return;
        const lines = [...box.children].reverse(); // Newest first
        const news = lines.filter(n => !known2.has(n));
        if (!news.length) return;
        const redrawn = news.length === lines.length,
          had = {},
          before = last;
        for (const n of news) {
          const l = readLine(n);
          texts.set(n, { full: l.ts + l.key, text: l.key });
        }
        last = lines.map(n => texts.get(n)).reverse();
        const old = new Set(redrawn && before ? lines.slice(0, lines.length - newCount(last, before)) : []);
        if (redrawn) {
          groups = new Map();
          for (const h of log.seen) had[h] = (had[h] || 0) + 1;
        }
        for (const n of news) {
          known2.add(n);
          const l = readLine(n),
            at = redrawn ? clock(l.ts) : Date.now();
          combine(n, l, at);
          filter(n, l);
          if (l.own && (l.drop || !l.cls)) n.setAttribute('data-ivu-kind', l.drop ? 'drop' : 'own');
          if (redrawn && had[l.sig] > 0) {
            had[l.sig]--;
            continue;
          }
          log.seen.push(l.sig);
          if (!old.has(n)) record(l, at);
        }
        if (log.seen.length > 300) log.seen = log.seen.slice(-300);
        started = true;
        saveLog(true);
        drawLog();
        if (groups.size > 200) for (const [k, g] of groups) if (!g.node.isConnected) groups.delete(k);
      }

      // Rebuilds all chat marks after a settings change.
      function remark() {
        groups = new Map();
        const box = document.querySelector('#chat .chat-b');
        if (!box) return;
        for (const n of [...box.children].reverse()) {
          for (const a of ['data-ivu-old', 'data-ivu-n', 'data-ivu-hide', 'data-ivu-mark']) n.removeAttribute(a);
          if (!chatOn()) continue;
          const l = readLine(n);
          combine(n, l, clock(l.ts));
          filter(n, l);
        }
      }

      const TABS = [
        ['drops', 'Drops', 'No drops yet. Yours show up here as you get them.'],
        ['you', 'You', 'Nothing yet. Your own activity shows up here.'],
      ];

      function drawLog() {
        const n = document.querySelector('#chat .ctab[data-ivu-tab="drops"] .ivu-n');
        if (n) {
          const t = unread ? String(Math.min(99, unread)) : '';
          if (n.textContent !== t) n.textContent = t;
        }
        const box = document.querySelector('#chat .ivu-log');
        if (!box || !tab) return;
        const list = log[tab],
          sig =
            tab + list.length + JSON.stringify(list.slice(-6)) + JSON.stringify(list[0] || '') + new Date().getDate();
        if (box.ivuSig === sig) return;
        box.ivuSig = sig;
        const top = box.scrollTop,
          today = new Date().toDateString();
        if (!list.length) {
          box.replaceChildren(make('p', TABS.find(t => t[0] === tab)[2]));
          return;
        }
        box.replaceChildren(
          ...[...list].reverse().map(e => {
            const d = make('div', '', e.cls),
              day = new Date(e.at);
            const when =
              (day.toDateString() === today || !e.at
                ? ''
                : day.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' ') + e.ts;
            if (when) d.append(make('span', when));
            d.append(e.text);
            if (e.n > 1) d.append(make('i', '×' + e.n));
            return d;
          }),
        );
        box.scrollTop = top;
      }

      function setTab(k) {
        if (k === 'drops') unread = 0;
        if (k) {
          // Opens one of the added tabs.
          const all = document.querySelector('#chat .ctab[data-v="all"]');
          if (all && !all.classList.contains('on')) all.click();
        }
        tab = k;
        ensureChat();
        apply();
      }

      // Adds the extra chat tabs.
      function ensureChat() {
        const row = document.querySelector('#chat .ctabs'),
          box = document.querySelector('#chat .chat-b');
        if (tab && !tabOn(tab)) tab = '';
        if (row)
          for (const [k, name] of TABS) {
            let b = row.querySelector('.ctab[data-ivu-tab="' + k + '"]');
            if (!b && tabOn(k)) {
              b = make('button', name, 'ctab');
              b.type = 'button';
              b.setAttribute('data-ivu-tab', k);
              b.setAttribute('role', 'tab');
              if (k === 'drops') b.append(make('b', '', 'ivu-n'));
              for (const t of ['click', 'pointerdown', 'mousedown', 'pointerup', 'mouseup'])
                b.addEventListener(t, e => e.stopPropagation());
              b.addEventListener('click', () => setTab(k));
              const after = row.querySelector('.ctab[data-ivu-tab]');
              if (k === 'drops' && after) after.before(b);
              else row.append(b);
            } else if (b && !tabOn(k)) {
              b.remove();
              continue;
            }
            if (b && b.classList.contains('on') !== (tab === k)) b.classList.toggle('on', tab === k);
            if (b) b.setAttribute('aria-selected', String(tab === k));
          }
        if (box && !box.parentElement.querySelector(':scope > .ivu-log')) {
          const mine = make('div', '', 'ivu-log');
          mine.addEventListener('click', e => e.stopPropagation());
          box.after(mine);
        }
        drawLog();
      }

      let chatEl = null,
        chatWatch = null;

      function watchChat() {
        const c = document.getElementById('chat');
        if (c && c !== chatEl) {
          chatEl = c;
          if (chatWatch) chatWatch.disconnect();
          chatWatch = new MutationObserver(list => {
            if (list.every(m => m.target.closest && m.target.closest('.ivu-log, [data-ivu-tab]'))) return;
            readChat();
            ensureChat();
          });
          chatWatch.observe(c, { childList: true, subtree: true });
        }
        readChat();
        ensureChat();
      }

      onDocument(
        'click',
        e => {
          if (tab && e.target && e.target.closest && e.target.closest('#chat .ctab[data-act]') && e.isTrusted)
            setTab('');
        },
        true,
      );

      onWindow(
        'wheel',
        e => {
          if (
            editing ||
            e.ctrlKey ||
            !now().thru.includes('chat') ||
            now().hide.includes('chat') ||
            matchMedia(PHONE).matches
          )
            return;
          const c = document.getElementById('chat'),
            r = c && c.getBoundingClientRect();
          if (
            !r ||
            c.classList.contains('min') ||
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            return;
          const over = e.composedPath()[0];
          if (over && over.id !== 'map' && !(over.closest && over.closest('#chat'))) return;
          const list = [...c.querySelectorAll('.chat-ov, .ivu-log, .chat-b')].find(x => x.getClientRects().length);
          if (!list || (over && list.contains(over) && c.querySelector('#chat-in:focus'))) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          list.scrollTop += e.deltaY * (e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? list.clientHeight : 1);
        },
        { capture: true, passive: false },
      );

      function changeChat(fn) {
        fn(store.chat);
        save();
        remark();
        ensureChat();
        apply();
        paint();
      }

      // Places a window beside the bar, on the side with more room.
      function spot(r, vertical, height) {
        const vw = document.documentElement.clientWidth || innerWidth,
          vh = innerHeight;
        const onRight = r.left + r.width / 2 > vw / 2;
        if (vertical) {
          const top = Math.round(Math.max(EDGE, Math.min(r.top, vh - height - EDGE)));
          return {
            at: { right: onRight, x: onRight ? vw - r.left + 6 : r.right + 6, y: top },
            css:
              (onRight
                ? 'left:auto;right:' + Math.round(vw - r.left + 6)
                : 'right:auto;left:' + Math.round(r.right + 6)) +
              'px;bottom:auto;top:' +
              top +
              'px;',
            room: vh - top - EDGE,
            wide: Math.round(onRight ? r.left : vw - r.right) - 16,
          };
        }
        const above = r.top + r.height / 2 > vh / 2;
        const at = {
          right: onRight,
          x: Math.max(EDGE, onRight ? vw - r.right : r.left),
          low: above,
          y: (above ? vh - r.top : r.bottom) + 4,
        };
        return {
          at,
          css:
            (onRight
              ? 'left:auto;right:' + Math.max(EDGE, Math.round(vw - r.right))
              : 'right:auto;left:' + Math.max(EDGE, Math.round(r.left))) +
            'px;' +
            (above ? 'top:auto;bottom:' + Math.round(vh - r.top + 4) : 'bottom:auto;top:' + Math.round(r.bottom + 4)) +
            'px;',
          room: Math.round(above ? r.top : vh - r.bottom) - 14,
          wide: vw - 2 * EDGE,
        };
      }

      let spotAt = null,
        spotSeen = '',
        gameWin = null,
        winWatch = null,
        winSize = null;

      function checkWindow(changed) {
        const w = document.getElementById('window'),
          root = document.getElementById('game'),
          sig = JSON.stringify(spotAt);
        if (w !== gameWin || !winWatch) {
          if (winWatch) {
            winWatch.disconnect();
            winSize.disconnect();
          }
          gameWin = w;
          winWatch = new MutationObserver(list => {
            if (document.getElementById('window') !== gameWin || list.some(m => m.type === 'attributes'))
              checkWindow(true);
          });
          winSize = new ResizeObserver(() => requestAnimationFrame(() => checkWindow(true)));
          if (root) winWatch.observe(root, { childList: true });
          if (w) {
            winWatch.observe(w, { attributes: true, attributeFilter: ['class', 'style', 'data-view', 'hidden'] });
            winSize.observe(w);
          }
          changed = true;
        }
        if (!w || !(changed || sig !== spotSeen)) return;
        spotSeen = sig;
        w.removeAttribute('data-ivu-own');
        const r = w.getBoundingClientRect();
        if (!spotAt || !r.width) return;
        const x = spotAt.right ? (document.documentElement.clientWidth || innerWidth) - r.right : r.left,
          y = spotAt.low ? innerHeight - r.bottom : r.top;
        if (Math.abs(x - spotAt.x) > Math.max(40, r.width / 4) || Math.abs(y - spotAt.y) > Math.max(40, r.height / 4))
          w.setAttribute('data-ivu-own', '');
      }

      function placeWindows() {
        const l = now(),
          bar = el('bar'),
          r = bar && bar.getBoundingClientRect();
        const wide = !!r && r.width > 0 && !matchMedia(PHONE).matches,
          moved = wide && (l.vertical || !!l.pos.bar || !!l.size);
        const own = popOf(l, 'own'),
          pop = popOf(l, 'game'),
          z = CSS.supports('zoom', '0.8') ? pop.z / 100 : 1,
          sized = wide && (z !== 1 || pop.h > 0);
        let css = '';
        spotAt = null;
        if (moved || sized) {
          const high = pop.h || Math.min(620, innerHeight - 200),
            g = spot(r, l.vertical, high);
          spotAt = g.at;
          const at = q =>
            (g.css + 'max-height:' + Math.max(160, g.room) + 'px;max-width:' + Math.max(260, g.wide) + 'px;').replace(
              /([\d.]+)px/g,
              (m, n) => +(n / q).toFixed(2) + 'px',
            );
          if (moved || !sized) css += rule('#window:not([data-ivu-own])', at(1));
          if (sized)
            css += rule(
              '#window:not([data-ivu-own]):not([data-view^="map"])',
              at(z) +
                'box-sizing:border-box;height:' +
                Math.round(high / z) +
                'px;' +
                (z === 1 ? '' : 'zoom:' + z + ';'),
            );
        }
        put(spotStyle, css);
        checkWindow();
        win.shape({ h: own.h, z: own.z });
      }

      function apply() {
        put(pageStyle, buildStyle(now()));
        placeWindows();
        dressOthers();
      }

      // ------------------------------------------------------------
      // Saving and undo
      // ------------------------------------------------------------
      let undoing = null,
        undoTimer = 0;

      function change(fn, message) {
        if (locked()) {
          say('Original game can’t be changed. Pick another layout first.');
          return;
        }
        const before = message ? copy(store) : null;
        fn(now());
        done(before, message);
      }

      function done(before, message) {
        save();
        remark();
        ensureChat();
        syncButtons();
        apply();
        paint();
        if (message) {
          undoing = { before, after: copy(store) };
          say(message, true);
        }
      }

      function say(text, withUndo) {
        $('msg').textContent = text;
        $('undo').classList.toggle('hidden', !withUndo);
        $('bar-msg').classList.toggle('red', !!withUndo);
        $('bar-msg').classList.remove('hidden');
        clearTimeout(undoTimer);
        undoTimer = setTimeout(() => {
          undoing = null;
          $('bar-msg').classList.add('hidden');
        }, UNDO_MS);
      }

      // Undoes a reset and keeps the changes made after it.
      function takeBack(before, after, now) {
        const same = (a, b) => JSON.stringify(a) === JSON.stringify(b),
          all = (test, ...v) => v.every(test);
        const plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
        const merge = (b, a, n, key) => {
          if (same(a, n)) return b;
          if (same(a, b)) return n;
          if (all(Array.isArray, b, a, n) && key !== 'order')
            return [
              ...b.filter(x => n.includes(x) || !a.includes(x)),
              ...n.filter(x => !a.includes(x) && !b.includes(x)),
            ];
          if (!all(plain, b, a, n)) return n;
          const out = {};
          for (const k of new Set([...Object.keys(b), ...Object.keys(n)])) {
            const v = merge(b[k], a[k], n[k], k);
            if (v !== undefined) out[k] = v;
          }
          return out;
        };
        const layout = (b, a, n) => {
          const out = merge(b, a, n);
          if (n.vertical !== a.vertical || !same(n.pos.bar, a.pos.bar)) {
            out.vertical = n.vertical;
            out.pos = Object.assign({}, out.pos, { bar: n.pos.bar });
            if (!n.pos.bar) delete out.pos.bar;
          }
          return out;
        };
        const nb = before.layouts.length,
          na = after.layouts.length;
        const at = i => (nb === na ? i : nb !== na + 1 || i === before.active ? -1 : i > before.active ? i - 1 : i);
        const out = merge(
          Object.assign({}, before, { layouts: 0 }),
          Object.assign({}, after, { layouts: 0 }),
          Object.assign({}, now, { layouts: 0 }),
        );
        out.layouts = before.layouts
          .map((b, i) => {
            const j = at(i);
            return after.layouts[j] && now.layouts[j] ? layout(b, after.layouts[j], now.layouts[j]) : b;
          })
          .concat(now.layouts.slice(na));
        out.active = now.active >= na ? now.active - na + nb : before.active;
        for (const k in out.keys)
          if (
            out.keys[k] &&
            !same(out.keys[k], now.keys[k]) &&
            Object.keys(now.keys).some(o => o !== k && now.keys[o] === out.keys[k] && out.keys[o] === out.keys[k])
          )
            out.keys[k] = '';
        return out;
      }

      const toggle = (list, k) => {
        const i = list.indexOf(k);
        if (i < 0) list.push(k);
        else list.splice(i, 1);
      };

      function anchor(x, y, w, h) {
        const vw = document.documentElement.clientWidth || innerWidth,
          vh = innerHeight;
        x = Math.max(0, Math.min(vw - w, x));
        y = Math.max(0, Math.min(vh - h, y));
        const dx = x + w / 2 - vw / 2,
          dy = y + h / 2 - vh / 2;
        const near = n => (Math.abs(n - EDGE) < 8 ? EDGE : Math.round(n));
        return {
          h: Math.abs(dx) < 8 ? 'c' : dx < 0 ? 'l' : 'r',
          x: near(dx < 0 ? x : vw - x - w),
          v: Math.abs(dy) < 8 ? 'c' : dy < 0 ? 't' : 'b',
          y: near(dy < 0 ? y : vh - y - h),
          w: Math.ceil(w),
          t: Math.ceil(h),
        };
      }

      function exact(key) {
        const r = el(key).getBoundingClientRect(),
          a = anchor(r.left, r.top, r.width, r.height);
        const vw = document.documentElement.clientWidth || innerWidth,
          vh = innerHeight;
        if (a.h === 'c') {
          a.h = 'l';
          a.x = Math.round(r.left);
        }
        if (a.v === 'c') {
          a.v = r.top < vh - r.bottom ? 't' : 'b';
          a.y = Math.round(a.v === 't' ? r.top : vh - r.bottom);
        }
        if (a.h === 'r') a.x = Math.round(vw - r.right);
        return a;
      }

      // Placeholder that keeps the top row in place.
      function pinRow(l) {
        for (const k of HUD)
          if (!l.pos[k] && el(k) && el(k).getBoundingClientRect().width)
            l.pos[k] = Object.assign(exact(k), { home: true });
      }

      const moved = (l, k) => !!l.pos[k] && !l.pos[k].home;
      const upright = () => ({ h: 'r', x: EDGE, v: 'c', y: 0, w: 0, t: 0, home: true });

      // Moves the minimap aside for a vertical bar.
      function makeRoom(l) {
        if (!l.vertical || moved(l, 'bar') || (moved(l, 'map') && moved(l, 'chunk'))) return;
        put(pageStyle, buildStyle(l));
        pinRow(l);
        for (const k of ['map', 'chunk']) {
          const p = l.pos[k];
          if (p && p.home && p.h === 'r' && p.x < EDGE + 100) p.x = EDGE + 100;
        }
      }

      function resetPlace(l, k) {
        if (k === 'bar') {
          if (l.vertical) l.pos.bar = upright();
          else delete l.pos.bar;
        } else if (!PARTS[k].hud) delete l.pos[k];
        else {
          const row = {};
          for (const o of HUD) {
            if (l.pos[o]) row[o] = l.pos[o];
            delete l.pos[o];
          }
          if (HUD.some(o => o !== k && row[o] && !row[o].home)) {
            put(pageStyle, buildStyle(l));
            row[k] = Object.assign(exact(k), { home: true });
            Object.assign(l.pos, row);
          }
        }
        makeRoom(l);
      }

      function settleChunk() {
        const l = now(),
          m = el('map');
        if (locked() || l.pos.chunk || !l.pos.map || !m || !present('chunk')) return;
        const a = m.getBoundingClientRect(),
          b = el('chunk').getBoundingClientRect();
        if (!a.width) return;
        const below = a.bottom + 8 + b.height <= innerHeight,
          vw = document.documentElement.clientWidth || innerWidth;
        const x = Math.max(0, Math.min(vw - b.width, a.left + a.width / 2 > vw / 2 ? a.right - b.width : a.left)),
          y = below ? a.bottom + 8 : Math.max(0, a.top - 8 - b.height);
        const p = anchor(x, y, b.width, b.height);
        if (p.h === 'c') Object.assign(p, { h: 'l', x: Math.round(x) });
        if (p.v === 'c') Object.assign(p, { v: 't', y: Math.round(y) });
        l.pos.chunk = Object.assign(p, { home: true });
        save();
        apply();
      }

      function turn(l) {
        l.vertical = !l.vertical;
        if (l.vertical) l.pos.bar = upright();
        else delete l.pos.bar;
        if (l.vertical) makeRoom(l);
        else for (const k of ['map', 'chunk']) if (l.pos[k] && l.pos[k].home) resetPlace(l, k);
      }

      // ------------------------------------------------------------
      // Panel
      // ------------------------------------------------------------
      const host = document.createElement('div');
      host.id = HOST_ID;
      const shadow = host.attachShadow({ mode: 'open' });
      const SLIDERS =
        '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        [
          [24, '#5fc46b', '#3f9b4d', 62],
          [48, '#f7cf4d', '#d3a52c', 30],
          [72, '#f0708a', '#c94f6b', 54],
        ]
          .map(
            ([y, light, dark, x]) =>
              '<rect x="8" y="' +
              (y - 5) +
              '" width="80" height="10" rx="5" fill="#8d96a7"/><circle cx="' +
              x +
              '" cy="' +
              (y + 2) +
              '" r="12" fill="' +
              dark +
              '"/><circle cx="' +
              x +
              '" cy="' +
              y +
              '" r="12" fill="' +
              light +
              '"/>',
          )
          .join('') +
        '</svg>';
      shadow.innerHTML = `
<style>
:host { all: initial; }
* { box-sizing: border-box; }
.hidden { display: none !important; }
.ui { font: 500 14px/1.4 Montserrat, system-ui, sans-serif; color: #e6eaf2; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; min-height: 36px; padding: 0 12px; background: #262c37; border: 1px solid #3a4252; border-radius: 9px; font-weight: 600; }
button:hover { background: #303846; }
button:disabled { opacity: .45; cursor: default; }
button:focus-visible, input:focus-visible, .box:focus-visible { outline: 2px solid #f2c14e; outline-offset: 2px; }
.main { background: #f2eee6; border-color: #f2eee6; color: #252b3b; font-weight: 700; }
.main:hover { background: #ffffff; }
.panel { position: fixed; z-index: 99998; width: min(380px, calc(100vw - 20px)); display: flex; flex-direction: column; background: #1c2029; border-radius: 16px; box-shadow: 0 6px 0 #0c0e13, 0 0 0 1px #2e3440; }
.head { display: flex; align-items: center; gap: 4px; padding: 10px 10px 0 16px; }
.head b { flex: 1; font-size: 18px; font-weight: 800; }
.tabs { display: flex; gap: 2px; padding: 6px 10px; border-bottom: 2px solid #262c37; }
.tab { flex: 1 1 auto; background: none; border-color: transparent; padding: 0 6px; }
.tab.on { background: #262c37; }
.x { width: 34px; padding: 0; }
.body { flex: 1 1 0; min-height: 0; overflow-y: auto; padding: 12px 14px 14px; scrollbar-width: thin; scrollbar-color: #59627a transparent; }
h3 { margin: 16px 0 6px; font-size: 14px; font-weight: 700; }
#mine h3 { margin-top: 16px; }
h3.first { margin-top: 0; }
.add { display: flex; gap: 6px; margin: 6px 0; }
.add .clr { flex: 1; }
.row.left > button { flex: 0 1 auto; }
#keys .key { width: 112px; font-weight: 700; }
#keys .key.wait { background: #f2c14e; border-color: #f2c14e; color: #252b3b; }
#keys .key.none { color: #a7afbe; font-weight: 500; }
#g-v { min-width: 84px; text-align: center; font-weight: 600; }
p { margin: 6px 0; color: #a7afbe; font-size: 13px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.chip { display: flex; align-items: stretch; border: 1px solid #4f9d5c; border-radius: 9px; background: #262c37; overflow: hidden; }
.chip.off { border: 1px dashed #7c879a; background: none; }
.chip button { min-height: 38px; background: none; border: 0; border-radius: 0; padding: 0 9px; }
.chip button:hover { background: #303846; }
.chip button:focus-visible { outline-offset: -2px; }
.chip .t { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 6px; text-align: left; font-size: 13px; line-height: 1.2; }
.chip .t span { color: #a7afbe; font-size: 12px; font-weight: 500; }
.chip .go { border-left: 1px dashed #7c879a; font-size: 12px; }
.row { display: flex; flex-wrap: wrap; gap: 6px; }
.row > button { flex: 1; }
.on2 { border: 2px solid #6fd07e; }
.line { display: flex; align-items: center; gap: 6px; padding: 3px 0; }
.line span { flex: 1; }
.line button { width: 36px; padding: 0; }
label { display: block; }
select { width: 100%; height: 38px; padding: 0 8px; background: #14181f; color: inherit; font: inherit; border: 1px solid #3a4252; border-radius: 9px; }
.line select { width: 190px; }
#f-inks .line span { font-weight: 700; background: #14181f; border-radius: 8px; padding: 6px 10px; }
#f-inks input { flex: 0 0 60px; }
.check { display: flex; align-items: center; gap: 10px; min-height: 36px; }
.check input { width: 18px; height: 18px; margin: 0; accent-color: #6fd07e; }
.range { display: flex; justify-content: space-between; }
input[type=range] { width: 100%; margin: 4px 0 0; accent-color: #6fd07e; }
input[type=text] { width: 100%; height: 38px; padding: 0 36px 0 10px; background: #14181f; border: 1px solid #3a4252; border-radius: 9px; }
.clr { position: relative; display: block; }
.clr button { position: absolute; right: 3px; top: 3px; min-height: 32px; width: 32px; padding: 0; background: none; border: 0; }
.msg { display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-top: 2px solid #262c37; }
.msg.red { background: #3b2128; border-top-color: #ff6b6b; color: #ffe3e3; }
.msg span { flex: 1; }
.msg button { min-height: 34px; padding: 0 16px; background: #14181f; border: 2px solid #ff6b6b; color: #ff8585; font-size: 15px; font-weight: 800; }
.msg button:hover { background: #ff6b6b; color: #14181f; }
.corner { position: fixed; right: 10px; bottom: 10px; z-index: 99997; width: 44px; height: 44px; padding: 6px; opacity: .55; }
.corner:hover, .corner:focus-visible, .corner.flash { opacity: 1; }
.flash { animation: pulse 1s ease-in-out infinite; }
@keyframes pulse { 50% { box-shadow: 0 0 0 3px var(--ivu-flash), 0 0 18px 4px var(--ivu-flash); } }
.edit { position: fixed; inset: 0; z-index: 2147483647; background: rgba(8,10,14,.12); }
.box { position: absolute; border: 2px dashed #ffffff; border-radius: 12px; cursor: grab; touch-action: none; min-height: 40px; }
.box.sel { border: 3px solid #f2c14e; z-index: 2; }
.box .tag { position: absolute; left: 4px; top: 4px; display: flex; flex-wrap: wrap; gap: 4px; max-width: calc(100% - 8px); white-space: nowrap; }
.box .tag b { padding: 5px 10px; background: #f2eee6; color: #252b3b; border-radius: 8px; pointer-events: none; }
.box.sel .tag b { background: #f2c14e; }
.box .tag button { min-height: 0; padding: 4px 10px; }
.box.tall .tag { flex-wrap: nowrap; max-width: none; left: auto; right: calc(100% + 8px); }
.box.tall.near .tag { right: auto; left: calc(100% + 8px); }
.size { position: absolute; right: -3px; width: 34px; height: 34px; min-height: 0; padding: 0; background: #f2c14e; border: 0; color: #252b3b; touch-action: none; }
.size:hover { background: #ffd56b; }
.tools { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 3; width: min(340px, calc(100vw - 20px)); padding: 14px 16px 16px; background: #1c2029; border: 2px solid #f2c14e; border-radius: 16px; cursor: move; touch-action: none; max-height: calc(100vh - 20px); overflow-y: auto; }
.tabs .tab { padding: 0 2px; }
#pick-layer { cursor: crosshair; outline: none; }
#pick-box { position: absolute; border: 3px solid #f2c14e; border-radius: 12px; background: rgba(242,193,78,.12); pointer-events: none; }
#pick-tip { position: absolute; left: 50%; top: 10px; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; max-width: calc(100vw - 20px); padding: 8px 8px 8px 16px; background: #1c2029; border: 2px solid #f2c14e; border-radius: 12px; cursor: default; }
#w-demo { margin-top: 10px; padding: 12px; background: linear-gradient(135deg, #55663a, #6d5a3c); border-radius: 9px; }
#w-demo > div { padding: 8px 12px 12px; }
#w-demo span { display: block; margin: 2px 0 8px; font-size: 13px; }
#w-demo i { display: inline-block; width: 38px; height: 38px; margin-right: 6px; border-radius: 8px; }
#p-pop label.slide { display: block; margin-top: 12px; }
.look { margin: 10px 0; padding: 10px 0 0; border-top: 2px solid #262c37; cursor: default; }
.look b { font-size: 14px; white-space: nowrap; }
.look .line { padding: 6px 0 0; }
.look p { margin: 0; font-size: 12px; min-height: 34px; }
.swatches { display: flex; gap: 6px; margin-top: 8px; }
.swatches button, input[type=color] { flex: 1; min-width: 0; min-height: 32px; height: 32px; padding: 0; border: 2px solid #59627a; border-radius: 8px; cursor: pointer; }
.swatches .sel { border-color: #f2eee6; box-shadow: 0 0 0 2px #f2c14e; }
input[type=color] { background: #262c37; padding: 2px; }
.tools b { font-size: 17px; }
@media (prefers-reduced-motion: reduce) { .flash { animation: none; box-shadow: 0 0 0 3px var(--ivu-flash); } }
</style>
<button class="ui corner hidden" id="corner" aria-label="Open Style" title="Style">${SLIDERS}</button>
<section class="ui panel hidden" id="panel" aria-label="Style">
  <div class="head"><b>Style</b><button class="x" id="close" aria-label="Close" title="Close">✕</button></div>
  <div class="tabs"><button class="tab" id="t-show">Show</button><button class="tab" id="t-bar">Bar</button><button class="tab" id="t-stat">Status</button><button class="tab" id="t-chat">Chat</button><button class="tab" id="t-pop">Pop-ups</button><button class="tab" id="t-keys">Keys</button><button class="tab" id="t-lay">Layouts</button></div>
  <div class="body" id="p-show">
    <div class="row" id="quick"></div>
    <div class="row" style="margin-top:6px"><button id="turn"></button><button class="main" id="edit">Move &amp; Edit Things</button></div>
    <h3>Bar buttons</h3><div class="grid" id="chips"></div>
    <h3>On screen</h3><div class="grid" id="parts"></div>
  </div>
  <div class="body" id="p-bar">
    <div class="range"><span>Button size</span><span id="size-v"></span></div>
    <input type="range" id="size" min="44" max="90" aria-label="Button size">
    <label class="check"><input type="checkbox" id="names">Show button names</label>
    <h3>Order</h3><div id="order"></div>
  </div>
  <div class="body" id="p-stat"><h3 class="first">Status box lines</h3><div id="lines"></div><p>The activity name and the Stop button always stay. This is saved with each layout.</p></div>
  <div class="body" id="p-chat">
    <p id="c-lock">Chat changes are off while Original game is selected.</p>
    <div class="row" style="margin-bottom:14px"><button id="c-s-msg">Messages</button><button id="c-s-font">Fonts and colors</button></div>
    <div id="c-font">
    <label class="line"><span>Font</span><select id="f-f"></select></label>
    <div id="f-other"><span class="clr"><input type="text" id="f-in" maxlength="50" placeholder="Name of a font on your PC" aria-label="Font name" autocomplete="off" spellcheck="false"><button type="button" id="f-x" class="hidden" aria-label="Clear" title="Clear">✕</button></span></div>
    <p id="f-none">That font isn’t on this PC, so chat keeps its normal one.</p>
    <label class="line"><span>Boldness</span><select id="f-w"><option value="0">Game default</option><option value="400">Normal</option><option value="700">Bold</option><option value="900">Extra bold</option></select></label>
    <label style="display:block;margin-top:8px"><span class="range"><span>Text size</span><span id="f-sv"></span></span><input type="range" id="f-s" min="10" max="28" step="1"></label>
    <label class="check"><input type="checkbox" id="f-o">Dark outline around letters</label>
    <h3>Colors</h3><div id="f-inks"></div>
    <button id="f-reset" style="width:100%;margin-top:10px">Reset fonts and colors</button>
    <p>Saved with each layout. Titles and special names always keep the look the game gives them.</p>
    </div>
    <div id="c-msg">
    <h3 class="first">Added tabs</h3>
    <label class="check"><input type="checkbox" data-c="drops">Drops: your own drops, chests and caskets</label>
    <label class="check"><input type="checkbox" data-c="you">You: your own activity</label>
    <p>Each keeps its last 50 lines, even after a reload. New lines are collected while the game’s All tab, or one of these, is open.</p>
    <button id="c-clear" style="width:100%">Clear both tabs</button>
    <h3>Repeated messages</h3>
    <label class="check"><input type="checkbox" data-c="combine">Combine into one line with a ×N count</label>
    <div class="line"><span>Count repeats within</span><button id="g-less" aria-label="Less time">−</button><b id="g-v"></b><button id="g-more" aria-label="More time">+</button></div>
    <p id="c-old">Your older Chat Dedupe script is running, so this is paused. Turn that script off in Tampermonkey and reload to use it.</p>
    <h3>Highlight in chat</h3>
    <form class="add" id="m-form"><span class="clr"><input type="text" id="m-in" maxlength="50" placeholder="Your name, an item…" aria-label="Word or phrase to highlight" autocomplete="off"><button type="button" id="m-x" class="hidden" aria-label="Clear" title="Clear">✕</button></span><button>Add</button></form>
    <div class="row left" id="m-list"></div>
    <h3>Hide from chat</h3>
    <label class="check"><input type="checkbox" data-c="others">Other players’ drops</label>
    <label class="check"><input type="checkbox" data-c="news">Other announcements</label>
    <form class="add" id="w-form"><span class="clr"><input type="text" id="w-in" maxlength="50" placeholder="Word or phrase" aria-label="Word or phrase to hide" autocomplete="off"><button type="button" id="w-x" class="hidden" aria-label="Clear" title="Clear">✕</button></span><button>Hide</button></form>
    <div class="row left" id="w-list"></div>
    <p>Private messages and your own drops are never hidden.</p>
    <label class="check"><input type="checkbox" id="c-peek">Show hidden messages for now</label>
    <h3>Minimized chat</h3>
    <label class="check"><input type="checkbox" data-c="full">Show the whole last message</label>
    </div>
  </div>
  <div class="body" id="p-pop">
    <p id="w-lock">Pop-up changes are off while Original game is selected.</p>
    <div class="row"><button id="w-s-own">This plugin</button><button id="w-s-game">The game</button></div>
    <div class="grid" id="w-others" style="margin-top:6px"></div>
    <button id="w-see" style="width:100%;margin-top:6px">Open it next to Style</button>
    <button id="w-add" style="width:100%;margin-top:6px" title="Change a window of another plugin">Add a window</button>
    <p id="w-about"></p>
    <div id="w-demo"><div><b>Backpack</b><span>This is how it will look</span><i></i><i></i><i></i><i></i></div></div>
    <h3>Color</h3><div class="swatches" id="w-sw" style="margin-top:0"></div>
    <label class="line"><span>Any color</span><input type="color" id="w-c" style="flex:0 0 90px"></label>
    <label class="slide"><span class="range"><span>Transparency</span><span id="w-av"></span></span><input type="range" id="w-a" min="0" max="100"></label>
    <label class="slide"><span class="range"><span>Round corners</span><span id="w-rv"></span></span><input type="range" id="w-r" min="0" max="30"></label>
    <label class="slide"><span class="range"><span>Height</span><span id="w-hv"></span></span><input type="range" id="w-h" min="300" step="10"></label>
    <div class="line" style="margin-top:8px"><span>Text and window size</span><button id="w-less" aria-label="Smaller">−</button><b id="w-zv" style="min-width:52px;text-align:center"></b><button id="w-more" aria-label="Bigger">+</button></div>
    <div class="row" style="margin-top:10px"><button id="w-reset"></button><button id="w-both"></button></div>
    <button id="w-gone" style="width:100%;margin-top:6px">Remove from this list</button>
    <p>Saved with each layout. A pop-up never gets taller than your screen has room for.</p>
  </div>
  <div class="body" id="p-keys">
    <p id="k-lock">Your keys are off while Original game is selected.</p>
    <p style="margin-top:0">Click a key, then press the new one. Hidden buttons work too. <b>Backspace</b> removes the key and <b>Esc</b> cancels.</p>
    <div id="keys"></div>
    <button id="k-reset" style="width:100%;margin-top:10px">Reset all keys</button>
    <p>Your keys are the same in every layout. If the game uses a key for something else, your choice wins.</p>
  </div>
  <div class="body" id="p-lay">
    <div id="layouts" class="grid"></div>
    <div id="mine"><h3>Name</h3>
      <span class="clr"><input type="text" id="name" maxlength="30" aria-label="Layout name" autocomplete="off"><button id="name-x" aria-label="Clear" title="Clear">✕</button></span>
      <div class="row" style="margin-top:8px"><button id="reset">Reset layout</button><button id="del">Delete layout</button></div></div>
    <h3>Backup</h3><button id="backups" style="width:100%">Open backups</button>
    <input type="file" id="file" accept=".json,application/json" class="hidden">
  </div>
  <div class="msg hidden" id="bar-msg" role="status"><span id="msg"></span><button id="undo">Undo</button></div>
</section>
<div class="ui edit hidden" id="pick-layer" tabindex="-1"><div id="pick-box" class="hidden"></div>
  <div id="pick-tip" role="dialog" aria-label="Add a window"><b id="pick-t"></b><button id="pick-x">Cancel</button></div></div>
<div class="ui edit hidden" id="edit-layer"><div class="tools" id="tools" role="dialog" aria-label="Move &amp; Edit Things"><b id="edit-t"></b>
  <p>Drag any outlined part, or select it to change its color or use the arrow keys. Hidden parts look faded here.</p>
  <div class="grid"><button id="e-turn"></button><button id="e-home">Reset positions</button><button id="e-undo">Undo</button><button id="e-cancel">Cancel</button></div>
  <button id="e-all" style="width:100%;margin-top:6px" title="Hidden parts and buttons stay hidden">Reset everything to default</button>
  <div class="look"><b id="l-t"></b>
    <div class="swatches" id="l-sw"></div>
    <label class="line"><span id="l-ct">Any color</span><input type="color" id="l-c" style="flex:0 0 90px"></label>
    <label style="display:block;margin-top:8px"><span class="range"><span>Transparency</span><span id="l-av"></span></span><input type="range" id="l-a" min="0" max="100" step="1"></label>
    <label class="check" style="margin-top:4px"><input type="checkbox" id="l-thru"><span id="l-thru-t">Click through this box</span></label>
    <p id="l-thru-h"></p>
    <div class="grid" style="margin-top:8px"><button id="l-reset">Reset look</button><button id="l-all">Use for all parts</button></div></div>
  <button class="main" id="e-save" style="width:100%;margin-top:8px">Save</button></div></div>`;
      document.body.appendChild(host);
      const $ = id => shadow.getElementById(id);

      for (const type of ['keydown', 'keyup', 'keypress']) {
        host.addEventListener(type, e => {
          const t = e.composedPath()[0];
          if (editing || picking || (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ''))) e.stopPropagation();
        });
      }

      let view = 'show',
        page = 'msg',
        pop = 'own',
        otherFont = false;
      const inkRows = {};
      const FONTS = [
        ['', 'Game default'],
        ['Montserrat', 'Game menus'],
        ['Arial', 'Arial'],
        ['Verdana', 'Verdana'],
        ['Tahoma', 'Tahoma'],
        ['Trebuchet MS', 'Trebuchet'],
        ['Georgia', 'Georgia'],
        ['Times New Roman', 'Times New Roman'],
        ['Comic Sans MS', 'Comic Sans'],
        ['Consolas', 'Typewriter'],
      ];
      const make = (tag, text, cls, click) => {
        const e = document.createElement(tag);
        if (text) e.textContent = text;
        if (cls) e.className = cls;
        if (click) e.addEventListener('click', click);
        return e;
      };

      function chip(name, shown, always, click, go) {
        const box = make('div', '', 'chip' + (shown ? '' : ' off'));
        const main = make('button', name, 't', click);
        main.append(make('span', always ? 'Always' : shown ? 'Shown' : 'Hidden'));
        main.setAttribute('aria-pressed', String(shown));
        main.disabled = always;
        box.append(main);
        if (go) {
          const b = make('button', 'Open', 'go', go);
          b.setAttribute('aria-label', 'Open ' + name);
          box.append(b);
        }
        return box;
      }

      const drawn = {};

      function list(id, data, build) {
        const sig = JSON.stringify(data);
        if (drawn[id] === sig) return;
        drawn[id] = sig;
        $(id).replaceChildren(...build());
      }

      function choose(i) {
        store.active = i;
        setTimeout(settleChunk);
        $('bar-msg').classList.add('hidden');
        undoing = null;
        done();
      }

      function paint() {
        if (!open) return;
        const l = now(),
          all = buttons(),
          lock = locked();
        for (const [t, id] of [
          ['show', 'show'],
          ['bar', 'bar'],
          ['stat', 'stat'],
          ['chat', 'chat'],
          ['pop', 'pop'],
          ['keys', 'keys'],
          ['lay', 'lay'],
        ]) {
          $('p-' + id).classList.toggle('hidden', view !== t);
          $('t-' + id).classList.toggle('on', view === t);
        }
        const names = store.layouts.map(x => x.name);
        const layoutButtons = () =>
          [...store.layouts.map((x, i) => [x.name, i]), ['Original game', -1]].map(([n, i]) => {
            const b = make('button', n, store.active === i ? 'on2' : '', () => choose(i));
            b.setAttribute('aria-pressed', String(store.active === i));
            return b;
          });
        if (view === 'show') {
          list('quick', [names, store.active], layoutButtons);
          list('chips', [all.map(b => [b.key, b.name]), l.off, lock], () =>
            all.map(b => {
              const shown = !l.off.includes(b.key),
                own = b.key === 'Style';
              return chip(
                b.name,
                shown,
                own,
                () => change(x => toggle(x.off, b.key)),
                shown
                  ? null
                  : () => {
                      const live = buttons().find(o => o.key === b.key);
                      if (live) live.b.click();
                    },
              );
            }),
          );
          const here = Object.keys(PARTS).filter(present);
          list('parts', [l.hide, lock, here], () => {
            const any = here.some(k => !l.hide.includes(k));
            return [
              ...here.map(k => chip(PARTS[k].name, !l.hide.includes(k), false, () => change(x => toggle(x.hide, k)))),
              make('button', any ? 'Hide everything' : 'Show everything', '', () =>
                change(x => {
                  x.hide = any ? Object.keys(PARTS) : [];
                }),
              ),
            ];
          });
          $('turn').textContent = l.vertical ? 'Turn bar horizontal' : 'Turn bar vertical';
        } else if (view === 'bar') {
          $('size').value = l.size || 58;
          $('size-v').textContent = l.size ? l.size + ' px' : 'Game default';
          $('names').checked = l.names;
          $('size').disabled = $('names').disabled = lock;
          list('order', [all.map(b => [b.key, b.name]), lock], () =>
            all.map((b, i) => {
              const row = make('div', '', 'line');
              const step = (d, label, sign) => {
                const a = make('button', sign, '', () =>
                  change(x => {
                    const keys = buttons().map(o => o.key),
                      at = keys.indexOf(b.key);
                    [keys[at], keys[at + d]] = [keys[at + d], keys[at]];
                    x.order = keys;
                  }),
                );
                a.setAttribute('aria-label', 'Move ' + b.name + ' ' + label);
                a.disabled = lock || i + d < 0 || i + d >= all.length;
                return a;
              };
              row.append(make('span', b.name), step(-1, 'earlier', '↑'), step(1, 'later', '↓'));
              return row;
            }),
          );
        } else if (view === 'stat') {
          list('lines', [l.lines, lock], () =>
            Object.keys(LINES).map(k => {
              const row = make('label', '', 'check'),
                box = make('input');
              box.type = 'checkbox';
              box.checked = !l.lines.includes(k);
              box.disabled = lock;
              box.addEventListener('change', () => change(x => toggle(x.lines, k)));
              row.append(box, LINES[k][0]);
              return row;
            }),
          );
        } else if (view === 'chat') {
          const c = store.chat,
            f = l.font,
            font = page === 'font';
          for (const k of ['msg', 'font']) {
            $('c-' + k).classList.toggle('hidden', page !== k);
            $('c-s-' + k).classList.toggle('on2', page === k);
            $('c-s-' + k).setAttribute('aria-pressed', String(page === k));
          }
          if (font) {
            const known = FONTS.some(o => o[0] === f.f),
              typing = otherFont || !known;
            $('f-f').value = typing ? '?' : f.f;
            $('f-other').classList.toggle('hidden', !typing);
            if (shadow.activeElement !== $('f-in')) $('f-in').value = typing ? f.f : '';
            $('f-x').classList.toggle('hidden', !$('f-in').value);
            $('f-none').classList.toggle('hidden', hasFont(f.f));
            $('f-w').value = String(f.w);
            $('f-s').value = f.s || 15;
            $('f-sv').textContent = f.s ? f.s + ' px' : 'Game default';
            $('f-o').checked = f.o;
            for (const k in INKS) {
              const [name, pick, back] = inkRows[k],
                v = f.c[k] || INKS[k][1];
              name.style.color = v;
              if (pick.value !== v) pick.value = v;
              back.disabled = lock || !f.c[k];
              pick.disabled = lock;
            }
            for (const id of ['f-f', 'f-in', 'f-w', 'f-s', 'f-o']) $(id).disabled = lock;
            $('f-reset').disabled = lock || JSON.stringify(f) === JSON.stringify(plainFont());
          }
          $('c-lock').classList.toggle('hidden', !lock);
          shadow.querySelectorAll('[data-c]').forEach(b => {
            b.checked = c[b.dataset.c];
          });
          $('c-old').classList.toggle('hidden', !oldScript());
          $('g-v').textContent = c.gap + (c.gap === 1 ? ' minute' : ' minutes');
          $('g-less').disabled = c.gap <= 1;
          $('g-more').disabled = c.gap >= 60;
          $('c-peek').checked = peek;
          $('c-clear').disabled = !log.drops.length && !log.you.length;
          list('m-list', c.marks, () =>
            c.marks.map(w => {
              const b = make('button', w + '  ✕', '', () =>
                changeChat(x => {
                  x.marks = x.marks.filter(o => o !== w);
                }),
              );
              b.setAttribute('aria-label', 'Stop highlighting ' + w);
              return b;
            }),
          );
          list('w-list', c.words, () =>
            c.words.map(w => {
              const b = make('button', w + '  ✕', '', () =>
                changeChat(x => {
                  x.words = x.words.filter(o => o !== w);
                }),
              );
              b.setAttribute('aria-label', 'Stop hiding ' + w);
              return b;
            }),
          );
        } else if (view === 'pop') {
          const o = popOf(l, pop),
            usual = popHeight(),
            most = Math.max(700, Math.floor((innerHeight - 100) / 10) * 10);
          $('w-lock').classList.toggle('hidden', !lock);
          if (!kinds().includes(pop)) pop = 'own';
          const other = otherOf(pop),
            many = kinds().length > 2;
          list('w-others', [store.others, pop], () =>
            kinds()
              .slice(2)
              .map(k => {
                const b = make('button', otherOf(k).name, pop === k ? 'on2' : '', () => {
                  pop = k;
                  paint();
                });
                b.setAttribute('aria-pressed', String(pop === k));
                return b;
              }),
          );
          $('w-add').disabled = lock;
          $('w-gone').classList.toggle('hidden', !other);
          $('w-see').classList.toggle('hidden', !other || onScreen(findOther(other)) || !opener(other));
          for (const k of ['own', 'game']) {
            $('w-s-' + k).classList.toggle('on2', pop === k);
            $('w-s-' + k).setAttribute('aria-pressed', String(pop === k));
          }
          $('w-about').textContent = other
            ? onScreen(findOther(other))
              ? 'A window of another plugin. You see it change right away.'
              : 'A window of another plugin. It isn’t open now.'
            : pop === 'own'
              ? 'Loot, XP Tracker, Style and the gear page. You see it change right here.'
              : 'Backpack, Gear, Combat and the others on the bar. The map, the bank and other large ones take the colors but keep their size.';
          $('w-demo').classList.toggle('hidden', pop !== 'game');
          const c = popColors(o),
            d = $('w-demo').firstChild;
          Object.assign(d.style, {
            background: c.bg,
            color: c.ink,
            borderRadius: o.r + 'px',
            textShadow: c.glow,
            boxShadow: '0 6px 0 ' + c.shadow,
          });
          d.querySelector('span').style.cssText = '--c:' + c.muted + ';color:var(--c)';
          for (const i of d.querySelectorAll('i')) i.style.background = c.tile;
          [...$('w-sw').children].forEach((b, i) => {
            const on = i ? o.c === SWATCHES[i] : !o.c;
            b.classList.toggle('sel', on);
            b.setAttribute('aria-pressed', String(on));
            b.disabled = lock;
          });
          if (shadow.activeElement !== $('w-c')) $('w-c').value = o.c || plainColor();
          $('w-sw').firstChild.style.background = plainColor();
          $('w-h').min = other ? Math.min(300, Math.max(60, Math.floor(usual / 20) * 10)) : 300;
          $('w-h').max = most;
          for (const [id, v, text] of [
            ['a', o.a, o.a + '%'],
            ['r', o.r, o.r === cornersOf(pop) ? 'Default' : o.r + ' px'],
            ['h', o.h || usual, o.h ? o.h + ' px' : 'Default'],
          ]) {
            if ($('w-' + id).value !== String(v)) $('w-' + id).value = v;
            $('w-' + id + 'v').textContent = text;
          }
          $('w-zv').textContent = o.z + '%';
          $('w-less').disabled = lock || o.z <= 80;
          $('w-more').disabled = lock || o.z >= 130;
          for (const id of ['c', 'a', 'r', 'h', 'both']) $('w-' + id).disabled = lock;
          $('w-both').textContent = many ? 'Use for all' : 'Use for both';
          $('w-reset').textContent = other
            ? 'Reset this window'
            : pop === 'own'
              ? 'Reset this plugin’s'
              : 'Reset the game’s';
          $('w-reset').disabled = lock || !l.win[pop];
        } else if (view === 'keys') {
          $('k-lock').classList.toggle('hidden', !lock);
          $('k-reset').disabled = !Object.keys(store.keys).length;
          list('keys', [all.map(b => [b.key, b.name, keyFor(b), gameKey(b), custom(b)]), listening], () =>
            all.map(b => {
              const row = make('div', '', 'line'),
                id = keyFor(b),
                wait = listening === b.key;
              const k = make(
                'button',
                wait ? 'Press a key…' : id ? keyName(id) : 'None',
                'key' + (wait ? ' wait' : id ? '' : ' none'),
                () => {
                  listening = wait ? '' : b.key;
                  paint();
                },
              );
              k.setAttribute(
                'aria-label',
                b.name + ' key: ' + (wait ? 'press a key' : id ? keyName(id) : 'none') + '. Click to change',
              );
              const back = make('button', '↺', '', () => setKey(b, gameKey(b), true));
              back.title = gameKey(b) ? 'Back to the game’s key, ' + keyName(gameKey(b)) : 'Back to no key';
              back.setAttribute('aria-label', b.name + ': ' + back.title);
              back.disabled = !custom(b);
              row.append(make('span', b.name), k, back);
              return row;
            }),
          );
        } else {
          list('layouts', [names, store.active], () => [
            ...layoutButtons(),
            make('button', 'New layout', '', () => {
              if (store.layouts.length >= 20) {
                say('20 layouts is the most you can have.');
                return;
              }
              const c = copy(now());
              c.name = 'Layout ' + (store.layouts.length + 1);
              store.layouts.push(c);
              choose(store.layouts.length - 1);
            }),
          ]);
          $('mine').classList.toggle('hidden', lock);
          if (shadow.activeElement !== $('name')) $('name').value = l.name;
          $('name-x').classList.toggle('hidden', !$('name').value);
          $('del').disabled = store.layouts.length < 2;
        }
      }

      $('t-show').addEventListener('click', () => {
        view = 'show';
        paint();
      });
      $('t-bar').addEventListener('click', () => {
        view = 'bar';
        paint();
      });
      $('t-lay').addEventListener('click', () => {
        view = 'lay';
        paint();
      });
      $('t-keys').addEventListener('click', () => {
        view = 'keys';
        paint();
      });
      for (const id of ['show', 'bar', 'stat', 'chat', 'lay'])
        $('t-' + id).addEventListener('click', () => {
          listening = '';
        });
      $('k-reset').addEventListener('click', () => {
        const b = copy(store);
        store.keys = {};
        listening = '';
        done(b, 'All keys reset.');
      });
      $('t-stat').addEventListener('click', () => {
        view = 'stat';
        paint();
      });
      $('t-pop').addEventListener('click', () => {
        view = 'pop';
        listening = '';
        paint();
      });
      for (const k of ['own', 'game'])
        $('w-s-' + k).addEventListener('click', () => {
          pop = k;
          paint();
        });
      const plainColor = () => (otherOf(pop) ? otherOf(pop).c : BASE);
      const popHeight = () =>
        otherOf(pop) ? otherOf(pop).h : pop === 'own' ? 660 : Math.max(300, Math.min(620, innerHeight - 200));
      // Changes a window setting; defaults are not stored.
      const setPop = (f, v, plain) =>
        change(l => {
          const w = { ...l.win[pop] };
          if (v === plain) delete w[f];
          else w[f] = v;
          if (Object.keys(w).length) l.win[pop] = w;
          else delete l.win[pop];
        });
      $('w-c').addEventListener('input', () => setPop('c', $('w-c').value, plainColor()));
      $('w-a').addEventListener('input', () => setPop('a', Number($('w-a').value), 0));
      $('w-r').addEventListener('input', () => setPop('r', Number($('w-r').value), cornersOf(pop)));
      $('w-h').addEventListener('input', () => setPop('h', Number($('w-h').value), Math.round(popHeight() / 10) * 10));
      for (const [id, d] of [
        ['less', -5],
        ['more', 5],
      ])
        $('w-' + id).addEventListener('click', () =>
          setPop('z', Math.min(130, Math.max(80, popOf(now(), pop).z + d)), 100),
        );
      $('w-reset').addEventListener('click', () =>
        change(l => {
          delete l.win[pop];
        }, 'Pop-ups reset.'),
      );
      $('w-both').addEventListener('click', () =>
        change(
          l => {
            for (const to of kinds())
              if (to !== pop) {
                if (l.win[pop]) l.win[to] = { ...l.win[pop] };
                else delete l.win[to];
              }
          },
          kinds().length > 2
            ? 'All of these windows look the same now.'
            : pop === 'own'
              ? 'The game’s pop-ups look the same now.'
              : 'This plugin’s pop-ups look the same now.',
        ),
      );
      $('w-gone').addEventListener('click', () => {
        const k = pop,
          o = otherOf(k);
        if (!o) return;
        const b = copy(store);
        delete store.others[k.slice(1)];
        for (const l of store.layouts) delete l.win[k];
        pop = 'own';
        done(b, o.name + ' looks like before again.');
      });

      // Pointing at a window.
      function endPick(key, e) {
        stopPick();
        if (key) pop = key;
        view = 'pop';
        if (e && key !== 'own') win.beside(e);
        else setOpen(true);
        syncButtons();
      }

      function stopPick() {
        picking = false;
        $('pick-layer').classList.add('hidden');
      }

      // The bar stays free while pointing, so that a window can be opened with its button.
      function cutOut() {
        const bar = el('bar'),
          r = bar && bar.getBoundingClientRect(),
          W = innerWidth,
          H = innerHeight,
          layer = $('pick-layer'),
          low = !r || r.top + r.height / 2 > H / 2;
        layer.style.clipPath =
          r && r.width
            ? 'path(evenodd, "M0 0H' +
              W +
              'V' +
              H +
              'H0Z M' +
              r.left +
              ' ' +
              r.top +
              'H' +
              r.right +
              'V' +
              r.bottom +
              'H' +
              r.left +
              'Z")'
            : '';
        $('pick-tip').style.top = low ? '10px' : 'auto';
        $('pick-tip').style.bottom = low ? 'auto' : '10px';
      }

      onDocument(
        'click',
        e => {
          const b = picking && e.target && e.target.closest ? e.target.closest('.dock-b') : null;
          if (b) {
            pressed = OURS.includes(keyOf(b)) ? '' : keyOf(b);
            $('pick-box').classList.add('hidden');
            $('pick-t').textContent = 'Now click the window you want to change.';
          }
        },
        true,
      );
      $('w-see').addEventListener('click', () => {
        const k = pop,
          o = otherOf(k),
          b = o && opener(o);
        if (!b) return;
        setOpen(false);
        b.click();
        // Some windows are made only when they open.
        let tries = 0;
        const wait = () => {
          const e = findOther(o);
          if (onScreen(e)) {
            dressOthers();
            view = 'pop';
            pop = k;
            win.beside(e);
            return;
          }
          if (++tries < 10) setTimeout(wait, 100);
          else {
            setOpen(true);
            say('Its window didn’t open. Click Add a window and open it yourself.');
          }
        };
        wait();
      });

      function aim(e) {
        const w = windowAt(e.clientX, e.clientY),
          r = w.e && w.e.getBoundingClientRect();
        $('pick-box').classList.toggle('hidden', !r);
        if (r)
          Object.assign($('pick-box').style, {
            left: r.left - 3 + 'px',
            top: r.top - 3 + 'px',
            width: r.width + 6 + 'px',
            height: r.height + 6 + 'px',
          });
        $('pick-t').textContent = w.e ? w.name : w.why;
        return w;
      }

      $('w-add').addEventListener('click', () => {
        if (locked()) return;
        picking = true;
        pressed = '';
        setOpen(false);
        cutOut();
        $('pick-t').textContent = 'Open the window you want to change with its button on the bar, then click it.';
        $('pick-box').classList.add('hidden');
        $('pick-layer').classList.remove('hidden');
        $('pick-layer').focus();
        syncButtons();
      });
      $('pick-x').addEventListener('click', () => endPick());
      $('pick-layer').addEventListener('pointermove', e => {
        if (!e.target.closest('#pick-tip')) aim(e);
      });
      $('pick-layer').addEventListener('click', e => {
        if (e.target.closest('#pick-tip')) return;
        const w = aim(e);
        if (!w.e) return;
        const key = w.key || addOther(w.e),
          known = otherOf(key || '');
        if (w.key && known && litButton()) known.btn = litButton();
        if (known) done();
        endPick(key, w.e);
      });
      $('t-chat').addEventListener('click', () => {
        view = 'chat';
        paint();
      });
      shadow.querySelectorAll('[data-c]').forEach(b =>
        b.addEventListener('change', () =>
          changeChat(c => {
            c[b.dataset.c] = b.checked;
          }),
        ),
      );
      for (const k of ['msg', 'font'])
        $('c-s-' + k).addEventListener('click', () => {
          page = k;
          otherFont = false;
          paint();
        });
      $('f-f').append(
        ...[...FONTS, ['?', 'Another font…']].map(([v, n]) => {
          const o = new Option(n, v);
          if (v && v !== '?') o.style.fontFamily = '"' + v + '"';
          return o;
        }),
      );
      $('f-f').addEventListener('change', () => {
        const v = $('f-f').value;
        otherFont = v === '?';
        if (otherFont) {
          paint();
          $('f-in').focus();
        } else
          change(l => {
            l.font.f = v;
          });
      });
      $('f-in').addEventListener('input', () => {
        otherFont = true;
        change(l => {
          l.font.f = fontName($('f-in').value);
        });
      });
      $('f-x').addEventListener('click', () => {
        otherFont = true;
        $('f-in').value = '';
        change(l => {
          l.font.f = '';
        });
        $('f-in').focus();
      });
      $('f-w').addEventListener('change', () =>
        change(l => {
          l.font.w = Number($('f-w').value);
        }),
      );
      $('f-s').addEventListener('input', () =>
        change(l => {
          const n = Number($('f-s').value);
          l.font.s = n === 15 ? 0 : n;
        }),
      );
      $('f-o').addEventListener('change', () =>
        change(l => {
          l.font.o = $('f-o').checked;
        }),
      );
      $('f-reset').addEventListener('click', () => {
        otherFont = false;
        change(l => {
          l.font = plainFont();
        }, 'Fonts and colors reset.');
      });
      for (const k in INKS) {
        const row = make('div', '', 'line'),
          pick = make('input'),
          name = make('span', INKS[k][0]);
        pick.type = 'color';
        pick.setAttribute('aria-label', INKS[k][0] + ' color');
        pick.addEventListener('input', () =>
          change(l => {
            if (pick.value === INKS[k][1]) delete l.font.c[k];
            else l.font.c[k] = pick.value;
          }),
        );
        const back = make('button', '↺', '', () =>
          change(l => {
            delete l.font.c[k];
          }, INKS[k][0] + ' color reset.'),
        );
        back.title = 'Back to the game’s color';
        back.setAttribute('aria-label', INKS[k][0] + ': ' + back.title);
        inkRows[k] = [name, pick, back];
        row.append(name, pick, back);
        $('f-inks').append(row);
      }
      const GAPS = [1, 2, 5, 10, 15, 30, 60];
      $('g-less').addEventListener('click', () =>
        changeChat(c => {
          c.gap = [...GAPS].reverse().find(g => g < c.gap) || 1;
        }),
      );
      $('g-more').addEventListener('click', () =>
        changeChat(c => {
          c.gap = GAPS.find(g => g > c.gap) || 60;
        }),
      );
      $('c-peek').addEventListener('change', () => {
        peek = $('c-peek').checked;
        apply();
      });
      $('m-in').addEventListener('input', () => $('m-x').classList.toggle('hidden', !$('m-in').value));
      $('m-x').addEventListener('click', () => {
        $('m-in').value = '';
        $('m-x').classList.add('hidden');
        $('m-in').focus();
      });
      $('m-form').addEventListener('submit', e => {
        e.preventDefault();
        const w = $('m-in').value.trim().toLowerCase();
        $('m-in').value = '';
        $('m-x').classList.add('hidden');
        if (w)
          changeChat(c => {
            if (!c.marks.includes(w)) c.marks.push(w);
          });
      });
      $('w-in').addEventListener('input', () => $('w-x').classList.toggle('hidden', !$('w-in').value));
      $('w-x').addEventListener('click', () => {
        $('w-in').value = '';
        $('w-x').classList.add('hidden');
        $('w-in').focus();
      });
      $('w-form').addEventListener('submit', e => {
        e.preventDefault();
        const w = $('w-in').value.trim().toLowerCase();
        $('w-in').value = '';
        $('w-x').classList.add('hidden');
        if (w)
          changeChat(c => {
            if (!c.words.includes(w)) c.words.push(w);
          });
      });
      $('c-clear').addEventListener('click', () => {
        const old = { drops: log.drops, you: log.you };
        Object.assign(log, { drops: [], you: [] });
        unread = 0;
        saveLog();
        drawLog();
        paint();
        undoing = { log: old };
        say('Both tabs cleared.', true);
      });
      $('turn').addEventListener('click', () => change(turn));
      $('size').addEventListener('input', () =>
        change(l => {
          const n = Number($('size').value);
          l.size = n === 58 ? 0 : n;
        }),
      );
      $('names').addEventListener('change', () =>
        change(l => {
          l.names = $('names').checked;
        }),
      );
      $('name').addEventListener('input', () =>
        change(l => {
          l.name = $('name').value.trim() || 'Layout';
        }),
      );
      $('name-x').addEventListener('click', () => {
        $('name').value = '';
        $('name-x').classList.add('hidden');
        $('name').focus();
      });
      $('reset').addEventListener('click', () =>
        change(() => {
          store.layouts[store.active] = blank(now().name);
        }, 'Layout reset.'),
      );
      $('del').addEventListener('click', () =>
        change(() => {
          store.layouts.splice(store.active, 1);
          store.active = Math.max(0, store.active - 1);
        }, 'Layout deleted.'),
      );
      $('undo').addEventListener('click', () => {
        if (!undoing) return;
        if (undoing.log) {
          for (const k of ['drops', 'you']) log[k] = [...undoing.log[k], ...log[k]].slice(-LOG_MAX);
          saveLog();
        } else store = cleanAll(takeBack(undoing.before, undoing.after, store));
        undoing = null;
        $('bar-msg').classList.add('hidden');
        done();
      });
      $('backups').addEventListener('click', () => backups.open());

      // ------------------------------------------------------------
      // Hotkeys
      // ------------------------------------------------------------
      let listening = '';
      const gameKey = b => {
        const m = (b.b.title || '').match(/\((shift\s*\+\s*)?([^\s()]|F\d{1,2})\)\s*$/i);
        return m ? (m[1] ? 'shift+' : '') + (m[2].length === 1 ? m[2].toLowerCase() : m[2].toUpperCase()) : '';
      };
      const custom = b => Object.hasOwn(store.keys, b.key);
      const keyFor = b => (custom(b) ? store.keys[b.key] : gameKey(b));
      const keyName = id => id.replace('shift+', 'Shift + ').replace(/(^| )([a-z])$/, (m, a, c) => a + c.toUpperCase());

      function keyId(e) {
        const k = /^Digit\d$/.test(e.code) ? e.code.slice(5) : e.key.length === 1 ? e.key.toLowerCase() : e.key;
        return (e.shiftKey ? 'shift+' : '') + k;
      }

      function setKey(b, id, back) {
        const before = copy(store),
          lost = id ? buttons().filter(o => o.key !== b.key && keyFor(o) === id) : [];
        for (const o of lost) store.keys[o.key] = '';
        if (id === gameKey(b)) delete store.keys[b.key];
        else store.keys[b.key] = id;
        listening = '';
        if (lost.length)
          done(before, keyName(id) + ' was on ' + lost.map(o => o.name).join(' and ') + ', which now has no key.');
        else if (back) done(before, b.name + ' key reset.');
        else done();
      }

      const swallowed = new Set();

      function catchKey(e) {
        const stop = () => {
          e.preventDefault();
          e.stopImmediatePropagation();
          swallowed.add(e.code);
        };
        if (picking) {
          if (e.key === 'Escape') {
            stop();
            endPick();
          }
          return;
        }
        if (listening) {
          const at = e.composedPath()[0];
          if (at && (/^(INPUT|TEXTAREA|SELECT)$/.test(at.tagName || '') || at.isContentEditable)) {
            listening = '';
            paint();
            return;
          }
          if (/^(Shift|Control|Alt|Meta|AltGraph|CapsLock)$/.test(e.key)) return;
          stop();
          const b = buttons().find(o => o.key === listening);
          if (!b || e.key === 'Escape') {
            listening = '';
            paint();
            return;
          }
          if (e.key === 'Backspace' || e.key === 'Delete') {
            setKey(b, '');
            return;
          }
          const id = keyId(e);
          if (e.ctrlKey || e.altKey || e.metaKey || !KEY_OK.test(id)) {
            say('That key is needed elsewhere. Pick a letter, number, symbol or F-key.');
            return;
          }
          setKey(b, id);
          return;
        }
        if (locked() || editing || e.ctrlKey || e.altKey || e.metaKey || e.isComposing || !e.key) return;
        const t = e.composedPath()[0];
        if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || '') || t.isContentEditable)) return;
        if (document.body.matches('.titling, .peeking')) return;
        const id = keyId(e),
          all = buttons(),
          hit = all.find(b => custom(b) && store.keys[b.key] === id);
        if (hit) {
          stop();
          if (e.repeat) return;
          if (hit.b.isConnected) hit.b.click();
          else if (hit.key === 'Style') setOpen(!open);
        } else if (all.some(b => custom(b) && gameKey(b) && [id, id.replace('shift+', '')].includes(gameKey(b))))
          stop();
      }

      onWindow('keydown', catchKey, true);
      for (const t of ['keypress', 'keyup'])
        onWindow(
          t,
          e => {
            if (!swallowed.has(e.code)) return;
            e.stopImmediatePropagation();
            if (t === 'keyup') swallowed.delete(e.code);
          },
          true,
        );
      onWindow('blur', () => swallowed.clear());

      // ------------------------------------------------------------
      // Moving parts
      // ------------------------------------------------------------
      let before = null,
        steps = [],
        boxes = {},
        selected = 'bar',
        drag = null,
        hold = null;

      function startEdit() {
        if (locked()) {
          say('Original game can’t be changed. Pick another layout first.');
          return;
        }
        if (matchMedia(PHONE).matches) {
          say('Move & Edit Things needs a wider window.');
          return;
        }
        settleChunk();
        before = copy(store);
        steps = [];
        setOpen(false);
        centerTools();
        editing = true;
        if (!present(selected)) selected = 'bar';
        $('edit-layer').classList.remove('hidden');
        apply();
        exampleScore(true);
        for (const k in PARTS) boxes[k] = makeBox(k);
        $('edit-layer').prepend(...Object.values(boxes));
        frame();
        boxes[selected].focus();
      }

      function stopEdit(keep) {
        if (!keep) store = before;
        editing = false;
        drag = null;
        for (const k in boxes) boxes[k].remove();
        boxes = {};
        $('edit-layer').classList.add('hidden');
        done();
        syncButtons();
        exampleScore(false);
      }

      const step = () => {
        steps.push(copy(store));
        if (steps.length > 50) steps.shift();
      };
      function redo() {
        apply();
        exampleScore(true);
        frame();
      } // The score may follow the top bar

      const SWATCHES = [BASE, '#000000', '#3a2a1c', '#1f3524', '#1b2f4a', '#3b2145', '#4a1f26', '#e9dfc7'];
      const SWATCH_NAMES = ['Game default', 'Black', 'Brown', 'Green', 'Blue', 'Purple', 'Red', 'Parchment'];
      let sliding = false;

      function look(fn, live) {
        if (!sliding) step(); // One undo step per drag
        sliding = !!live;
        const l = now(),
          o = l.look[selected] || { c: '', a: null };
        fn(o);
        if (o.c || o.a !== null) l.look[selected] = o;
        else delete l.look[selected];
        redo();
      }

      $('l-sw').append(
        ...SWATCHES.map((c, i) => {
          const b = make('button', '', '', () =>
            look(o => {
              o.c = i ? c : '';
            }),
          );
          b.style.background = c;
          b.title = SWATCH_NAMES[i];
          b.setAttribute('aria-label', SWATCH_NAMES[i]);
          return b;
        }),
      );
      $('w-sw').append(
        ...SWATCHES.map((c, i) => {
          const b = make('button', '', '', () => setPop('c', c === BASE ? plainColor() : c, plainColor()));
          b.style.background = c;
          b.title = SWATCH_NAMES[i];
          b.setAttribute('aria-label', SWATCH_NAMES[i]);
          return b;
        }),
      );
      $('l-c').addEventListener('input', () =>
        look(o => {
          o.c = $('l-c').value;
        }, true),
      );
      $('l-a').addEventListener('input', () =>
        look(o => {
          const n = Number($('l-a').value);
          o.a = n === fadeOf(selected) ? null : n;
        }, true),
      );
      for (const id of ['l-c', 'l-a'])
        $(id).addEventListener('change', () => {
          sliding = false;
        });
      $('l-thru').addEventListener('change', () => {
        if (!Object.hasOwn(THRU, selected)) return;
        step();
        toggle(now().thru, selected);
        redo();
      });
      $('l-reset').addEventListener('click', () =>
        look(o => {
          o.c = '';
          o.a = null;
        }),
      );
      $('l-all').addEventListener('click', () => {
        step();
        const l = now(),
          o = l.look[selected],
          fade = o && (o.a === null ? fadeOf(selected) : o.a);
        for (const k in PARTS) {
          const a = fade === fadeOf(k) ? null : fade;
          if (o && (o.c || a !== null)) l.look[k] = { c: o.c, a };
          else delete l.look[k];
        }
        redo();
      });

      function drawLook(l) {
        const o = l.look[selected] || { c: '', a: null },
          fade = o.a === null ? fadeOf(selected) : o.a,
          map = selected === 'map';
        $('l-t').textContent = PARTS[selected].name + (map ? ': frame & transparency' : ': color & transparency');
        $('l-ct').textContent = map ? 'Any frame color' : 'Any color';
        [...$('l-sw').children].forEach((b, i) => {
          const on = i ? o.c === SWATCHES[i] : !o.c;
          b.classList.toggle('sel', on);
          b.setAttribute('aria-pressed', String(on));
        });
        if (shadow.activeElement !== $('l-c')) $('l-c').value = o.c || BASE;
        $('l-a').max = map ? 90 : 100;
        $('l-a').value = fade;
        $('l-av').textContent = fade + '%';
        $('l-reset').disabled = !l.look[selected];
        const can = Object.hasOwn(THRU, selected);
        $('l-thru').disabled = !can;
        $('l-thru').checked = selected === 'score' || (can && l.thru.includes(selected));
        $('l-thru-t').style.opacity = can ? '' : '.5';
        $('l-thru-h').textContent = can
          ? THRU[selected][2]
          : selected === 'score'
            ? 'Clicks always go through the raid points.'
            : selected === 'map'
              ? 'Not available for the minimap, so it always works. Clicks only pass when it’s hidden.'
              : 'Not available for the bottom bar, so its buttons always work.';
      }

      function frame() {
        if (!editing) return;
        const l = now();
        drawLook(l);
        $('edit-t').textContent = 'Editing ' + l.name;
        $('e-turn').textContent = l.vertical ? 'Turn bar horizontal' : 'Turn bar vertical';
        $('e-undo').disabled = !steps.length;
        for (const k in boxes) {
          const e = el(k),
            r = e && e.getBoundingClientRect(),
            b = boxes[k];
          b.classList.toggle('hidden', !r || !r.width);
          if (!r || !r.width) continue;
          Object.assign(b.style, {
            left: r.left + 'px',
            top: r.top + 'px',
            width: r.width + 'px',
            height: r.height + 'px',
          });
          b.classList.toggle('sel', k === selected);
          b.classList.toggle('tall', r.width < 140);
          b.classList.toggle('near', r.left < innerWidth / 2);
          b.querySelector('.flip').textContent = l.hide.includes(k) ? 'Show' : 'Hide';
          b.querySelector('.place').classList.toggle('hidden', !moved(l, k));
          const back = b.querySelector('.back');
          if (back) back.classList.toggle('hidden', !l.chat);
          const s = b.querySelector('.size');
          if (s) {
            const up = !l.pos.chat || l.pos.chat.v !== 't';
            s.style.top = up ? '-3px' : 'auto';
            s.style.bottom = up ? 'auto' : '-3px';
          }
        }
        dodge();
      }

      function moveTo(k, x, y) {
        const l = now(),
          r = el(k).getBoundingClientRect();
        if (PARTS[k].hud) pinRow(l);
        l.pos[k] = anchor(x, y, r.width, r.height);
        redo();
      }

      function makeBox(k) {
        const b = make('div', '', 'box');
        b.tabIndex = 0;
        b.setAttribute('role', 'group');
        b.setAttribute('aria-label', PARTS[k].name + '. Drag or use the arrow keys to move it');
        const tag = make('div', '', 'tag');
        const flip = make('button', '', 'flip', () => {
          step();
          toggle(now().hide, k);
          redo();
        });
        tag.append(make('b', PARTS[k].name), flip);
        const spotBack = make('button', 'Reset position', 'place', () => {
          step();
          resetPlace(now(), k);
          redo();
          b.focus();
        });
        spotBack.title = 'Back to where the game puts it';
        tag.append(spotBack);
        if (k === 'chat') {
          const back = make('button', 'Reset size', 'back', () => {
            step();
            now().chat = null;
            redo();
            b.focus();
          });
          back.title = 'Back to the game’s own chat size';
          tag.append(back);
        }
        b.append(tag);
        const grab = (target, begin, move) => {
          target.addEventListener('pointerdown', e => {
            if (e.button || (e.target !== target && e.target.closest('button'))) return;
            e.stopPropagation();
            e.preventDefault();
            b.focus();
            selected = k;
            target.setPointerCapture(e.pointerId);
            const r = el(k).getBoundingClientRect();
            drag = Object.assign({ target, x: e.clientX, y: e.clientY, r, moved: false, old: copy(store) }, begin());
            frame();
          });
          target.addEventListener('pointermove', e => {
            if (!drag || drag.target !== target) return;
            const dx = e.clientX - drag.x,
              dy = e.clientY - drag.y;
            if (!drag.moved && Math.hypot(dx, dy) < 3) return;
            if (!drag.moved) {
              drag.moved = true;
              steps.push(drag.old);
            }
            move(dx, dy);
          });
          for (const end of ['pointerup', 'pointercancel'])
            target.addEventListener(end, () => {
              if (drag) {
                drag = null;
                frame();
              }
            });
        };
        grab(
          b,
          () => ({}),
          (dx, dy) => moveTo(k, drag.r.left + dx, drag.r.top + dy),
        );
        if (k === 'chat') {
          const s = make('button', '⤢', 'size');
          s.setAttribute('aria-label', 'Drag to resize chat');
          b.append(s);
          grab(
            s,
            () => {
              const log = document.querySelector(tab ? '#chat .ivu-log' : '#chat .chat-b'),
                p = now().pos.chat;
              if (p)
                now().pos.chat = Object.assign(exact('chat'), {
                  h: 'l',
                  x: Math.round(el('chat').getBoundingClientRect().left),
                });
              return { h: log ? log.getBoundingClientRect().height : 250, up: !p || p.v !== 't' };
            },
            (dx, dy) => {
              now().chat = {
                w: num(drag.r.width + dx, 300, 1200, 400),
                h: num(drag.h + (drag.up ? -dy : dy), 60, Math.max(100, innerHeight - 110), 250),
              };
              redo();
            },
          );
        }
        b.addEventListener('focus', () => {
          selected = k;
          frame();
        });
        b.addEventListener('keydown', e => {
          const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
          if (!d || e.target !== b) return;
          e.preventDefault();
          step();
          const r = el(k).getBoundingClientRect();
          moveTo(k, r.left + d[0], r.top + d[1]);
        });
        return b;
      }

      $('tools').addEventListener('pointerdown', e => {
        if (e.button || e.target.closest('button, input, label, .look')) return;
        const b = $('tools').getBoundingClientRect();
        hold = { x: e.clientX - b.left - b.width / 2, y: e.clientY - b.top - b.height / 2 };
        $('tools').setPointerCapture(e.pointerId);
      });
      $('tools').addEventListener('pointermove', e => {
        if (!hold) return;
        const b = $('tools').getBoundingClientRect(),
          fit = (n, size, max) => Math.max(size / 2, Math.min(max - size / 2, n)) + 'px';
        $('tools').style.left = fit(e.clientX - hold.x, b.width, innerWidth);
        $('tools').style.top = fit(e.clientY - hold.y, b.height, innerHeight);
      });
      for (const end of ['pointerup', 'pointercancel'])
        $('tools').addEventListener(end, () => {
          hold = null;
        });

      $('edit').addEventListener('click', startEdit);
      $('e-turn').addEventListener('click', () => {
        step();
        turn(now());
        redo();
      });
      $('e-home').addEventListener('click', () => {
        step();
        Object.assign(now(), { pos: {}, vertical: false, chat: null });
        redo();
      });
      $('e-all').addEventListener('click', () => {
        step();
        Object.assign(now(), { pos: {}, vertical: false, chat: null, size: 0, look: {}, thru: [], font: plainFont() });
        redo();
      });
      $('e-undo').addEventListener('click', () => {
        if (steps.length) {
          store = steps.pop();
          redo();
        }
      });
      $('e-cancel').addEventListener('click', () => stopEdit(false));
      $('e-save').addEventListener('click', () => stopEdit(true));

      // ------------------------------------------------------------
      // Game bar button
      // ------------------------------------------------------------
      let dock = null,
        sizer = null;
      const win = addWindow({
        label: 'Style',
        name: 'Style',
        mark: 'data-ivu',
        el: $('panel'),
        icon() {
          const holder = document.createElement('span');
          holder.innerHTML = SLIDERS;
          holder.firstChild.setAttribute('class', 'dock-e');
          return holder.firstChild;
        },
        anchor: () => (now().hide.includes('bar') || !(dock && dock.isConnected) ? $('corner') : null),
        onButton(button) {
          dock = button;
          syncButtons();
        },
        onBar(bar) {
          if (sizer) sizer.disconnect();
          sizer = new ResizeObserver(() => {
            placeWindows();
            if (editing) frame();
          });
          sizer.observe(bar);
        },
        show(on) {
          open = on;
          if (on && picking) stopPick();
          listening = '';
          $('panel').classList.toggle('hidden', !open);
          paint();
          syncButtons();
        },
      });
      const setOpen = to => win.set(to);

      function syncButtons() {
        const gone = now().hide.includes('bar') || !(dock && dock.isConnected);
        $('corner').classList.toggle('hidden', editing || picking || !gone);
        // Passes on the flash of a hidden button.
        const lit = !gone && now().off.length === 0 ? null : document.querySelector('.dock-b.ivt-flash');
        const pass = !!lit && (gone || now().off.includes(keyOf(lit)));
        const color = pass ? lit.style.getPropertyValue('--ivt-flash') || '#f7c948' : '';
        for (const [b, cls, on] of [
          [dock, 'ivu-flash', pass && !gone],
          [$('corner'), 'flash', pass && gone],
        ]) {
          if (!b) continue;
          if (on) b.style.setProperty('--ivu-flash', color);
          b.classList.toggle(cls, on);
        }
      }

      $('close').addEventListener('click', () => setOpen(false));
      $('corner').addEventListener('click', () => setOpen(!open));

      function tick() {
        watchChat();
        if (!editing) {
          apply();
          settleChunk();
        }
        if (picking) cutOut();
        paint();
        syncButtons();
      }

      // Moves the toolbar away from the selected part.
      function dodge() {
        const t = $('tools'),
          e = el(selected);
        t.style.opacity = drag && drag.moved ? '.25' : '';
        if (drag || hold || !e) return;
        const w = t.offsetWidth,
          h = t.offsetHeight,
          W = innerWidth,
          H = innerHeight,
          a = t.getBoundingClientRect();
        const over = (x, y, k) => {
          const p = el(k),
            q = p && p.getBoundingClientRect();
          const pad = q && q.width < 140 ? 270 : 6;
          return !q || !q.width
            ? 0
            : Math.max(0, Math.min(x + w, q.right + pad) - Math.max(x, q.left - pad)) *
                Math.max(0, Math.min(y + h, q.bottom + 6) - Math.max(y, q.top - 6));
        };
        const cost = (x, y) => over(x, y, selected) * 20 + Object.keys(PARTS).reduce((n, k) => n + over(x, y, k), 0);
        if (!over(a.left, a.top, selected)) return;
        let best = [cost(a.left, a.top) - 1, a.left, a.top];
        for (let i = 0; i <= 8; i++)
          for (const j of [0.5, 0, 1]) {
            const x = EDGE + ((W - w - 2 * EDGE) * i) / 8,
              y = EDGE + (H - h - 2 * EDGE) * j,
              c = cost(x, y);
            if (c < best[0]) best = [c, x, y];
          }
        t.style.left = best[1] + w / 2 + 'px';
        t.style.top = best[2] + h / 2 + 'px';
      }

      const centerTools = () => {
        $('tools').style.left = $('tools').style.top = '';
      };
      onWindow('resize', () => {
        apply();
        centerTools();
        if (editing) frame();
      });

      // ------------------------------------------------------------
      // Start
      // ------------------------------------------------------------
      tick();
      setInterval(tick, 1000);
    },
  });

  // ------------------------------------------------------------
  // Core
  // ------------------------------------------------------------
  (parts => {
    const VERSION = '1.10.0';
    const HOST_ID = 'idlevale-aio';
    const OWN_KEY = 'idlevale-aio-v1';
    const GAME_KEY = 'hollowbrook-proto-v2'; // Read only, never written
    const DB = 'idlevale-aio';
    const STORE = 'backups';
    const KEEP = 10;
    const DAY = 24 * 60 * 60 * 1000;
    // Release notes, newest first.
    const NEWS = [
      [
        '1.10.0',
        [
          'XP Tracker: levels go up to 120 now, like in the game. Skills past 99 show their real level and the time to the next one, and your goal can be up to level 120.',
        ],
        1,
      ],
      [
        '1.9.0',
        [
          'Loot Tracker: golden pets. When a pet drops in gold, it counts as “Golden” with its own odds, picture and alert, and the raid log says so too.',
        ],
        1,
      ],
      ['1.8.3', ['Style: the minimap is no longer an empty brown square after you move something on the screen.']],
      [
        '1.8.2',
        ['Loot Tracker: Loot per hour and Supplies are back on the same line as your kills or clears per hour.'],
      ],
      [
        '1.8.1',
        [
          'Loot Tracker: a failed raid no longer counts as a clear of “Yourraidends”. Those false clears are removed, and your loot stays.',
        ],
      ],
      [
        '1.8.0',
        [
          'Style: Move & Edit Things now has your raid points too. Move them, change their color and transparency, or hide them.',
          'Loot Tracker: a tidier window. Reset All Kill Count and Reset All Kills/hour moved to the bottom of the Overview tab, Loot per hour is a button next to Supplies, and the odds on the Missing tab line up.',
        ],
      ],
      ['1.7.2', ['Loot Tracker: The Crimson Depths now shows your raid points out of 40,000 too.']],
      [
        '1.7.1',
        [
          'Loot Tracker: raid points. See your points on the raid’s card and at the top of the screen, and the points of every room in the raid log. To hide the score on screen, click the gear and look under Windows.',
        ],
        1,
      ],
      ['1.6.3', ['XP Tracker: Fishing and Agility XP from leaping fish now count.']],
      [
        '1.6.2',
        [
          'Style: the Pop-ups tab can now change windows of other plugins too. Click Add a window, open the one you want to change, and click it.',
        ],
        1,
      ],
      [
        '1.5.12',
        [
          'XP Tracker: the level 99 date on a card is the moment you really got there. Skills that were already 99 show none.',
          'XP Tracker: a goal more than a week away shows its date, for example “12d 3h (est Jan 8, 9:15 PM)”.',
        ],
      ],
      [
        '1.5.11',
        [
          'Loot Tracker: the Supplies list has one run-out line, naming the supply that runs out first, like “First out: Scales · 2h left · est 3:45 PM”.',
          'XP Tracker: a skill card shows the day it reached level 99. That date stays, even after a reset.',
        ],
      ],
      [
        '1.5.8',
        [
          'XP Tracker: the goal line on a skill’s card sits below the XP bar and reads like “Goal Level: 85  28m (est 12:49 PM)”.',
        ],
      ],
      ['1.5.7', ['XP Tracker: a skill’s goal and its time show on the card itself, without opening it.']],
      ['1.5.6', ['XP Tracker: a goal shows when you will reach it, for example “38m, about 3:45 PM”.']],
      [
        '1.5.5',
        [
          'XP Tracker: XP, profit and items per hour cover your last 2 hours of training instead of 10 minutes, so they no longer jump after a short break.',
        ],
      ],
      ['1.5.4', ['Loot Tracker: the Overview card shows the sixth drop you’re missing instead of “+1 more”.']],
      [
        '1.5.3',
        [
          'Loot Tracker: loot from your first Crimson Depths raid no longer throws off the supplies per clear when you update from an older version.',
        ],
      ],
      [
        '1.5.2',
        [
          'Loot Tracker: drop chances and run times on the Overview card are easier to read. Hover over a drop to see how many the odds predict.',
        ],
      ],
      [
        '1.5.1',
        [
          'Loot Tracker: Reset All Kill Count no longer misses kills and loot from the moment you press it.',
          'XP Tracker: Undo after a reset keeps the XP, items and profit that came in between.',
          'Loot Tracker: the Maelstrom’s rare drops are on the list of what you’re still missing, and its subdues are in the session history.',
        ],
      ],
      [
        '1.5.0',
        [
          'Loot Tracker: the search on the Loot tab finds monsters, raids and other boxes by name too, and shows all of their loot.',
        ],
      ],
      [
        '1.4.9',
        ['Loot Tracker: View Overview card, in every box of a monster, raid or boss on the Loot tab, opens its card.'],
      ],
      [
        '1.4.8',
        ['XP Tracker: loot from the Maelstrom no longer counts as Fishing profit, only the fish you catch yourself.'],
      ],
      [
        '1.4.7',
        [
          'Loot Tracker: the Maelstrom has its own Overview card, with subdues per hour, run times, drop chances and loot per hour.',
        ],
      ],
      [
        '1.4.6',
        ['XP Tracker: Reset all profit, below the skills, starts the profit of every skill over and keeps your XP.'],
      ],
      [
        '1.4.5',
        [
          'Loot Tracker: the loot of all skilling outfits is in one box, Outfits. People you pickpocket have their proper name, such as Master farmer.',
        ],
      ],
      [
        '1.4.4',
        [
          'Loot Tracker: Fortune crates and Secret caches from all skills are in one box, Crates & caches. Farming and Mining keep their boxes, other skills no longer have one.',
        ],
      ],
      [
        '1.4.3',
        [
          'XP Tracker: Farming’s XP and profit per hour now count the time from one run to the next, instead of only the seconds of picking. They show from your second run on.',
        ],
      ],
      [
        '1.4.2',
        [
          'Buying something and closing the game right after it no longer leaves out what you make or use while you’re away.',
        ],
      ],
      [
        '1.4.1',
        [
          'The Crimson Depths: its loot now has its own box and counts for its drop chances. What was under Raids2 moved there.',
          'XP Tracker: XP from skilling in a raid no longer gets missed when a fight starts right after it.',
        ],
      ],
      [
        '1.4.0',
        [
          'What you do while the game is closed or minimized now counts: kills, loot, supplies, raids, cave runs and XP. Rates only use the time you were busy, so running out of supplies halfway doesn’t lower them.',
          'Raid log: a raid that ends while you’re away shows its loot. If more than one ended, the others share a line.',
        ],
        1,
      ],
      [
        '1.3.4',
        [
          'XP Tracker: the line at the top is now your total profit from all cards. What you make and then alch counts once.',
        ],
      ],
      [
        '1.3.2',
        [
          'XP Tracker: click anywhere on a card to open or close it. Runs out in also shows the time of day, and an open card labels the numbers of each item.',
        ],
      ],
      [
        '1.3.1',
        [
          'What you gain while the game is closed no longer slips into your session, where it could show an impossible XP per hour. The first seconds after you come back now count.',
        ],
      ],
      ['1.3.0', ['XP Tracker: Reset profit on a skill’s card starts its profit over and keeps its XP.']],
      [
        '1.2.0',
        [
          'XP Tracker: every skill you train now has its own card, with the one you’re training on top. Click a card for its goal, profit and items.',
        ],
        1,
      ],
      [
        '1.1.0',
        [
          'Loot: click Loot per hour on the Overview card to see about how many of each item you get in an hour. Rare drops show how long one takes by its odds.',
          'XP Tracker: under Runs out in, you now see the level you’ll finish at and how far you’ll be to the next one.',
        ],
        1,
      ],
      [
        '1.0.1',
        [
          'Loot: when a monster drops something you also use up, such as Nagrath’s scales, Used Supplies now shows the difference. A gain is green with a plus.',
        ],
      ],
      [
        '1.0.0',
        [
          'This is the first public version of IdleVale Toolkit: Loot Tracker, XP Tracker and Style in one plugin.',
          'New versions now install by themselves.',
        ],
      ],
    ];
    const EDGE = 10; // Margin around panels
    const HEIGHT = 660;
    const MAX_ERRORS = 5,
      ERROR_SPAN = 60 * 1000; // Errors within this time before a part is stopped

    if (/^\/(wiki|hiscores)(\.html)?\/?$/i.test(location.pathname)) return;
    if (document.getElementById(HOST_ID)) return; // Installed twice

    const GEAR =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:block;margin:auto">' +
      '<circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>' +
      '<path d="M12 6.4V2.6M12 21.4v-3.8M6.4 12H2.6M21.4 12h-3.8M8.04 8.04 5.35 5.35M18.65 18.65l-2.69-2.69M8.04 15.96l-2.69 2.69M18.65 5.35l-2.69 2.69"/></svg>';

    const host = document.createElement('div');
    host.id = HOST_ID;
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
<style>
:host { all: initial; }
* { box-sizing: border-box; }
[hidden] { display: none !important; }
.ui { font: 500 14px/1.45 Montserrat, system-ui, sans-serif; color: #e6eaf2; }
button { font: inherit; font-weight: 600; color: inherit; min-height: 36px; padding: 0 12px; background: #262c37; border: 1px solid #3a4252; border-radius: 9px; cursor: pointer; }
button:hover { background: #303846; }
button:disabled { opacity: .45; cursor: default; }
button:focus-visible, textarea:focus-visible { outline: 2px solid #f2c14e; outline-offset: 2px; }
.box { position: fixed; z-index: 2147483647; left: 50%; top: 64px; transform: translateX(-50%); width: min(440px, calc(100vw - 20px)); padding: 14px 16px 16px; background: #1c2029; border: 2px solid #f2c14e; border-radius: 16px; }
.box b { display: block; font-size: 17px; font-weight: 800; }
.box p { margin: 8px 0 0; white-space: pre-line; }
.box .row { margin-top: 12px; }
.note + .note { margin-top: 14px; padding-top: 6px; border-top: 2px solid #262c37; }
.row { display: flex; flex-wrap: wrap; gap: 8px; }
.row button { flex: 1; }
.panel { position: fixed; z-index: 99998; width: min(380px, calc(100vw - 20px)); display: flex; flex-direction: column; background: #1c2029; border-radius: 16px; box-shadow: 0 6px 0 #0c0e13, 0 0 0 1px #2e3440; }
.head { display: flex; align-items: center; gap: 4px; padding: 10px 10px 8px 16px; border-bottom: 2px solid #262c37; }
.head b { flex: 1; font-size: 18px; font-weight: 800; }
.head span { color: #a7afbe; font-size: 13px; margin-right: 6px; }
.x { width: 34px; padding: 0; }
#back { flex: none; display: flex; align-items: center; gap: 5px; min-height: 34px; margin: 0 8px 0 -6px; padding: 0 12px 0 8px; }
#sheet h3 { font-size: 17px; font-weight: 800; }
#sheet ul { margin: 0 0 14px; padding-left: 20px; }
#sheet li { margin: 5px 0; }
#sheet .part { align-items: flex-start; }
#sheet .pic { flex: none; width: 34px; height: 34px; }
#sheet .pic > svg, #sheet .pic img { width: 34px; height: 34px; object-fit: contain; }
#sheet .part .t { flex: 1; min-width: 0; }
.go { width: 100%; margin-top: 12px; background: #f2eee6; border-color: #f2eee6; color: #252b3b; font-weight: 700; }
.go:hover { background: #ffffff; }
.body { flex: 1 1 0; min-height: 0; overflow-y: auto; padding: 12px 14px 14px; scrollbar-width: thin; scrollbar-color: #59627a transparent; }
h3 { margin: 18px 0 6px; font-size: 14px; font-weight: 700; }
h3:first-child { margin-top: 0; }
.panel p { margin: 6px 0; color: #a7afbe; font-size: 13px; }
.part, .copy { display: flex; align-items: center; gap: 10px; margin-top: 6px; padding: 8px 10px; background: #262c37; border-radius: 9px; }
.part > :first-child, .copy > :first-child { flex: 1; min-width: 0; }
.part b, .copy b { display: block; font-weight: 700; }
.part small, .copy small { display: block; color: #a7afbe; font-size: 12.5px; overflow-wrap: anywhere; }
.part small.bad { color: #f29b9b; }
.copy small.warn { margin-top: 4px; color: #f2c14e; }
.copy button { background: #303846; }
.copy button.sure, #restore.sure { background: #f2c14e; border-color: #f2c14e; color: #252b3b; }
.pick { flex: none; min-height: 32px; padding: 0 10px; background: #14181f; }
.pick[aria-pressed=true] { background: #3f9b4d; border-color: #4fb35e; color: #ffffff; }
.switch { flex: none; width: 52px; min-height: 30px; height: 30px; padding: 0; border-radius: 15px; position: relative; background: #14181f; }
.switch i { position: absolute; left: 3px; top: 3px; width: 22px; height: 22px; border-radius: 50%; background: #8d96a7; transition: left .12s; }
.switch[aria-checked=true] { background: #3f9b4d; border-color: #4fb35e; }
.switch[aria-checked=true] i { left: 25px; background: #ffffff; }
select { font: inherit; font-weight: 600; height: 36px; padding: 0 8px; background: #14181f; color: #e6eaf2; border: 1px solid #3a4252; border-radius: 9px; }
option { background: #14181f; color: #e6eaf2; }
select:focus-visible { outline: 2px solid #f2c14e; outline-offset: 2px; }
textarea { width: 100%; height: 110px; margin-top: 8px; padding: 8px 10px; background: #14181f; color: #e6eaf2; border: 1px solid #3a4252; border-radius: 9px; font: 12px/1.4 monospace; }
.corner { position: fixed; z-index: 99997; width: 40px; height: 40px; padding: 0; opacity: .7; }
.corner:hover, .corner:focus-visible { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .switch i { transition: none; } }
.lost { position: fixed; z-index: 99997; right: 64px; bottom: 10px; display: flex; gap: 6px; }
@keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 transparent; } 50% { box-shadow: 0 0 0 3px var(--ivt-flash), 0 0 18px 4px var(--ivt-flash); } }
.ivt-flash { animation: pulse 1s ease-in-out infinite; }
</style>
<div class="ui box" role="alert" hidden><b>IdleVale Toolkit</b><div class="text"></div></div>
<button class="ui corner" id="corner" aria-label="IdleVale Toolkit" title="IdleVale Toolkit" hidden>${GEAR}</button>
<div class="ui lost" id="lost" hidden></div>
<section class="ui panel" id="panel" aria-label="IdleVale Toolkit" hidden>
  <div class="head"><button id="back" hidden><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M15 4l-8 8 8 8" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>Back</button><b>IdleVale Toolkit</b><span>v${VERSION}</span><button class="x" id="close" aria-label="Close" title="Close">✕</button></div>
  <div class="body" id="sheet" hidden></div>
  <div class="body" id="main">
    <h3>Parts</h3><div id="parts"></div>
    <div id="elsewhere" hidden><p>You’re playing in another tab, so that one is recording. It moves here when you play here.</p><button id="here">Record here instead</button></div>
    <p>While a part is off, nothing is counted for it. Its saved data stays.</p>
    <div id="chars" hidden><h3>Characters</h3><div id="charList"></div><p>Each character has its own kills, loot and XP totals. Settings and Style are shared. If you gave a character a new name, Move brings its old totals along.</p></div>
    <h3>Alerts</h3><div id="alerts"></div>
    <button id="try" style="width:100%;margin-top:6px" hidden>Try the taskbar and notification</button>
    <label class="part" for="mins"><span>Low means less than</span><select id="mins"><option value="5">5 minutes</option><option value="10">10 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option><option value="60">1 hour</option></select></label>
    <p>For raids and the cave, low means not enough for another run. A click anywhere in the game ends the flashing. Rare drops have their own alert, in Loot under Options.</p>
    <div id="errBox" hidden><button id="errShow">Show error details</button><textarea id="errText" readonly aria-label="Error details" hidden></textarea></div>
    <h3>Windows</h3><div id="sizes"></div>
    <h3 id="backupH">Backup file</h3>
    <div class="row"><button id="out">Save to a file</button><button id="in">Load a file</button></div>
    <p>One file for everything: kills, loot, XP, layouts and settings.</p>
    <div class="copy" id="picked" hidden><div><b id="pickT"></b><small id="pickS"></small></div><button id="restore">Restore</button></div>
    <input type="file" id="file" accept=".json,application/json" hidden>
    <p id="said" role="status" hidden></p>
    <h3>Automatic copies</h3>
    <p style="margin-top:0">One a day, one before each new version, and one before every restore or full Loot reset. The first is always kept. Restoring reloads the page.</p>
    <div id="copies"></div>
    <h3>Help</h3>
    <div class="row"><button id="news">What’s new</button><button id="hello">Welcome page</button></div>
    <button id="report" style="width:100%;margin-top:8px">Copy problem report</button>
    <p id="reportS" role="status">For when something doesn’t work: your browser, settings and recent errors. No names, chat or game data.</p>
    <textarea id="reportT" readonly aria-label="Problem report" hidden></textarea>
  </div>
</section>`;
    dress(shadow);
    const $ = id => shadow.getElementById(id);
    // Hidden together with the game's own interface.
    const pageStyle = document.createElement('style');
    const ours = ':is(' + [HOST_ID, ...parts.map(p => p.host)].map(id => '#' + id).join() + ')';
    pageStyle.textContent =
      'body.titling ' +
      ours +
      ',body.peeking ' +
      ours +
      '{display:none!important}' +
      '@keyframes aio-pulse{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 3px var(--ivt-flash),0 0 18px 4px var(--ivt-flash)}}.ivt-flash{animation:aio-pulse 1s ease-in-out infinite!important}';
    document.head.append(pageStyle);
    document.body.appendChild(host);

    const make = (tag, text, cls) => {
      const e = document.createElement(tag);
      if (text) e.textContent = text;
      if (cls) e.className = cls;
      return e;
    };
    const why = e => String((e && e.message) || e);

    // ------------------------------------------------------------
    // Notices
    // ------------------------------------------------------------
    let notes = [];

    function notice(text, buttons) {
      notes = [...notes.filter(n => n.text !== text), { text, buttons }];
      drawNotes();
    }

    function unnote(text) {
      notes = notes.filter(n => n.text !== text);
      drawNotes();
    }

    function drawNotes() {
      shadow.querySelector('.text').replaceChildren(
        ...notes.map(n => {
          const box = make('div', '', 'note'),
            row = make('div', '', 'row');
          row.append(
            ...n.buttons.map(([label, run, stays]) => {
              const b = make('button', label);
              b.addEventListener('click', () => {
                if (!stays) unnote(n.text);
                if (run) run();
              });
              return b;
            }),
          );
          box.append(make('p', n.text), row);
          return box;
        }),
      );
      shadow.querySelector('.box').hidden = !notes.length;
    }

    const RELOAD = ['Reload page', () => location.reload()],
      CLOSE = ['Close'],
      DETAILS = ['Details', () => setPage(true)];

    // ------------------------------------------------------------
    // Settings
    // ------------------------------------------------------------
    let off = [],
      alerts = {},
      seen = '',
      hello = false,
      savedAt = 0;

    function readOff() {
      off = [];
      seen = '';
      hello = false;
      alerts = {
        stop: true,
        low: true,
        mins: 10,
        sound: false,
        taskbar: true,
        notify: false,
        rare: false,
        raidNotify: false,
        raidFlash: false,
        raidPoints: true,
        compact: false,
      };
      try {
        const saved = JSON.parse(localStorage.getItem(OWN_KEY));
        if (saved && Array.isArray(saved.off)) off = saved.off.filter(id => parts.some(p => p.id === id));
        if (saved && typeof saved.seen === 'string') seen = saved.seen;
        hello = !!saved && saved.hello === true;
        savedAt = saved && saved.savedAt > 0 ? saved.savedAt : 0;
        const a = (saved && saved.alerts) || {};
        for (const k in alerts) if (typeof a[k] === typeof alerts[k]) alerts[k] = a[k];
      } catch (e) {}
    }

    readOff();

    function saveOff() {
      try {
        localStorage.setItem(
          OWN_KEY,
          JSON.stringify({ off, alerts, seen, ...(savedAt ? { savedAt } : {}), ...(hello ? { hello } : {}) }),
        );
      } catch (e) {}
    }

    // ------------------------------------------------------------
    // Game save
    // ------------------------------------------------------------
    let saveText = null,
      saveData = null,
      saveRead = 0,
      game = null;

    function gameSave() {
      const t = Date.now();
      if (Math.abs(t - saveRead) < 100) return game;
      saveRead = t;
      const text = localStorage.getItem(GAME_KEY);
      if (text !== saveText) {
        saveText = text;
        try {
          saveData = JSON.parse(text);
        } catch (e) {
          saveData = null;
        }
      }
      return checkSave(saveData, t);
    }

    // ------------------------------------------------------------
    // Character totals
    // ------------------------------------------------------------
    const CHAR_KEYS = {
      'idlevale-kill-tracker-v1': [
        'lootGroup',
        'lootGlow',
        'lootIcons',
        'lootOptsOpen',
        'lootSort',
        'monsterSort',
        'alertTier',
        'alertSoundUser',
        'alertSound',
        'rarityOverrides',
        'suppliesShown',
        'hourShown',
        'fights',
        'muted',
        'unlisted',
        'quiet',
        'welcomed',
        'backupNever',
        'position',
        'minimized',
      ],
      'idlevale-skilling-tracker-v1': ['prices', 'basis', 'runeCost'],
    };
    const WHO_KEY = 'idlevale-aio-owner',
      charKeys = Object.keys(CHAR_KEYS),
      aside = (k, name) => k + '@' + name;
    const charParts = parts.filter(p => p.keys.some(k => k in CHAR_KEYS));
    const asideKeys = () =>
      Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i))
        .filter(k => k !== null)
        .filter(k => charKeys.some(c => k.startsWith(c + '@') && k.length > c.length + 1));
    const others = () =>
      [...new Set(asideKeys().map(k => k.slice(k.indexOf('@') + 1)))].filter(n => n !== whose()).sort();

    function owner() {
      try {
        const o = JSON.parse(localStorage.getItem(WHO_KEY));
        return o && typeof o.name === 'string' && o.name ? o : null;
      } catch (e) {
        return null;
      }
    }

    const whose = () => {
      const o = owner();
      return o ? o.name : '';
    };

    function putSafe(k, v) {
      localStorage.setItem(k, v);
      if (localStorage.getItem(k) !== v) throw new Error('It did not read back the same.');
    }

    function belongsTo(name) {
      putSafe(WHO_KEY, JSON.stringify({ name }));
      for (const p of charParts) p.who = name;
    }

    function bringOut(name) {
      putSafe(WHO_KEY, JSON.stringify({ name, loading: true }));
      for (const k of charKeys) {
        const v = localStorage.getItem(aside(k, name));
        localStorage.removeItem(k);
        if (v !== null) putSafe(k, v);
      }
      putSafe(WHO_KEY, JSON.stringify({ name }));
      for (const k of charKeys) localStorage.removeItem(aside(k, name));
    }

    function finishMove() {
      const o = owner();
      if (!o) return;
      if (o.loading) bringOut(o.name);
      else for (const k of charKeys) localStorage.removeItem(aside(k, o.name));
    }

    function withSettings(k, kept, now) {
      const read = t => {
        try {
          const v = JSON.parse(t);
          return v && typeof v === 'object' ? v : null;
        } catch (e) {
          return null;
        }
      };
      const from = read(now),
        to = kept === null ? {} : read(kept);
      if (!from || !to) return kept;
      for (const f of kept === null ? ['trackerVersion', ...CHAR_KEYS[k]] : CHAR_KEYS[k])
        if (from[f] !== undefined) to[f] = from[f];
      return JSON.stringify(to);
    }

    function changeTo(name) {
      const from = whose(),
        now = {},
        was = {};
      for (const k of charKeys) {
        now[k] = localStorage.getItem(k);
        was[k] = localStorage.getItem(aside(k, name));
      }
      try {
        for (const k of charKeys)
          if (now[k] === null) localStorage.removeItem(aside(k, from));
          else putSafe(aside(k, from), now[k]);
        for (const k of charKeys) {
          const v = withSettings(k, was[k], now[k]);
          if (v !== null) putSafe(aside(k, name), v);
        }
        bringOut(name);
      } catch (e) {
        for (const k of charKeys) {
          localStorage.removeItem(aside(k, name));
          if (now[k] === null) localStorage.removeItem(k);
          else localStorage.setItem(k, now[k]);
        }
        for (const k of charKeys) if (was[k] !== null) localStorage.setItem(aside(k, name), was[k]);
        localStorage.setItem(WHO_KEY, JSON.stringify({ name: from }));
        for (const k of charKeys) localStorage.removeItem(aside(k, from));
        throw e;
      }
    }

    // Detects a change of character.
    let newName = '',
      newAt = 0,
      moving = false,
      takenAt = 0,
      waiting = null;

    function otherPlayer(name, data, t) {
      let o = owner();
      if (!name) return !!o && t - Math.max(titleAt, loadedAt) < 10000;
      if (!recording || /^((sign|log) ?(in|up)|account)$/i.test(name) || charParts.some(p => p.state === 'old'))
        return false;
      if (!o) {
        // The character these totals belong to.
        const all = lastAll(),
          last = Object.keys(all).sort((a, b) => all[b].at - all[a].at)[0];
        const some = charKeys.some(k => localStorage.getItem(k) !== null);
        try {
          belongsTo((some && last) || name);
        } catch (e) {
          return false;
        }
        o = owner();
      }
      if (o.name === name) {
        newName = '';
        return false;
      }
      if (
        game &&
        gameName === o.name &&
        titleAt < takenAt &&
        data &&
        !wentDown(game, data) &&
        killsIn(data) - killsIn(game) <= 20 &&
        xpIn(data) - xpIn(game) <= 20000 &&
        !others().includes(name)
      ) {
        try {
          belongsTo(name);
          gameName = name;
          newName = '';
          return false;
        } catch (e) {
          return true;
        }
      }
      if (newName !== name) {
        newName = name;
        newAt = t;
      }
      if (t - newAt >= 2000 && !moving && !waiting) {
        moving = true;
        setTimeout(() => change(name), 0);
      }
      return true;
    }

    function change(name) {
      const on = charParts.filter(p => p.state === 'on'),
        from = whose(),
        first = !others().includes(name);
      for (const p of on) stop(p);
      moving = false;
      newName = '';
      if (nameShown() !== name || !recording) {
        for (const p of on) start(p);
        return;
      }
      if (first) {
        const now = pluginData();
        within(
          5000,
          withStore(store => keepCopy(store, 'char', now)),
        ).catch(() => {});
      }
      try {
        changeTo(name);
      } catch (e) {
        waiting = on;
        notice(
          'There is no room in this site’s storage to keep ' +
            name +
            '’s totals apart from ' +
            from +
            '’s, so nothing is counted for ' +
            name +
            ' now. ' +
            from +
            '’s totals are safe. Error: ' +
            why(e),
          [RELOAD, CLOSE],
        );
        paint();
        return;
      }
      game = null;
      entered = false;
      oddAt = heldAt = seenAt = saveRead = 0;
      trustLast();
      for (const p of on) start(p);
      paint();
      if (first)
        setTimeout(() => {
          const last = lastAll()[from];
          if (whose() !== name || !game || !last || !last.data || isNew(last.data) || wentDown(last.data, game)) return;
          notice(
            name +
              ' is new here, so its totals start at zero. ' +
              from +
              '’s are kept. Is ' +
              name +
              ' the new name of ' +
              from +
              '?',
            [['Yes, I renamed it', () => moveTotals(from).catch(moveFailed)], ['No, another character']],
          );
        }, 4000);
    }

    async function moveTotals(from) {
      const data = {},
        gone = charKeys.map(k => aside(k, from)),
        name = whose();
      for (const k of charKeys) {
        const v = localStorage.getItem(aside(k, from));
        if (v !== null) data[k] = v;
      }
      if (!Object.keys(data).length) return;
      await restore(data, () => {
        for (const k of gone) localStorage.removeItem(k);
        const all = lastAll();
        if (all[from])
          all[name] = {
            at: Date.now(),
            data: { ...all[from].data, lastAway: game ? report(game) : all[from].data.lastAway },
          };
        else delete all[name];
        delete all[from];
        localStorage.setItem(LAST_KEY, JSON.stringify(all));
      });
    }

    const moveFailed = e =>
      notice(
        'Moving the totals didn’t work, and your data is as it was before. Reload the page to go on. Reason: ' + why(e),
        [RELOAD],
      );

    let gameNo = 0,
      gameName = '',
      oddAt = 0,
      titleAt = 0;
    const saveNos = new WeakMap(),
      saveNo = data => saveNos.get(data) || 0;
    const nameShown = () => {
      const e = document.querySelector('#top-r .acct');
      return e ? e.textContent.replace(/[^\p{L}\p{N} _-]/gu, '').trim() : '';
    };
    const killsIn = d => Number(d.stats && d.stats.kills) || 0;
    const xpIn = d => Object.values(d.xp || {}).reduce((a, n) => a + (Number(n) || 0), 0);
    const isNew = d => killsIn(d) === 0 && xpIn(d) < 5000;

    function wentDown(a, b) {
      if (killsIn(b) < killsIn(a)) return true;
      const less = (x, y) => {
        for (const k in x || {}) if ((Number(y && y[k]) || 0) < (Number(x[k]) || 0) - 0.5) return true;
        return false;
      };
      return less(a.c && a.c.kills, b.c && b.c.kills) || less(a.xp, b.xp);
    }

    function checkSave(data, t) {
      if (heldAt && t - heldAt < 1500) return game;
      heldAt = 0;
      const title = document.body.classList.contains('titling');
      if (title) titleAt = t;
      const early = title || t - titleAt < 1000;
      if (early ? !game && owner() : otherPlayer(nameShown(), data, t)) return game;
      if (!entered && data && typeof data === 'object' && !title && t - titleAt >= 1000 && nameShown()) {
        entered = true;
        enteredAt = t;
        const last = recording && lastSeen(nameShown(), data);
        if (last) {
          takeSave(last.data, true, false, true);
          takenAt = seenAt = last.at;
          heldAt = t;
          return game;
        }
      }
      if (!data || typeof data !== 'object' || data === game) {
        oddAt = 0;
        return game;
      }
      if (!game) return title && isNew(data) ? null : takeSave(data, true, title);
      if (title || t - titleAt < 1000) return game;
      const name = nameShown(),
        renamed = !!(name && gameName && name !== gameName);
      const jumped = isNew(game) && (killsIn(data) - killsIn(game) > 20 || xpIn(data) - xpIn(game) > 20000);
      if (!jumped && (renamed || wentDown(game, data))) {
        if (!oddAt) oddAt = t;
        if (t - oddAt < 3000) return game;
      }
      if (
        unfinished(data, t) ||
        (seenAt && t - seenAt > 60000 && t - enteredAt < 10000 && report(data) === report(game))
      )
        return game;
      entered = true;
      return takeSave(data, jumped || !!oddAt, false);
    }

    // Keeps the last counted save of each character.
    const AWAY_KEY = 'idlevale-aio-away';
    const LAST_KEY = 'idlevale-aio-last';
    const LAST_FIELDS = [
      'savedAt',
      'stats',
      'xp',
      'loot',
      'raid',
      'raid2',
      'tempo',
      'bank',
      'bag',
      'pack',
      'belt',
      'pouch',
      'eq',
      'ammo',
      'coalBag',
    ];
    let entered = false,
      enteredAt = 0,
      heldAt = 0,
      seenAt = 0,
      trusted = false;

    // Which report a save holds: the moment it was made.
    function report(d) {
      let r = d.lastAway;
      if (typeof r === 'string')
        try {
          r = JSON.parse(r);
        } catch (e) {}
      return !r
        ? ''
        : typeof r !== 'object'
          ? String(r)
          : r.at
            ? String(r.at)
            : JSON.stringify({ ...r, seen: undefined });
    }

    // While its page is hidden, the game may still save a few gains, without a new `savedAt`.
    let openAt = 0;

    function unfinished(data, t) {
      if (!(data.savedAt > 0) || data.savedAt !== game.savedAt || report(data) !== report(game)) {
        openAt = 0;
        return false;
      }
      if (document.hidden || !openAt) openAt = t;
      return t - openAt < 60000;
    }

    // The times away so far, and how many of them each save has behind it.
    const aways = [],
      awayNos = new WeakMap();

    function noteAway(before, data, since, told) {
      const r = (told && typeof data.lastAway === 'object' && data.lastAway) || {},
        sum = list => {
          const out = {};
          for (const e of Array.isArray(list) ? list : [])
            if (Array.isArray(e) && typeof e[0] === 'string' && e[1] > 0) out[e[0]] = (out[e[0]] || 0) + e[1];
          return out;
        };
      const span = Math.max(
        0,
        (data.savedAt > 0 ? data.savedAt : Date.now()) - (before.savedAt > 0 ? before.savedAt : since),
      );
      const ms = Math.min(span, r.ms > 0 ? r.ms : 0);
      // What the report says came in and went, or null.
      let net = null,
        bought = false;
      if (Array.isArray(r.got) || Array.isArray(r.used)) {
        net = {};
        for (const e of [r.got, r.used].flat())
          if (Array.isArray(e) && typeof e[0] === 'string' && Number.isFinite(e[1]))
            net[e[0]] = (net[e[0]] || 0) + e[1];
        const coins = d => countItems(d, { coins: 1 }).coins || 0;
        bought = coins(data) - coins(before) < Math.floor(net.coins || 0);
      }
      aways.push({
        net,
        bought,
        ms,
        idle: span - ms,
        label: typeof r.label === 'string' ? r.label : '',
        xp: sum(r.xp),
        kills: sum(r.kills),
      });
    }

    function awayBetween(a, b) {
      const list = a === b ? [] : aways.slice(awayNos.get(a) || 0, awayNos.get(b) || 0);
      if (!list.length) return null;
      const add = (to, from) => {
        for (const k in from) to[k] = (to[k] || 0) + from[k];
        return to;
      };
      const net = list.every(e => e.net) ? list.reduce((s, e) => add(s, e.net), {}) : null;
      return list.reduce(
        (s, e) => ({
          net,
          bought: s.bought || (!!net && e.bought),
          ms: s.ms + e.ms,
          idle: s.idle + e.idle,
          label: e.ms > s.most ? e.label : s.label,
          most: Math.max(s.most, e.ms),
          xp: add(s.xp, e.xp),
          kills: add(s.kills, e.kills),
        }),
        { bought: false, ms: 0, idle: 0, label: '', most: 0, xp: {}, kills: {} },
      );
    }

    // Just back, or not in the game yet: the save with the gains may still come.
    let shownAt = 0,
      wasHidden = document.hidden;
    document.addEventListener('visibilitychange', () => {
      if (wasHidden && !document.hidden) shownAt = Date.now();
      wasHidden = document.hidden;
    });
    const arriving = () =>
      (!entered && (document.body.classList.contains('titling') || !!nameShown())) ||
      !!heldAt ||
      Date.now() - Math.max(shownAt, enteredAt) < 5000;
    const trustLast = () => {
      try {
        trusted = JSON.parse(localStorage.getItem('idlevale-kill-tracker-v1')).aio === 1;
      } catch (e) {
        trusted = false;
      }
    };
    const lastAll = () => {
      try {
        return JSON.parse(localStorage.getItem(LAST_KEY)) || {};
      } catch (e) {
        return {};
      }
    };

    function lastSeen(name, data) {
      const all = lastAll(),
        last = trusted && Object.hasOwn(all, name) ? all[name] : null;
      return last &&
        last.data &&
        last.at <= Date.now() &&
        !isNew(last.data) &&
        !isNew(data) &&
        !wentDown(last.data, data)
        ? last
        : null;
    }

    function keepLast(data) {
      const all = lastAll(),
        d = { c: { kills: data.c && data.c.kills }, lastAway: report(data) };
      for (const k of LAST_FIELDS) d[k] = data[k];
      for (const k of ['raid', 'raid2'])
        if (d[k] && d[k].last) d[k] = { ...d[k], last: { ...d[k].last, log: undefined } };
      all[gameName] = { at: Date.now(), data: d };
      for (const n of Object.keys(all)
        .sort((a, b) => all[b].at - all[a].at)
        .slice(3))
        delete all[n];
      try {
        localStorage.setItem(LAST_KEY, JSON.stringify(all));
      } catch (e) {
        try {
          localStorage.removeItem(LAST_KEY);
        } catch (x) {}
      }
    }

    function takeSave(data, fresh, title, kept) {
      if (!kept && !fresh && game) {
        // Longer than a reload and no report of it: counted too, but it has no time.
        const told = !!report(data) && report(game) !== report(data);
        if (told || (seenAt && Date.now() - seenAt > 60000)) noteAway(game, data, takenAt, told);
        seenAt = 0;
      }
      if (fresh) {
        gameNo++;
        gameName = '';
      }
      if (!title) gameName = nameShown() || gameName;
      saveNos.set(data, gameNo);
      awayNos.set(data, aways.length);
      openAt = 0;
      oddAt = 0;
      takenAt = Date.now();
      game = data;
      if (!kept && !title && entered && gameName && recording && !isNew(data)) keepLast(data);
      return game;
    }

    function countItems(data, names) {
      const held = {},
        known = k => typeof k === 'string' && Object.hasOwn(names, k);
      const add = (k, n) => {
        if (Number.isFinite(n)) held[k] = (held[k] || 0) + n;
      };
      const quantity = o => {
        for (const k of ['n', 'q', 'qty', 'count', 'amount', 'c', 'num']) if (typeof o[k] === 'number') return o[k];
        return null;
      };
      const walk = v => {
        if (known(v)) add(v, 1);
        if (!v || typeof v !== 'object') return;
        if (Array.isArray(v)) {
          if (v.length === 2 && known(v[0]) && typeof v[1] === 'number') add(v[0], v[1]);
          else v.forEach(walk);
          return;
        }
        const id = ['id', 'item', 'i', 'k', 'key'].find(k => known(v[k]));
        if (id) {
          add(v[id], quantity(v) ?? 1);
          return;
        }
        for (const k in v) {
          const e = v[k];
          if (typeof e === 'number') {
            if (known(k)) add(k, e);
          } else if (known(k) && e && typeof e === 'object' && quantity(e) !== null) add(k, quantity(e));
          else walk(e);
        }
      };
      for (const place of ['bank', 'bag', 'pack', 'belt', 'pouch']) walk(data[place]);
      if (data.eq && known(data.eq.ammo)) add(data.eq.ammo, data.ammo); // Equipped arrows or bolts
      return held;
    }

    // ------------------------------------------------------------
    // Game chat
    // ------------------------------------------------------------
    const chatFns = new Set();
    let chatBox = null,
      chatWatch = null,
      chatDue = 0;
    let chatSeen = new WeakSet(); // Line elements already looked at
    let chatOld = null;
    let chatAway = false;
    const loadedAt = Date.now();

    function ownLine(n) {
      if (
        /(^|\s)(ann\w*|pub|pm|pmsys|world|help|cmdl|votel)(\s|$)/.test(n.className) ||
        n.querySelector(':scope > .wtag, :scope > .who')
      )
        return null;
      const ts = n.querySelector(':scope > .ts');
      let text = '';
      for (const c of n.childNodes) if (c !== ts) text += c.textContent;
      text = text
        .replace(/\s+/g, ' ')
        .replace(/^ ?\d{1,2}:\d{2} ?[AP]M/i, '')
        .trim();
      return { text, full: (ts ? ts.textContent : '') + '|' + text };
    }

    function newCount(now, old) {
      const n = now.length;
      for (const key of ['full', 'text']) {
        const fits = k =>
          k < n && old.length > 0 && now.slice(k).every((l, i) => i >= old.length || l[key] === old[i][key]);
        for (const k of [Math.max(0, n - old.length), ...now.keys()]) if (fits(k)) return k;
      }
      return n;
    }

    // Whether a chat time is within two minutes of now.
    function justNow(l) {
      const m = l.full.match(/^ *(\d{1,2}):(\d{2}) *([AP])?/i),
        t = new Date();
      if (!m) return false;
      const at = (m[3] ? (Number(m[1]) % 12) + (/p/i.test(m[3]) ? 12 : 0) : Number(m[1])) * 60 + Number(m[2]);
      const off = Math.abs(t.getHours() * 60 + t.getMinutes() - at);
      return Math.min(off, 1440 - off) <= 2;
    }

    function readChat() {
      const nodes = [...chatBox.children],
        fresh = new Set(nodes.filter(n => !chatSeen.has(n)));
      if (!fresh.size) return;
      for (const n of fresh) chatSeen.add(n);
      const tab = document.querySelector('.ctab.on[data-v]'),
        away = !!tab && tab.dataset.v !== 'all';
      const whole = fresh.size === nodes.length || (chatAway && !away);
      if (whole) chatAway = away;
      if (chatAway) return;
      const lines = nodes.map(n => [n, ownLine(n)]).filter(l => l[1]),
        now = lines.map(l => l[1]),
        old = chatOld;
      chatOld = now;
      if (!old) return;
      let news = whole ? now.slice(0, newCount(now, old)) : lines.filter(l => fresh.has(l[0])).map(l => l[1]);
      if (whole && nodes.length > 1 && news.length === now.length && Date.now() - loadedAt < 10000)
        news = news.filter(justNow);
      for (const l of news.reverse()) for (const fn of [...chatFns]) fn(l.text);
    }

    function watchChat() {
      if (!chatFns.size) {
        if (chatWatch) chatWatch.disconnect();
        chatBox = chatWatch = chatOld = null;
        return;
      }
      const box = document.querySelector('.chat-b');
      if (!box || box === chatBox) return;
      if (chatWatch) chatWatch.disconnect();
      chatBox = box;
      chatWatch = new MutationObserver(() => {
        chatDue =
          chatDue ||
          setTimeout(() => {
            chatDue = 0;
            if (chatBox) readChat();
          }, 50);
      });
      chatWatch.observe(box, { childList: true });
      if (chatOld || box.children.length) readChat();
      else chatOld = [];
    }

    // ------------------------------------------------------------
    // Automatic copies and backups
    // ------------------------------------------------------------
    const dataKeys = parts.flatMap(p => p.keys);

    function pluginData() {
      const data = {};
      for (const k of [...dataKeys, WHO_KEY, AWAY_KEY, ...asideKeys()]) {
        const v = localStorage.getItem(k);
        if (v !== null) data[k] = v;
      }
      return data;
    }

    const done = req =>
      new Promise((ok, no) => {
        req.onsuccess = () => ok(req.result);
        req.onerror = () => no(req.error);
      });

    async function withStore(work) {
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'at' });
      const db = await done(req);
      try {
        return await work(mode => db.transaction(STORE, mode).objectStore(STORE));
      } finally {
        db.close();
      }
    }

    // Stores an automatic copy and removes the oldest ones, except the first.
    async function keepCopy(store, reason, data) {
      const keys = await done(store('readonly').getAllKeys());
      const at = Math.max(Date.now(), keys.length ? keys[keys.length - 1] + 1 : 0);
      await done(store('readwrite').put({ at, version: VERSION, reason, data }));
      const back = await done(store('readonly').get(at));
      if (!back || JSON.stringify(back.data) !== JSON.stringify(data))
        throw new Error('The copy did not read back the same.');
      const old = keys.slice(1, Math.max(1, keys.length + 1 - KEEP));
      if (old.length) {
        const box = store('readwrite');
        for (const k of old) box.delete(k);
      }
    }

    async function backup() {
      const data = pluginData();
      if (!Object.keys(data).length) return;
      await withStore(async store => {
        const keys = await done(store('readonly').getAllKeys());
        const last = keys.length ? await done(store('readonly').get(keys[keys.length - 1])) : null;
        const update = !!last && last.version !== VERSION;
        if (last && !update && Math.abs(Date.now() - last.at) < DAY) return;
        await keepCopy(store, update ? 'version' : 'day', data);
      });
    }

    const wait = ms => new Promise(ok => setTimeout(ok, ms));
    const within = (ms, work) =>
      Promise.race([work, new Promise((ok, no) => setTimeout(() => no(new Error('It took too long.')), ms))]);

    function saveFile() {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify({ app: HOST_ID, format: 1, version: VERSION, at: Date.now(), data: pluginData() })], {
          type: 'application/json',
        }),
      );
      a.download = 'idlevale-toolkit-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      savedAt = Date.now();
      saveOff();
    }

    // Converts single-tool backup files.
    function fromSingle(raw) {
      if (raw.app === 'idlevale-ui-chat' && raw.data && Array.isArray(raw.data.layouts))
        return { 'idlevale-ui-chat-v1': JSON.stringify(raw.data) };
      if (
        raw.app !== 'idlevale-kill-tracker' ||
        !raw.tracker ||
        typeof raw.tracker !== 'object' ||
        !Object.keys(raw.tracker).length
      )
        return {};
      const key = 'idlevale-kill-tracker-v1';
      let now = {};
      try {
        now = JSON.parse(localStorage.getItem(key)) || {};
      } catch (e) {}
      const { quiet, muted, unlisted, ...rest } = { ...now, lastDrop: {}, lastRare: {}, ...raw.tracker, cardBase: {} };
      const lists = raw.tracker.quiet === undefined ? {} : { quiet, muted, unlisted };
      return {
        [key]: JSON.stringify({ ...rest, ...lists, trackerVersion: Math.max(1.8, Number(now.trackerVersion) || 0) }),
      };
    }

    // Keeps only known keys with valid data.
    function cleanData(raw) {
      const data = {};
      const known = k =>
        dataKeys.includes(k) || k === WHO_KEY || k === AWAY_KEY || charKeys.some(c => k.startsWith(c + '@'));
      if (raw && typeof raw === 'object')
        for (const k of Object.keys(raw).filter(known)) {
          if (typeof raw[k] !== 'string') continue;
          try {
            const v = JSON.parse(raw[k]);
            if (v && typeof v === 'object' && !Array.isArray(v)) data[k] = raw[k];
          } catch (e) {}
        }
      return data;
    }

    function describe(data) {
      const read = k => {
          try {
            return JSON.parse(data[k]) || {};
          } catch (e) {
            return {};
          }
        },
        size = o => Object.keys(o || {}).length;
      const count = (n, one) => n.toLocaleString() + ' ' + one + (n === 1 ? '' : 's'),
        out = [];
      for (const p of parts)
        if (data[p.keys[0]] !== undefined) {
          const d = read(p.keys[0]);
          out.push(
            p.id === 'loot'
              ? 'Loot: ' + count(size(d.lootItems), 'item')
              : p.id === 'skilling'
                ? 'XP Tracker: ' + count(size(d.skills), 'skill')
                : 'Style: ' + count((d.layouts || []).length, 'layout'),
          );
        }
      const more = new Set(
        Object.keys(data)
          .filter(k => k.includes('@'))
          .map(k => k.slice(k.indexOf('@') + 1)),
      ).size;
      if (more) out.push(count(more + 1, 'character'));
      return out.join(' · ') || 'Empty';
    }

    // Restores a copy.
    async function restore(data, after) {
      halt();
      tell({ hold: true });
      await wait(300);
      const now = pluginData();
      if (data[WHO_KEY] && whose() && JSON.parse(data[WHO_KEY]).name !== whose()) {
        const own = {};
        for (const k of charKeys)
          if (now[k] !== undefined && data[aside(k, whose())] === undefined) own[aside(k, whose())] = now[k];
        data = { ...own, ...data };
      }
      try {
        await within(
          5000,
          withStore(store => keepCopy(store, 'restore', now)),
        );
      } catch (e) {
        tell({ go: {} });
        throw e;
      }
      const put = from => {
        for (const k in data)
          if (from[k] === undefined) localStorage.removeItem(k);
          else localStorage.setItem(k, from[k]);
      };
      try {
        put(data);
        for (const k in data)
          if (localStorage.getItem(k) !== data[k]) throw new Error('It did not read back the same.');
      } catch (e) {
        put(now);
        tell({ go: {} });
        throw e;
      }
      if (after)
        try {
          after();
        } catch (e) {}
      tell({ go: data });
      location.reload();
    }

    // ------------------------------------------------------------
    // Parts
    // ------------------------------------------------------------
    const copies = part => document.querySelectorAll('#' + part.host).length;
    const errors = []; // Newest last

    function failed(part, e, doing) {
      const t = Date.now();
      errors.push({ t, part: part.name, doing, text: why(e), stack: String((e && e.stack) || '').slice(0, 1500) });
      if (errors.length > 20) errors.shift();
      part.failures = [...(part.failures || []).filter(x => t - x < ERROR_SPAN), t];
      if (part.failures.length < MAX_ERRORS && doing !== 'start') return;
      part.blocked = true;
      stop(part);
      part.state = 'error';
      notice(
        part.name +
          (doing === 'start' ? ' could not start.' : ' was stopped because it kept running into errors.') +
          ' The other parts are not affected, and its saved data is still there.',
        [
          [
            'Start it again',
            () => {
              start(part);
              paint();
            },
          ],
          DETAILS,
          CLOSE,
        ],
      );
      paint();
    }

    const later = fn => {
      let due = 0;
      return () => {
        due =
          due ||
          requestAnimationFrame(() => {
            due = 0;
            fn();
          });
      };
    };

    // Guarded versions of the browser functions for one part.
    function toolsFor(part) {
      const undo = (part.undo = []),
        timers = new Set(),
        frames = new Set(),
        watchers = new Set();
      const guard = (fn, doing) =>
        function (...args) {
          try {
            return fn.apply(this, args);
          } catch (e) {
            failed(part, e, doing);
          }
        };
      const listen = target => (type, fn, options) => {
        const safe = guard(fn, type);
        target.addEventListener(type, safe, options);
        undo.push(() => {
          if (type === 'pagehide' && !part.blocked) safe();
          target.removeEventListener(type, safe, options);
        });
      };
      const watcher = Real =>
        function (fn) {
          const safe = guard(fn, 'page change');
          const o = new Real(
              Real === MutationObserver
                ? safe
                : later(() => {
                    if (watchers.has(o)) safe();
                  }),
            ),
            end = o.disconnect;
          o.disconnect = () => {
            watchers.delete(o);
            end.call(o);
          };
          watchers.add(o);
          return o;
        };
      undo.push(() => {
        timers.forEach(id => clearTimeout(id));
        frames.forEach(id => cancelAnimationFrame(id));
        watchers.forEach(o => o.disconnect());
      });
      const mine = k =>
        !part.blocked &&
        part.keys.includes(k) &&
        (recording || !part.solo.includes(k)) &&
        (!(k in CHAR_KEYS) || part.who === whose());
      return {
        gameSave,
        saveNo,
        awayBetween,
        arriving,
        countItems,
        alerts: () => alerts,
        alarm,
        canCall,
        newCount,
        saveCopy: reason =>
          within(
            5000,
            withStore(store => keepCopy(store, reason, pluginData())),
          ),
        backups: {
          save: saveFile,
          last: () => savedAt,
          open() {
            setPage(true, part);
            $('backupH').scrollIntoView();
          },
        },
        onLast(fn) {
          const safe = guard(fn, 'last look');
          undo.push(() => {
            if (!part.blocked) {
              saveRead = 0;
              safe();
            }
          });
        },
        onStop(fn) {
          undo.push(guard(fn, 'stop'));
        },
        onChat(fn) {
          const safe = guard(fn, 'chat');
          chatFns.add(safe);
          undo.push(() => chatFns.delete(safe));
          watchChat();
        },
        addWindow(spec) {
          for (const k in spec) if (typeof spec[k] === 'function') spec[k] = guard(spec[k], 'window');
          const w = addWindow(spec, parts.indexOf(part));
          undo.push(() => dropWindow(w));
          return w.handle;
        },
        localStorage: {
          getItem: k => localStorage.getItem(k),
          setItem(k, v) {
            if (!mine(k)) return;
            try {
              localStorage.setItem(k, v);
            } catch (e) {
              if (!part.full)
                notice(
                  part.name + ' could not save. This site’s storage in your browser is probably full. Error: ' + why(e),
                  [CLOSE],
                );
              part.full = true;
              throw e;
            }
          },
          removeItem: k => {
            if (mine(k)) localStorage.removeItem(k);
          },
        },
        console: { log() {}, error() {}, table: (...a) => console.table(...a) },
        setInterval(fn, ms) {
          const id = setInterval(guard(fn, 'timer'), ms);
          undo.push(() => clearInterval(id));
          return id;
        },
        setTimeout(fn, ms) {
          const safe = guard(fn, 'timer'),
            id = setTimeout(() => {
              timers.delete(id);
              safe();
            }, ms);
          timers.add(id);
          return id;
        },
        clearTimeout(id) {
          timers.delete(id);
          clearTimeout(id);
        },
        requestAnimationFrame(fn) {
          const safe = guard(fn, 'drawing'),
            id = requestAnimationFrame(t => {
              frames.delete(id);
              safe(t);
            });
          frames.add(id);
          return id;
        },
        MutationObserver: watcher(MutationObserver),
        ResizeObserver: typeof ResizeObserver === 'function' ? watcher(ResizeObserver) : undefined,
        onWindow: listen(PAGE),
        onDocument: listen(document),
      };
    }

    function start(part) {
      if (part.state === 'on') return;
      if (copies(part)) {
        part.state = 'old';
        warnOld([part]);
        return;
      }
      if (!recording && part.solo.includes(part.keys[0])) {
        part.state = 'other';
        return;
      }
      Object.assign(part, { blocked: false, full: false, failures: [], who: whose() });
      const before = new Set([...document.head.children, ...document.body.children]);
      const tools = toolsFor(part);
      const remember = () => {
        part.nodes = [...document.head.children, ...document.body.children].filter(n => !before.has(n));
      };
      try {
        part.state = 'on';
        part.run(tools);
        remember();
        ensureButtons();
        addGear(part);
        dress(document.getElementById(part.host).shadowRoot, part.id);
      } catch (e) {
        remember();
        failed(part, e, 'start');
      }
    }

    // Stops a part and removes everything it added.
    function stop(part) {
      if (part.state !== 'on') return;
      part.state = 'off';
      for (const fn of part.undo.reverse()) fn();
      part.undo = [];
      for (const n of part.nodes || []) n.remove();
      part.nodes = [];
      if (part.marks) document.querySelectorAll(part.marks).forEach(n => n.remove());
      if (part.id === 'ui') {
        for (const a of ['old', 'n', 'hide', 'kind', 'own'])
          document.querySelectorAll('[data-ivu-' + a + ']').forEach(n => n.removeAttribute('data-ivu-' + a));
      }
    }

    const halt = () => {
      for (const p of parts) {
        p.blocked = true;
        stop(p);
      }
    };

    function turn(part, on) {
      off = off.filter(id => id !== part.id);
      if (!on) off.push(part.id);
      saveOff();
      if (on) start(part);
      else {
        stop(part);
        part.state = 'off';
      }
      paint();
    }

    // Adds the settings button to a window.
    function addGear(part) {
      const el = document.getElementById(part.host),
        x = el && el.shadowRoot && el.shadowRoot.getElementById('close');
      if (!x) return;
      const b = make('button', '', x.className);
      b.type = 'button';
      b.id = 'aio-gear';
      b.innerHTML = GEAR;
      b.title = 'IdleVale Toolkit: parts and backups';
      b.setAttribute('aria-label', b.title);
      if (part.id === 'loot') b.style.marginRight = '4px';
      b.addEventListener('click', () => setPage(true, part));
      x.before(b);
    }

    const names = list => list.map(p => '"' + p.old + '"').join(' and ');

    function warnOld(list) {
      notice(
        'Still switched on in Tampermonkey: ' +
          names(list) +
          '. Turn ' +
          (list.length > 1 ? 'them' : 'it') +
          ' off there and reload this page. Until then the old script keeps working and the same part of IdleVale Toolkit stays off, so nothing is recorded twice.',
        [RELOAD, CLOSE],
      );
    }

    // Starts the parts that run in this tab.
    function run() {
      const wanted = parts.filter(p => !off.includes(p.id)),
        old = wanted.filter(copies);
      for (const p of parts) p.state = old.includes(p) ? 'old' : 'off';
      for (const p of wanted) if (!old.includes(p)) start(p);
      if (old.length) warnOld(old);
      corner();
      paint();
      return wanted.every(p => p.state === 'on' || p.state === 'other');
    }

    function startAll() {
      started = true;
      if (run()) console.log('[IdleVale Toolkit] v' + VERSION + ' started successfully.');

      let checks = 0;
      const watch = setInterval(() => {
        const late = parts.filter(p => p.state === 'on' && copies(p) > 1);
        for (const p of late) {
          p.blocked = true;
          stop(p);
          p.state = 'old';
        }
        if (late.length) {
          warnOld(late);
          paint();
        }
        if (++checks >= 30) clearInterval(watch);
      }, 1000);
      setInterval(tick, 1000);
      setInterval(yieldToOther, 250);
    }

    // ------------------------------------------------------------
    // Recording tab
    // ------------------------------------------------------------
    let canLock = !!(navigator.locks && typeof BroadcastChannel === 'function');
    const channel = canLock ? new BroadcastChannel(HOST_ID) : null;
    const tell = message => {
      if (channel) channel.postMessage(message);
    };
    let recording = true,
      started = false;
    let asking = null; // Queue for the lock
    let freeLock = null; // Set while this tab holds the lock
    let onLock = null; // Only while starting up
    let held = 0; // Another tab is restoring a copy
    let forcing = 0; // Waiting for another tab to let go

    // Remembers the recording tab across reloads.
    const FLAG = HOST_ID + '-recording';
    const wasRecording = () => {
      try {
        return sessionStorage.getItem(FLAG) === '1';
      } catch (e) {
        return false;
      }
    };
    const flag = on => {
      try {
        if (on) sessionStorage.setItem(FLAG, '1');
        else sessionStorage.removeItem(FLAG);
      } catch (e) {}
    };

    function queue(how) {
      if (asking) asking.abort();
      const mine = (asking = how ? null : new AbortController());
      const options =
        how === 'free' ? { ifAvailable: true } : how === 'steal' ? { steal: true } : { signal: mine.signal };
      navigator.locks
        .request(HOST_ID, options, lock => {
          if (!lock) {
            if (onLock) onLock();
            return null;
          }
          asking = null;
          clearTimeout(forcing);
          if (onLock) onLock();
          else
            setTimeout(() => {
              if (freeLock && !held) become(true);
            }, 300);
          return new Promise(free => {
            freeLock = free;
          });
        })
        .catch(() => {
          if (mine && mine.signal.aborted) return;
          if (freeLock) {
            freeLock = null;
            become(false);
            queue();
            return;
          }
          canLock = false;
          if (onLock) onLock();
          else become(true);
        });
    }

    // Starts or stops recording in this tab.
    function become(role) {
      for (const p of parts) stop(p);
      recording = role;
      flag(role);
      if (role) settleMove();
      if (started) run();
    }

    function settleMove() {
      try {
        finishMove();
      } catch (e) {
        notice(
          'Your characters’ totals could not be put in place, but they are all still there. Make room in this site’s storage and reload the page. Error: ' +
            why(e),
          [RELOAD],
        );
      }
    }

    function letGo() {
      const free = freeLock;
      become(false);
      freeLock = null;
      free();
      queue();
    }

    function takeOver() {
      tell({ want: true });
      clearTimeout(forcing);
      forcing = setTimeout(() => {
        if (canLock && !freeLock) queue('steal');
      }, 3000);
    }

    async function findRole() {
      if (!canLock) return;
      const answer = new Promise(ok => {
        onLock = () => ok(true);
        queue('free');
      }).catch(() => false);
      if (!(await Promise.race([answer, wait(3000)]))) canLock = false;
      if (canLock && !freeLock) {
        const got = new Promise(ok => {
          onLock = ok;
        });
        queue();
        if (wasRecording() || playing()) {
          takeOver();
          await Promise.race([got, wait(1500)]);
          await wait(300);
        }
      }
      onLock = null;
      recording = !!freeLock || !canLock;
      flag(recording);
    }

    if (channel)
      channel.onmessage = async e => {
        const m = e.data || {};
        if (m.want) clearTimeout(forcing);
        if (m.want) {
          if (freeLock) letGo();
          else if (canLock) queue();
        }
        const resume = () => {
          clearTimeout(held);
          held = 0;
          become(!!freeLock || !canLock);
        };
        if (m.hold && started) {
          halt();
          held = setTimeout(resume, 20000);
        }
        if (m.go && held) {
          for (let i = 0; i < 50 && Object.keys(m.go).some(k => localStorage.getItem(k) !== m.go[k]); i++)
            await wait(100);
          if (held) resume();
        }
      };

    // Follows the tab that the game is played in.
    const playing = () => !!moreButton() && !document.body.classList.contains('titling');
    let inGame = false,
      here = 0,
      hereText = null;

    function followGame() {
      const was = inGame;
      inGame = playing();
      if (recording || !parts.some(p => p.state === 'other')) {
        here = 0;
        return;
      }
      if (inGame && !was) {
        takeOver();
        return;
      }
      const text = localStorage.getItem(GAME_KEY);
      if (text === hereText) return;
      if (hereText !== null) here++;
      hereText = text;
      if (here >= 2) {
        here = 0;
        takeOver();
      }
    }

    document.addEventListener(
      'click',
      e => {
        const t = e.composedPath()[0];
        if (
          started &&
          !recording &&
          t &&
          t.textContent &&
          t.textContent.length < 40 &&
          t.textContent.trim() === 'Play here'
        )
          takeOver();
      },
      true,
    );

    let refreshing = 0;
    PAGE.addEventListener('storage', e => {
      if (!started) return;
      if (e.key === GAME_KEY) {
        here = 0;
        hereText = e.newValue;
      }
      if (e.key === OWN_KEY) {
        readOff();
        if (seen === VERSION) unnote(newsText);
        for (const p of parts) {
          if (!off.includes(p.id)) {
            if (p.state === 'off') start(p);
          } else if (p.state !== 'off') {
            stop(p);
            p.state = 'off';
          }
        }
        corner();
        paint();
      }
      const part = parts.find(p => p.keys.includes(e.key) && !p.solo.includes(e.key));
      if (part) {
        clearTimeout(refreshing);
        refreshing = setTimeout(() => {
          if (part.state === 'on') {
            stop(part);
            start(part);
          }
        }, 500);
      }
    });

    // ------------------------------------------------------------
    // Bar and windows
    // ------------------------------------------------------------
    const wins = []; // In bar order
    let current = null; // Open window
    let stuck = false;
    let bar = null,
      barWatch = null,
      barSize = null;
    const shown = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
    const moreButton = () => {
      const b = document.querySelector('.dock-b[data-v="more"]');
      return b && b.parentElement ? b : null;
    };

    let shape = {};

    function addWindow(spec, at) {
      const w = Object.assign(spec, { at, button: null, bar: null, lost: null, flashes: {} });
      w.handle = {
        set: on => setWindow(w, on),
        beside: el => openBeside(w, el),
        place,
        shape(o) {
          shape = { ...o, by: w };
          place();
        },
        buttons: () => buttonsOf(w),
        flash: (kind, color, words) => flash(w, kind, color, words),
      };
      wins.push(w);
      wins.sort((a, b) => a.at - b.at);
      w.el.style.width = 'min(380px, calc(100vw - 20px))';
      return w;
    }

    function dropWindow(w) {
      if (current === w) current = null;
      if (wins.includes(w)) wins.splice(wins.indexOf(w), 1);
      if (w.button) w.button.remove();
      if (w.lost) w.lost.remove();
      if (shape.by === w) shape = {};
    }

    // Copies the game's More button, to match its look.
    function makeButton(w, more) {
      const b = more.cloneNode(true);
      for (const a of [...b.attributes]) if (/^(data-|on)/i.test(a.name) || a.name === 'id') b.removeAttribute(a.name);
      b.title = w.title || w.label;
      b.setAttribute('aria-label', w.label);
      b.setAttribute(w.mark, 'dock');
      const old = b.querySelector('img, svg'),
        art = w.icon(old, more.parentElement);
      if (art) {
        if (old) old.replaceWith(art);
        else b.prepend(art);
      }
      const text = b.querySelector('.dock-n'),
        dot = b.querySelector('.dot');
      if (text) text.textContent = w.name;
      if (dot) dot.remove();
      b.addEventListener('click', () => setWindow(w, current !== w));
      return b;
    }

    function showLit(w) {
      if (!w.button) return;
      const on = current === w && !w.aside;
      w.button.classList.toggle('on', on);
      w.button.setAttribute('aria-pressed', String(on));
    }

    function ensureButtons() {
      const more = moreButton(),
        row = more && more.parentElement;
      if (row && row !== bar) {
        bar = row;
        if (barWatch) {
          barWatch.disconnect();
          barSize.disconnect();
        }
        barWatch = new MutationObserver(ensureButtons);
        barWatch.observe(bar, { childList: true });
        barSize = new ResizeObserver(later(place));
        barSize.observe(bar);
      }
      let made = false;
      for (const w of [...wins]) {
        if (!row || !w.label) continue;
        if (!(w.button && w.button.isConnected)) {
          const next = wins.slice(wins.indexOf(w) + 1).find(v => v.button && v.button.parentElement === row);
          w.button = makeButton(w, more);
          if (!wins.includes(w)) continue;
          row.insertBefore(w.button, next ? next.button : more);
          showLit(w);
          if (w.onButton) w.onButton(w.button);
          made = true;
        }
        if (w.bar !== row) {
          w.bar = row;
          if (w.onBar) w.onBar(row);
        }
      }
      if (made) place();
      lostButtons();
    }

    function lostButtons() {
      const lost = !moreButton() && Date.now() - loadedAt > 10000;
      for (const w of wins) {
        if (!w.label || w.anchor) continue;
        if (lost && !w.lost) {
          w.lost = make('button', w.name);
          w.lost.setAttribute('aria-label', w.label);
          w.lost.addEventListener('click', () => setWindow(w, current !== w));
          $('lost').append(w.lost);
        } else if (!lost && w.lost) {
          w.lost.remove();
          w.lost = null;
        }
      }
      if ($('lost').hidden !== !lost) $('lost').hidden = !lost;
    }

    // ------------------------------------------------------------
    // Alerts
    // ------------------------------------------------------------
    const FLASHES = ['raid', 'stop', 'goal', 'rare', 'low'];
    const buttonsOf = w => [w.button, w.lost].filter(Boolean);

    function flash(w, kind, color, words) {
      if (color) w.flashes[kind] = { color, words: words || '' };
      else delete w.flashes[kind];
      drawFlash(w);
    }

    function drawFlash(w) {
      const f = FLASHES.map(k => w.flashes[k]).find(Boolean),
        title = (w.title || w.label) + (f && f.words ? '\n' + f.words : '');
      for (const b of buttonsOf(w)) {
        if (f && b.style.getPropertyValue('--ivt-flash') !== f.color) b.style.setProperty('--ivt-flash', f.color);
        if (b.classList.contains('ivt-flash') !== !!f) b.classList.toggle('ivt-flash', !!f);
        if (w.label && b.title !== title) b.title = title;
      }
    }

    let audio = null;
    const sound = () => {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      return audio;
    };

    function chime(notes) {
      try {
        notes.forEach((hz, i) => {
          const a = sound(),
            o = a.createOscillator(),
            g = a.createGain(),
            t = a.currentTime + i * 0.16;
          o.type = 'sine';
          o.frequency.value = hz;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
          o.connect(g).connect(a.destination);
          o.start(t);
          o.stop(t + 0.32);
        });
      } catch (e) {}
    }

    const canCall = typeof GM_notification === 'function';
    let overTop = false,
      ctrlAt = 0,
      otherTab = document.hidden;
    if (canCall) {
      const root = document.documentElement;
      root.addEventListener(
        'mouseleave',
        e => {
          overTop = e.clientY <= 5;
        },
        { passive: true },
      );
      root.addEventListener(
        'mouseenter',
        () => {
          overTop = false;
        },
        { passive: true },
      );
      document.addEventListener(
        'keydown',
        e => {
          if (e.key === 'Control' || e.ctrlKey) ctrlAt = Date.now();
        },
        { capture: true, passive: true },
      );
      document.addEventListener('visibilitychange', () => {
        otherTab = document.hidden && (overTop || Date.now() - ctrlAt < 1500);
      });
    }

    function callOut(text, how) {
      const { taskbar, notify } = how || alerts;
      if (!canCall || document.hasFocus()) return;
      const minimized = PAGE.screenX < -30000,
        instead = otherTab && document.hidden && !minimized;
      const front = () => {
        try {
          GM_notification({ highlight: true });
        } catch (e) {}
      };
      if (taskbar && !instead) front();
      if (notify || (taskbar && instead))
        try {
          GM_notification({ title: 'IdleVale', text, tag: HOST_ID, silent: true, timeout: 20000, onclick: front });
        } catch (e) {}
    }

    // Shows an alert as a flash, sound, taskbar highlight or notification.
    let raidTold = 0;

    function alarm(kind, text, notes, how) {
      const t = Date.now();
      if (kind === 'raid') raidTold = t;
      else if (kind === 'stop' && t - raidTold < 60000) return;
      if (notes && alerts.sound) chime(notes);
      if (kind !== 'rare' || alerts.rare) callOut(text, how);
    }

    const IDLE_MS = 8000,
      OUT_MS = 10000,
      WORK_MS = 20000,
      CLICK_MS = 3000;
    let clickAt = 0,
      work = '',
      workSince = 0,
      workAt = 0,
      fighting = false,
      idleSince = 0,
      outAt = 0,
      rowText = '',
      rowAt = 0;
    document.addEventListener(
      'pointerdown',
      e => {
        if (!e.isTrusted) return;
        clickAt = Date.now();
        if (alerts.sound)
          try {
            sound();
          } catch (x) {}
        for (const w of wins) for (const k in w.flashes) if (k !== 'rare') flash(w, k);
      },
      { capture: true, passive: true },
    );
    chatFns.add(line => {
      if (/^out of (materials|supplies)\b/i.test(line)) outAt = Date.now();
    });

    function watchWork() {
      const t = Date.now(),
        d = doing();
      if (!alerts.stop || !recording || !playing()) {
        work = '';
        workSince = idleSince = outAt = 0;
        return;
      }
      if (!d.what) return;
      const row = document.querySelector('#status .st-row').textContent;
      if (row !== rowText) {
        rowText = row;
        rowAt = t;
      }
      if (!/^idle\b/i.test(d.what)) {
        idleSince = 0;
        if (!/^(walk|runn|travel|approach|teleport|wait|rest)/i.test(d.what)) {
          if (!workSince) workSince = t;
          workAt = t;
          work = d.what;
          fighting = d.fight;
        }
        if (outAt && (clickAt > outAt || rowAt > outAt + 3000)) outAt = 0;
        if (work && outAt && t - outAt >= OUT_MS) stopped(t, 'Out of materials. ');
        return;
      }
      if (!idleSince) {
        idleSince = t;
        if (t - shownAt < 5000) work = '';
      }
      if (t - idleSince < IDLE_MS) return;
      const own = clickAt > workAt - CLICK_MS,
        long = workAt - workSince >= WORK_MS;
      if (work && long && !own) stopped(idleSince, outAt ? 'Out of materials. ' : '');
      work = '';
      workSince = outAt = 0;
    }

    function stopped(at, reason) {
      const w = wins.find(v => v.label === (fighting ? 'Loot Tracker' : 'Skilling Tracker')) || wins.find(v => v.label);
      const time = new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const text = 'You stopped at ' + time + '. ' + reason + 'Last: ' + work;
      if (w) flash(w, 'stop', '#ff6b6b', text);
      alarm('stop', text, [587, 440]);
      work = '';
      workSince = outAt = 0;
    }

    // ------------------------------------------------------------
    // One open window at a time
    // ------------------------------------------------------------
    const mine = b => wins.some(w => w.button === b);
    const gameWindow = () => {
      const w = document.getElementById('window');
      return shown(w) ? w : null;
    };
    const otherOpen = () => [...document.querySelectorAll('.dock-b.on')].some(b => !mine(b)) || !!gameWindow();

    function closeGame() {
      for (const b of document.querySelectorAll('.dock-b'))
        if (!mine(b) && (b.classList.contains('on') || b.getAttribute('aria-pressed') === 'true')) b.click();
      // Closes the game's open window.
      const w = gameWindow(),
        x = w && w.querySelector('[data-act="close"]');
      if (x) x.click();
    }

    function setWindow(w, on) {
      if (on === (current === w) || !wins.includes(w)) return;
      if (current) shut();
      if (!on) return;
      closeGame();
      ensureButtons();
      stuck = otherOpen();
      current = w;
      showLit(w);
      w.show(true);
      place();
      follow(900);
    }

    // Next to a window of another plugin, which stays open.
    function openBeside(w, el) {
      if (!wins.includes(w)) return;
      if (current) shut();
      ensureButtons();
      stuck = otherOpen();
      current = w;
      w.aside = el;
      showLit(w);
      w.show(true);
      place();
      follow(900);
    }

    function shut() {
      const w = current;
      current = null;
      w.aside = null;
      showLit(w);
      w.show(false);
    }

    function yieldToOther() {
      if (!current) return;
      if (stuck && !otherOpen()) stuck = false;
      else if (!stuck && otherOpen()) shut();
    }

    document.addEventListener(
      'click',
      e => {
        const b = current && e.target && e.target.closest ? e.target.closest('.dock-b') : null;
        if (b && b !== current.button) shut();
      },
      true,
    );
    document.addEventListener('keydown', e => {
      if (!current) return;
      const t = e.composedPath()[0];
      if (e.key !== 'Escape')
        setTimeout(yieldToOther, 60); // Opened by hotkey
      else if (!(current.typing && t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ''))) shut();
    });

    // ------------------------------------------------------------
    // Window placement
    // ------------------------------------------------------------
    function drawnBar(row) {
      for (let e = row, i = 0; e && e !== document.body && i < 4; e = e.parentElement, i++) {
        const c = getComputedStyle(e).backgroundColor.match(/[\d.]+/g) || [],
          h = e.getBoundingClientRect().height;
        if (c.length >= 3 && (c.length === 3 || c[3] > 0.3) && h > 20 && h < 240) return e;
      }
      return row;
    }

    // Position and direction of the bar.
    function anchorOf(w) {
      const other = w && w.anchor ? w.anchor() : null,
        row = document.getElementById('dock') || (bar && bar.isConnected ? bar : null),
        e = other || (row && drawnBar(row));
      const r = e && e.isConnected ? e.getBoundingClientRect() : null;
      return r && r.width ? [r, !other && /^column/.test(getComputedStyle(e).flexDirection)] : [null, false];
    }

    function spot([r, column], gap, height) {
      const vw = document.documentElement.clientWidth || innerWidth,
        vh = innerHeight,
        px = n => Math.round(n) + 'px';
      const s = { left: 'auto', right: 'auto', top: 'auto', bottom: 'auto' };
      if (!r) return [Object.assign(s, { right: px(EDGE), bottom: '64px' }), vh - 64 - EDGE];
      const side = r.left + r.width / 2 > vw / 2 ? 'right' : 'left';
      if (column) {
        const top = Math.round(Math.max(EDGE, Math.min(r.top, vh - height - EDGE)));
        return [
          Object.assign(s, { [side]: px(side === 'right' ? vw - r.left + 6 : r.right + 6), top: px(top) }),
          vh - top - EDGE,
        ];
      }
      const above = r.top + r.height / 2 > vh / 2;
      return [
        Object.assign(s, {
          [side]: px(Math.max(EDGE, side === 'right' ? vw - r.right : r.left)),
          [above ? 'bottom' : 'top']: px((above ? vh - r.top : r.bottom) + gap),
        }),
        Math.round(above ? r.top : vh - r.bottom) - 14,
      ];
    }

    function place() {
      if (!current) return;
      // Scale of compact windows.
      const can = CSS.supports('zoom', '0.8'),
        small = can && alerts.compact ? 0.8 : 1,
        z = +((small * ((can && shape.z) || 100)) / 100).toFixed(3);
      const want = (shape.h || HEIGHT) * small,
        [s, room] = spot(anchorOf(current), 4, want);
      const by = current.aside && current.aside.isConnected ? current.aside.getBoundingClientRect() : null;
      if (by && by.width) {
        // Only as far aside as needed, on the side with more room.
        const vw = document.documentElement.clientWidth || innerWidth,
          wide = Math.min(380 * z, vw - 2 * EDGE);
        const left = s.left !== 'auto' ? parseFloat(s.left) : vw - parseFloat(s.right) - wide;
        if (left < by.right + 6 && left + wide > by.left - 6) {
          const x = by.left > vw - by.right ? by.left - 6 - wide : by.right + 6;
          s.left = Math.max(EDGE, Math.min(vw - wide - EDGE, x)) + 'px';
          s.right = 'auto';
        }
      }
      for (const k in s) if (s[k] !== 'auto') s[k] = Math.round(parseFloat(s[k]) / z) + 'px';
      Object.assign(current.el.style, s, {
        zoom: z === 1 ? '' : String(z),
        height: Math.round(Math.max(200, Math.min(want, room) / z)) + 'px',
      });
    }

    // Follows the bar while it moves.
    let followUntil = 0,
      following = false;

    function follow(ms) {
      followUntil = Math.max(followUntil, performance.now() + ms);
      if (following) return;
      following = true;
      const step = () => {
        if (!current || performance.now() > followUntil) {
          following = false;
          return;
        }
        place();
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    PAGE.addEventListener('resize', () => {
      place();
      follow(300);
      corner();
    });

    // ------------------------------------------------------------
    // Settings page
    // ------------------------------------------------------------
    const page = addWindow(
      {
        el: $('panel'),
        show(on) {
          $('panel').hidden = !on;
          corner();
          if (!on && hello && sheet === 'hello') {
            hello = false;
            seen = VERSION;
            saveOff();
          }
          if (!on) return;
          picked = null;
          said('');
          $('reportT').hidden = true;
          openSheet(sheetNext);
          paint();
          listCopies();
        },
      },
      parts.length,
    );
    // Shows the welcome page or the release notes.
    let sheet = '',
      sheetNext = '',
      byItself = false;
    const ABOUT = {
      loot: ['Loot', 'counts your kills and loot, with drop odds, raids, supplies used and what you’re still missing.'],
      skilling: [
        'XP Tracker',
        'shows XP per hour and time to the next level for every skill, combat too, and profit for the rest.',
      ],
      ui: ['Style', 'moves, hides and recolors the game’s interface, and adds chat tabs and hotkeys.'],
    };
    const icons = {};

    function openSheet(kind) {
      sheet = kind;
      sheetNext = '';
      $('sheet').hidden = !kind;
      $('main').hidden = !!kind;
      if (kind) drawSheet();
      else byItself = false;
      showBack();
    }

    function drawSheet() {
      const box = $('sheet'),
        focus = shadow.activeElement && shadow.activeElement.dataset.part,
        go = make('button', byItself ? 'Got it' : 'Back to settings', 'go');
      go.addEventListener('click', () => {
        if (byItself) {
          byItself = false;
          setPage(false);
        } else {
          openSheet('');
          drawn = '';
          paint();
        }
      });
      if (sheet === 'news') {
        box.replaceChildren(...NEWS.flatMap(([v, lines]) => [make('h3', 'v' + v), list(lines)]), go);
        return;
      }
      box.replaceChildren(
        make('h3', 'Welcome to IdleVale Toolkit'),
        make('p', 'Three tools in one. Each has its own button on the game’s bar.'),
        ...parts.map(p => {
          const w = wins.find(x => x.at === parts.indexOf(p)),
            art = w && w.button && [...w.button.children].find(c => !c.matches('.dock-n, .dot')),
            [button, about] = ABOUT[p.id];
          if (art) icons[p.id] = art;
          const on = p.state === 'on' || p.state === 'other',
            row = line('hello-' + p.id, p.name, 'The ' + button + ' button ' + about, on, () => {
              turn(p, !on);
              drawSheet();
            });
          if (icons[p.id]) {
            const pic = make('span', '', 'pic');
            pic.append(icons[p.id].cloneNode(true));
            row.prepend(pic);
          }
          row.children[icons[p.id] ? 1 : 0].className = 't';
          return row;
        }),
        make(
          'p',
          'Turn off what you don’t want. The gear in any of these windows opens the settings, with these switches, alerts and backups.',
        ),
        make(
          'p',
          'It only reads your game: it never changes your save and sends nothing anywhere. Your totals are kept in this browser, so save a backup file now and then.',
        ),
        go,
      );
      if (focus) {
        const b = box.querySelector('[data-part=' + focus + ']');
        if (b) b.focus();
      }
    }

    function list(lines) {
      const ul = make('ul');
      ul.append(...lines.map(t => make('li', t)));
      return ul;
    }
    $('news').addEventListener('click', () => openSheet('news'));
    $('hello').addEventListener('click', () => openSheet('hello'));

    // Shows the welcome page to new players.
    function greet() {
      if (!hello || current || !playing() || otherOpen() || shown(document.getElementById('guide'))) return;
      byItself = true;
      sheetNext = 'hello';
      setPage(true);
    }

    const newer = (a, b) => {
      const x = a.split('.').map(Number),
        y = b.split('.').map(Number);
      for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
      return false;
    };
    let newsText = '';

    function tellNews() {
      if (hello || seen === VERSION) return;
      const some = seen ? NEWS.filter(n => newer(n[0], seen)) : NEWS.slice(0, 1).filter(n => n[0] === VERSION);
      const done = () => {
        seen = VERSION;
        saveOff();
      };
      newsText =
        'New in v' +
        VERSION +
        '\n' +
        [...some]
          .sort((a, b) => (b[2] || 0) - (a[2] || 0))
          .flatMap(n => n[1])
          .slice(0, 5)
          .map(t => '• ' + t)
          .join('\n');
      if (!some.length) {
        done();
        return;
      }
      notice(newsText, [['Got it', done]]);
    }

    // Builds the problem report. It holds no names, chat or save data.
    function reportText() {
      const yes = v => (v ? 'yes' : 'no'),
        kb = n => Math.round(n / 1024) + ' KB',
        size = k => (localStorage.getItem(k) || '').length;
      let handler = 'not known',
        style = 'not readable';
      try {
        handler = GM_info.scriptHandler + ' ' + GM_info.version;
      } catch (e) {}
      try {
        const s = JSON.parse(localStorage.getItem('idlevale-ui-chat-v1')),
          l = s && s.layouts && s.layouts[s.active];
        style = l
          ? JSON.stringify({
              hide: l.hide,
              off: l.off,
              vertical: l.vertical,
              size: l.size,
              pos: l.pos,
              look: l.look,
              win: l.win,
              thru: l.thru,
            })
          : 'original game';
      } catch (e) {}
      const all = Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i)),
        bar = moreButton(),
        r = bar && bar.parentElement.getBoundingClientRect();
      let text = [
        'IdleVale Toolkit v' + VERSION + ' problem report, ' + new Date().toLocaleString('en-US'),
        'Browser: ' + navigator.userAgent,
        'Script manager: ' + handler,
        'Window: ' + innerWidth + ' x ' + innerHeight + ', scale ' + devicePixelRatio,
        'Loaded: ' + Math.round((Date.now() - loadedAt) / 60000) + ' min ago',
        'Parts: ' +
          parts
            .map(
              p =>
                p.name +
                ' ' +
                (p.state === 'other' ? 'on in another tab' : p.state === 'old' ? 'off, the old script is on' : p.state),
            )
            .join(', '),
        'Records here: ' +
          yes(recording) +
          ', in the game: ' +
          yes(playing()) +
          ', characters: ' +
          (whose() ? others().length + 1 : 0),
        'Found: bar ' +
          (r ? [r.left, r.top, r.width, r.height].map(Math.round).join(',') : 'no') +
          ', status box ' +
          yes(document.querySelector('#status .st-row')) +
          ', chat ' +
          yes(document.querySelector('.chat-b')) +
          ', name ' +
          yes(nameShown()) +
          ', save ' +
          yes(game),
        'Storage: ' +
          kb(all.reduce((a, k) => a + k.length + size(k), 0)) +
          ' in all, ' +
          kb(all.filter(k => /^idlevale-/.test(k)).reduce((a, k) => a + size(k), 0)) +
          ' from this plugin, game save ' +
          kb(size(GAME_KEY)),
        'Alerts: ' + JSON.stringify(alerts),
        'Layout: ' + style,
        errors.length
          ? 'Errors:\n' +
            errors
              .map(
                e =>
                  new Date(e.t).toLocaleTimeString('en-US') +
                  ' ' +
                  e.part +
                  ', ' +
                  e.doing +
                  ': ' +
                  e.text +
                  '\n' +
                  e.stack,
              )
              .join('\n')
          : 'Errors: none',
      ].join('\n');
      for (const n of new Set([whose(), nameShown(), ...others()])) if (n) text = text.split(n).join('(name)');
      return text;
    }

    $('report').addEventListener('click', async () => {
      const text = ($('reportT').value = reportText());
      $('reportT').hidden = false;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (e) {
        $('reportT').focus();
        $('reportT').select();
      }
      $('reportS').textContent = ok
        ? 'Copied. This is all that’s in it. Paste it in a new issue at github.com/IndicudPlug/idlevale-toolkit/issues'
        : 'Press Ctrl+C to copy this, then paste it in a new issue at github.com/IndicudPlug/idlevale-toolkit/issues';
      $('reportT').scrollIntoView({ block: 'nearest' });
    });

    // Window that the Back button returns to.
    let cameFrom = null;
    const backTo = () =>
      (cameFrom && cameFrom.state === 'on' && wins.find(w => w.at === parts.indexOf(cameFrom))) || null;

    function setPage(on, from) {
      cameFrom = from || null;
      setWindow(page, on);
      showBack();
    }

    function showBack() {
      const w = sheet ? null : backTo();
      $('back').hidden = !w;
      if (w) $('back').title = 'Back to ' + cameFrom.name;
    }

    $('back').addEventListener('click', () => {
      const w = backTo();
      if (w) setWindow(w, true);
    });

    // Corner button, for when no window is available.
    function corner() {
      const gone = current === page || parts.some(p => p.state === 'on');
      if ($('corner').hidden !== gone) $('corner').hidden = gone;
      if (!gone) Object.assign($('corner').style, spot(anchorOf(), 10, 40)[0]);
    }

    function tick() {
      followGame();
      greet();
      if (waiting && nameShown() === whose()) {
        const back = waiting;
        waiting = null;
        for (const p of back) start(p);
        paint();
      }
      watchChat();
      ensureButtons();
      watchWork();
      wins.forEach(drawFlash);
      place();
      corner();
    }

    $('close').addEventListener('click', () => setPage(false));
    $('corner').addEventListener('click', () => setPage(true));

    const STATES = {
      on: 'On',
      off: 'Off',
      other: 'On, in the tab you’re playing in',
      old: 'Off: the old script is still on in Tampermonkey',
      error: 'Stopped after errors',
    };
    let drawn = '';
    const TRY = 'Try the taskbar and notification';
    const ALERTS = [
      ['stop', 'When you stop', 'A button flashes red when you go idle or run out of materials.'],
      [
        'low',
        'Supplies running low',
        'The Loot button flashes orange in a fight when food, potions, runes or ammunition run low.',
      ],
      ['sound', 'Sound', 'A short chime with these alerts.'],
      ...(canCall
        ? [
            [
              'taskbar',
              'Flash the Windows taskbar',
              'When you are in another program. In another tab of this browser you get a notification instead.',
            ],
            [
              'notify',
              'Windows notification',
              'Says what happened, in the corner of your screen, when the game isn’t in front.',
            ],
            ['rare', 'Rare drops too', 'Flashes or notifies for rare drops as well, by the alert level set in Loot.'],
          ]
        : []),
    ];

    // Single-raid notifications.
    function raidRow() {
      const row = make('div', '', 'part'),
        text = make('div');
      text.append(
        make('b', 'At the end of every raid'),
        make('small', 'Cleared or not. For one raid only, use the buttons on its card in Loot.'),
      );
      row.append(
        text,
        ...[
          ['raidNotify', 'Notify'],
          ['raidFlash', 'Flash'],
        ].map(([k, name]) => {
          const b = make('button', name, 'pick');
          b.setAttribute('aria-pressed', String(alerts[k]));
          b.setAttribute('aria-label', name + ' at the end of every raid');
          b.dataset.part = 'alert-' + k;
          b.addEventListener('click', () => {
            alerts[k] = !alerts[k];
            saveOff();
            paint();
          });
          return b;
        }),
      );
      return row;
    }

    let trying = 0;
    $('try').hidden = !canCall;
    $('try').addEventListener('click', () => {
      clearTimeout(trying);
      $('try').textContent = 'Now switch to another program…';
      trying = setTimeout(() => {
        $('try').textContent = TRY;
        callOut('This is a test. It works.');
      }, 6000);
    });

    function line(id, name, about, on, flip, cls) {
      const row = make('div', '', 'part'),
        text = make('div'),
        b = make('button', '', 'switch');
      text.append(make('b', name), make('small', about, cls || ''));
      b.setAttribute('role', 'switch');
      b.setAttribute('aria-checked', String(on));
      b.setAttribute('aria-label', name);
      b.dataset.part = id;
      b.append(make('i'));
      b.addEventListener('click', flip);
      row.append(text, b);
      return row;
    }

    function paint() {
      if (current !== page) return;
      showBack();
      if (sheet) return;
      const sig = JSON.stringify([parts.map(p => p.state), errors.length, alerts, whose(), others()]);
      if (sig === drawn && $('parts').children.length) return;
      drawn = sig;
      const focus = shadow.activeElement && shadow.activeElement.dataset.part;
      $('parts').replaceChildren(
        ...parts.map(p => {
          const on = p.state === 'on' || p.state === 'other';
          return line(
            p.id,
            p.name,
            STATES[p.state],
            on,
            () => turn(p, !on),
            p.state === 'error' || p.state === 'old' ? 'bad' : '',
          );
        }),
      );
      drawChars();
      const flip = k => () => {
        alerts[k] = !alerts[k];
        saveOff();
        if (k === 'sound' && alerts.sound) chime([587, 440]);
        paint();
      };
      $('alerts').replaceChildren(
        ...ALERTS.map(([k, name, about]) => line('alert-' + k, name, about, alerts[k], flip(k))),
        ...(canCall ? [raidRow()] : []),
      );
      $('sizes').replaceChildren(
        line(
          'alert-compact',
          'Compact windows',
          'Everything in this plugin’s windows a fifth smaller, for small screens.',
          alerts.compact,
          () => {
            flip('compact')();
            place();
          },
        ),
        line(
          'alert-raidPoints',
          'Raid points on screen',
          'Your score at the top of the screen during a raid, and for 2 minutes after it. Move or color it in Style, with Move & Edit Things.',
          alerts.raidPoints,
          flip('raidPoints'),
        ),
      );
      $('mins').value = String(alerts.mins);
      if (focus) {
        const b = shadow.querySelector('[data-part=' + focus + ']');
        if (b) b.focus();
      }
      $('elsewhere').hidden = !parts.some(p => p.state === 'other');
      $('errBox').hidden = !errors.length;
      $('errText').value = [
        'IdleVale Toolkit ' + VERSION,
        ...errors.map(
          e => new Date(e.t).toLocaleString() + ' · ' + e.part + ' · ' + e.doing + ' · ' + e.text + '\n' + e.stack,
        ),
      ].join('\n\n');
    }

    function drawChars() {
      const list = others(),
        me = whose();
      $('chars').hidden = !me || !list.length;
      const row = (name, about) => {
        const e = make('div', '', 'copy'),
          text = make('div');
        text.append(make('b', name), make('small', about));
        e.append(text);
        return e;
      };
      $('charList').replaceChildren(
        ...(me ? [row(me, 'These totals are in use now')] : []),
        ...list.map(name => {
          const data = {};
          for (const k of charKeys) {
            const v = localStorage.getItem(aside(k, name));
            if (v !== null) data[k] = v;
          }
          const e = row(name, describe(data)),
            b = make('button', 'Move');
          b.setAttribute('aria-label', 'Move ' + name + '’s totals to ' + me);
          asks(
            b,
            e.firstChild,
            () => name,
            'Puts ' +
              name +
              '’s totals in place of ' +
              me +
              '’s and reloads the page. What you have now is kept as a copy.',
            moveTotals,
          );
          e.append(b);
          return e;
        }),
      );
    }

    $('mins').addEventListener('change', () => {
      alerts.mins = Number($('mins').value) || 10;
      saveOff();
    });
    $('here').addEventListener('click', takeOver);
    $('errShow').addEventListener('click', () => {
      $('errText').hidden = false;
      $('errText').focus();
      $('errText').select();
      $('errText').scrollTop = 0;
    });

    // ------------------------------------------------------------
    // Backups
    // ------------------------------------------------------------
    let picked = null;
    function said(text) {
      $('said').textContent = text;
      $('said').hidden = !text;
      $('picked').hidden = !picked;
    }
    const when = at =>
      new Date(at).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });

    // Button that asks for a second click before it runs.
    function asks(button, text, data, about, work) {
      let timer = 0;
      const label = button.textContent;
      const warning = make(
        'small',
        about || 'This replaces the data you have now and reloads the page. What you have now is kept as a copy.',
        'warn',
      );
      const calm = () => {
        clearTimeout(timer);
        timer = 0;
        button.textContent = label;
        button.classList.remove('sure');
        warning.remove();
      };
      button.addEventListener('click', () => {
        const d = data();
        if (!d) return;
        if (!timer) {
          button.textContent = 'Click again';
          button.classList.add('sure');
          text.append(warning);
          warning.scrollIntoView({ block: 'nearest' });
          timer = setTimeout(calm, 6000);
          return;
        }
        calm();
        button.disabled = true;
        if (work) work(d).catch(moveFailed);
        else
          restore(d).catch(e =>
            notice(
              'The restore didn’t work, and your data is as it was before. Reload the page to go on. Reason: ' + why(e),
              [RELOAD],
            ),
          );
      });
    }

    asks($('restore'), $('pickT').parentElement, () => picked);

    async function listCopies() {
      let list = [];
      try {
        list = await within(
          5000,
          withStore(store => done(store('readonly').getAll())),
        );
      } catch (e) {
        $('copies').replaceChildren(make('p', 'The automatic copies can’t be read. Reason: ' + why(e)));
        return;
      }
      const REASONS = {
        version: 'Before v',
        day: 'Daily copy',
        restore: 'Before a restore',
        wipe: 'Before a full Loot reset',
        char: 'Before a new character',
      };
      $('copies').replaceChildren(
        ...list
          .map((c, i) => {
            const row = make('div', '', 'copy'),
              text = make('div'),
              b = make('button', 'Restore'),
              data = cleanData(c.data);
            const label =
              i === 0
                ? 'First copy'
                : c.reason === 'version'
                  ? REASONS.version + c.version
                  : REASONS[c.reason] || 'Daily copy';
            text.append(make('b', label), make('small', when(c.at)), make('small', describe(data)));
            b.setAttribute('aria-label', 'Restore: ' + label + ', ' + when(c.at));
            asks(b, text, () => data);
            row.append(text, b);
            return row;
          })
          .reverse(),
      );
      if (!list.length) $('copies').append(make('p', 'None yet. The first is made the next time the page loads.'));
    }

    $('out').addEventListener('click', () => {
      saveFile();
      said('Backup file saved.');
    });
    $('in').addEventListener('click', () => $('file').click());
    $('file').addEventListener('change', () => {
      const f = $('file').files[0];
      $('file').value = '';
      if (!f) return;
      f.text()
        .then(t => {
          const raw = JSON.parse(t) || {},
            data = raw.app === HOST_ID ? cleanData(raw.data) : cleanData(fromSingle(raw));
          if (!Object.keys(data).length) throw new Error('Nothing in it.');
          picked = data;
          $('pickT').textContent = f.name;
          const at = raw.at || Date.parse(raw.exportedAt);
          $('pickS').textContent = (at ? 'Saved ' + when(at) + ' · ' : '') + describe(data);
          said('');
        })
        .catch(e => {
          picked = null;
          said('That file isn’t an IdleVale Toolkit backup.');
        });
    });

    if (
      !seen &&
      !hello &&
      localStorage.getItem(OWN_KEY) === null &&
      localStorage.getItem(LAST_KEY) === null &&
      !Object.keys(pluginData()).length
    ) {
      hello = true;
      saveOff();
    }
    const begin = () =>
      findRole().then(() => {
        if (recording) settleMove();
        trustLast();
        startAll();
        tellNews();
      });
    within(5000, backup()).then(begin, e => {
      notice(
        'The automatic backup of your plugin data didn’t work, so nothing was started. Your data has not been touched. Reason: ' +
          why(e),
        [
          ['Save a backup file', saveFile, true],
          ['Start anyway', begin],
        ],
      );
    });
  })(PARTS);
})();
