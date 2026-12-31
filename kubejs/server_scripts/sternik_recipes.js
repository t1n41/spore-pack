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
  event.shaped('kubejs:infection_turret', ['SCS', 'DAD', 'SBS'], { // 31.12: desh z Ksiezyca
    S: 'ad_astra:desh_ingot', C: 'mekanism:elite_control_circuit', D: 'minecraft:dispenser', A: 'mekanism:alloy_reinforced', B: '#forge:storage_blocks/steel'
  }).id('kubejs:infection_turret')
  event.shaped('kubejs:shield_generator', ['SCS', 'ANA', 'SBS'], {
    S: 'ad_astra:desh_ingot', C: 'mekanism:ultimate_control_circuit', A: 'mekanism:alloy_atomic', N: 'kubejs:nest_core', B: '#forge:storage_blocks/steel'
  }).id('kubejs:shield_generator')
})

// 31.12.2026: sprzet z metali z planet
ServerEvents.recipes(function (event) {
  // desh (Ksiezyc)
  event.shaped('64x kubejs:desh_rounds', ['DDD', 'GCG', 'GGG'], {
    D: 'ad_astra:desh_ingot', G: 'minecraft:gunpowder', C: '#forge:ingots/copper'
  }).id('kubejs:desh_rounds')
  // ostrum (Mars): drugi poziom obrony
  event.shaped('kubejs:infection_turret_2', ['OCO', 'OTO', 'OAO'], {
    O: 'ad_astra:ostrum_ingot', C: 'mekanism:ultimate_control_circuit', T: 'kubejs:infection_turret', A: 'mekanism:alloy_atomic'
  }).id('kubejs:infection_turret_2')
  event.shaped('kubejs:shield_generator_2', ['OCO', 'OTO', 'ONO'], {
    O: 'ad_astra:ostrum_ingot', C: 'mekanism:ultimate_control_circuit', T: 'kubejs:shield_generator', N: 'kubejs:nest_core'
  }).id('kubejs:shield_generator_2')
  // ostrum: MekaSuit
  ;[['helmet', 'helmet'], ['bodyarmor', 'chestplate'], ['pants', 'leggings'], ['boots', 'boots']].forEach(function (x) {
    event.remove({ output: 'mekanism:mekasuit_' + x[0], type: 'minecraft:crafting_shaped' })
    event.shaped('mekanism:mekasuit_' + x[0], ['PCP', 'O#O', 'AEA'], {
      P: 'mekanism:hdpe_sheet', C: '#forge:circuits/ultimate', O: 'ad_astra:ostrum_block', '#': 'minecraft:netherite_' + x[1], A: '#forge:pellets/polonium', E: 'mekanism:basic_induction_cell'
    }).id('kubejs:mekasuit_' + x[0])
  })
  // kaloryt (Wenus): bron koncowa
  event.shaped('kubejs:purifier', ['KLK', 'KNK', 'OCO'], {
    K: 'ad_astra:calorite_block', L: 'mekanism:laser', N: 'kubejs:nest_core', O: 'ad_astra:ostrum_block', C: 'mekanism:ultimate_control_circuit'
  }).id('kubejs:purifier')
})
