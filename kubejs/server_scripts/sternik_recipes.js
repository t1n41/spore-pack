// Receptury wlasnych blokow (19.12.2026)
ServerEvents.recipes(function (event) {
  // 20.12: kraty, deepslate bricks, pyl obsydianu, sztabka stali -> 4x Steel Reinforced Deepslate Bricks
  event.shaped('4x kubejs:steel_reinforced_deepslate_bricks', ['BDB', 'OSO', 'BDB'], {
    B: 'minecraft:iron_bars',
    D: 'minecraft:deepslate_bricks',
    O: '#forge:dusts/obsidian',
    S: '#forge:ingots/steel'
  }).id('kubejs:steel_reinforced_deepslate_bricks')
})

// 20.12.2026: rozgrywka
ServerEvents.recipes(function (event) {
  event.shaped('kubejs:nest_scanner', ['ICI', 'RMR', 'IRI'], {
    I: '#forge:ingots/steel', C: 'minecraft:compass', M: 'spore:cerebrum', R: 'minecraft:redstone'
  }).id('kubejs:nest_scanner')
  event.shaped('kubejs:infection_turret', ['SCS', 'DAD', 'SBS'], {
    S: '#forge:ingots/steel', C: 'mekanism:elite_control_circuit', D: 'minecraft:dispenser', A: 'mekanism:alloy_reinforced', B: '#forge:storage_blocks/steel'
  }).id('kubejs:infection_turret')
  event.shaped('kubejs:shield_generator', ['SCS', 'ANA', 'SBS'], {
    S: '#forge:ingots/steel', C: 'mekanism:ultimate_control_circuit', A: 'mekanism:alloy_atomic', N: 'kubejs:nest_core', B: '#forge:storage_blocks/steel'
  }).id('kubejs:shield_generator')
})
