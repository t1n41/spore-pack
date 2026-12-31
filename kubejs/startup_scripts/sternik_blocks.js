// ===================== WLASNE BLOKI I ZMIANY BLOKOW (startup) =====================
// MUSI byc identyczny na serwerze, kliencie PC, Macu i w paczce dla graczy (rejestr blokow).
// 19.12.2026:
//  - Steel Reinforced Deepslate Bricks: odpornosc na wybuchy jak obsydian (1200), twardosc 50,
//    wymaga diamentowego kilofa. Receptura w server_scripts/sternik_recipes.js.
//  - Swiecacy plastik z Mekanism Additions: swiatlo 15 zamiast 10.
// ==================================================================================

StartupEvents.registry('block', function (event) {
  event.create('steel_reinforced_deepslate_bricks')
    .displayName('Steel Reinforced Deepslate Bricks')
    .soundType('deepslate_bricks')
    .hardness(50)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .tagBlock('minecraft:needs_diamond_tool')
    .textureAll('kubejs:block/steel_reinforced_deepslate_bricks')
})

var SB_COLORS = ['black', 'red', 'green', 'brown', 'blue', 'purple', 'cyan', 'light_gray', 'gray', 'pink', 'lime', 'yellow', 'light_blue', 'magenta', 'orange', 'white', 'aqua', 'dark_red']
BlockEvents.modification(function (event) {
  SB_COLORS.forEach(function (c) {
    ;['_plastic_glow', '_plastic_glow_slab', '_plastic_glow_stairs'].forEach(function (s) {
      var id = 'mekanismadditions:' + c + s
      if (!Platform.isLoaded('mekanismadditions')) return
      try { event.modify(id, function (block) { block.lightEmission = 15 }) } catch (err) { console.warn('[sternik_blocks] ' + id + ': ' + err) }
    })
  })
})

// ---- 20.12.2026: przedmioty i bloki do rozgrywki (sternik_gameplay.js) ----
StartupEvents.registry('item', function (event) {
  event.create('nest_scanner').displayName('Skaner gniazd').maxStackSize(1).rarity('uncommon')
    .tooltip('PPM: kierunek i odległość do najbliższego gniazda').texture('kubejs:item/nest_scanner')
  event.create('nest_core').displayName('Rdzeń gniazda').rarity('epic').glow(true)
    .tooltip('Wypada ze zniszczonego gniazda').texture('kubejs:item/nest_core')
})
StartupEvents.registry('block', function (event) {
  event.create('infection_turret').displayName('Wieżyczka antyinfekcyjna').soundType('metal').hardness(6).resistance(30)
    .requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_iron_tool')
    .textureAll('kubejs:block/infection_turret').texture('up', 'kubejs:block/infection_turret_top')
  event.create('shield_generator').displayName('Generator osłony').soundType('metal').hardness(6).resistance(1200)
    .requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_diamond_tool').lightLevel(0.8)
    .textureAll('kubejs:block/shield_generator').texture('up', 'kubejs:block/shield_generator_top')
})

// ---- 31.12.2026: sprzet z metali z planet (sternik_kosmos.js, sternik_gameplay.js) ----
StartupEvents.registry('item', function (event) {
  event.create('desh_rounds').displayName('Naboje deshowe').rarity('uncommon')
    .tooltip('Noś w ekwipunku: każde trafienie infected z broni palnej').tooltip('zużywa 1 nabój i zadaje x2.5').texture('kubejs:item/desh_rounds')
  event.create('purifier').displayName('Oczyszczacz').maxStackSize(1).rarity('epic').glow(true)
    .tooltip('PPM: promień (64 kratki), który wypala infected').tooltip('Nie rani graczy i nie niszczy bloków').texture('kubejs:item/purifier')
})
StartupEvents.registry('block', function (event) {
  event.create('infection_turret_2').displayName('Wieżyczka antyinfekcyjna II').soundType('metal').hardness(8).resistance(1200)
    .requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_diamond_tool')
    .textureAll('kubejs:block/infection_turret_2').texture('up', 'kubejs:block/infection_turret_2_top')
  event.create('shield_generator_2').displayName('Generator osłony II').soundType('metal').hardness(8).resistance(1200)
    .requiresTool(true).tagBlock('minecraft:mineable/pickaxe').tagBlock('minecraft:needs_diamond_tool').lightLevel(0.9)
    .textureAll('kubejs:block/shield_generator_2').texture('up', 'kubejs:block/shield_generator_2_top')
})
