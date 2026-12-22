// =====================================================================
//  Naprawa konfliktow w craftingu (ten sam uklad -> rozne przedmioty).
//  Laduje sie po unify.js (zz_ = ostatni), wiec skladniki sa juz po podmianie.
// =====================================================================
ServerEvents.recipes(event => {
  // --- Ad Astra: blachy zniknely, wiec plating/panel/plateblock/factory/encased
  //     robily sie z 9 sztabek = to samo co blok metalu.
  //     Teraz: plating z 2x2 sztabek (32 szt.), reszta na stonecutterze z platingu.
  var METALS = [
    ['iron', 'mekanism:enriched_iron'],
    ['steel', 'mekanism:ingot_steel'],
    ['desh', 'ad_astra:desh_ingot'],
    ['ostrum', 'ad_astra:ostrum_ingot'],
    ['calorite', 'ad_astra:calorite_ingot']
  ]
  METALS.forEach(m => {
    var name = m[0], ingot = m[1]
    var plating = 'ad_astra:' + name + '_plating'
    var deco = ['ad_astra:' + name + '_panel', 'ad_astra:' + name + '_plateblock',
      'ad_astra:' + name + '_factory_block', 'ad_astra:encased_' + name + '_block']
    event.remove({ id: plating })
    deco.forEach(id => event.remove({ id: id }))
    event.shaped(Item.of(plating, 32), ['##', '##'], { '#': ingot }).id('kubejs:ad_astra/' + name + '_plating')
    deco.forEach(id => event.stonecutting(id, plating).id('kubejs:ad_astra/stonecutting/' + id.split(':')[1]))
  })

  // --- Ad Astra: czesci rakiety (tez byly 9x stal)
  event.remove({ id: 'ad_astra:engine_frame' })
  event.shaped('ad_astra:engine_frame', ['###', '#B#', '###'], {
    '#': 'mekanism:ingot_steel', B: 'minecraft:iron_bars'
  }).id('kubejs:ad_astra/engine_frame')
  // launch pad: wylaczone, Mekanism: Rocketry ma wlasny launch pad (mekanism_rocketry:launch_pad)
  // event.remove({ id: 'ad_astra:launch_pad' })
  // event.shaped('ad_astra:launch_pad', ['#B#', 'B#B', '#B#'], {
  // '#': 'mekanism:ingot_steel', B: 'minecraft:iron_bars'
  // }).id('kubejs:ad_astra/launch_pad')

  // --- Superb Warfare: lufa mozdzierza = 3 sztabki pionowo, tak samo jak steel spring (poziomo = steel barrel)
  event.remove({ id: 'superbwarfare:mortar_barrel' })
  event.shaped('superbwarfare:mortar_barrel', ['a a', 'a a', 'a a'], { a: 'mekanism:ingot_steel' }).id('kubejs:superbwarfare/mortar_barrel')

  // --- duplikaty po ujednoliceniu (robily to samo co Mekanism, tylko smiecily w JEI)
  ;['ad_astra:steel_block', 'superbwarfare:steel_block', 'ad_astra:steel_ingot', 'ad_astra:steel_nugget',
    'ad_astra:steel_ingot_from_steel_block', 'superbwarfare:steel_ingot_from_block',
    'superbwarfare:lead_block', 'superbwarfare:lead_ingot_from_block'].forEach(id => event.remove({ id: id }))

  // --- olow: galena jest w tagu raw lead, wiec bloki surowcow Mekanism i SBW sie gryzly
  event.replaceInput({ id: 'mekanism:processing/lead/raw_storage_blocks/from_raw' }, '#forge:raw_materials/lead', 'mekanism:raw_lead')
  event.replaceInput({ id: 'mekanism:processing/lead/raw/from_raw_block' }, '#forge:storage_blocks/raw_lead', 'mekanism:block_raw_lead')
  event.replaceInput({ id: 'superbwarfare:raw_galena_block' }, '#forge:raw_materials/lead', 'superbwarfare:galena')
  event.replaceInput({ id: 'superbwarfare:galena_from_raw_block' }, '#forge:storage_blocks/raw_lead', 'superbwarfare:raw_galena_block')

  // --- Quark vs Mekanism/vanilla: 9 wegla drzewnego / 9 brodawek dawalo dwa rozne bloki
  //     (rozpakowanie blokow Quarka zostaje, zeby stare bloki dalo sie odzyskac)
  event.remove({ id: 'quark:building/crafting/compressed/charcoal_block' })
  event.remove({ id: 'quark:building/crafting/compressed/nether_wart_sack' })

  // --- Quark vs Farmer's Delight: 9 marchewek/ziemniakow/buraków dawalo dwie rozne skrzynki
  ;['carrot', 'potato', 'beetroot'].forEach(c => event.remove({ id: 'quark:building/crafting/compressed/' + c + '_crate' }))

  // --- Quark: piec z #forge:cobblestone lapal tez cobbled deepslate (= deepslate furnace)
  event.remove({ id: 'quark:building/crafting/furnaces/cobblestone_furnace' })
  event.shaped('minecraft:furnace', ['###', '# #', '###'], {
    '#': ['minecraft:cobblestone', 'minecraft:mossy_cobblestone', 'ad_astra:moon_cobblestone',
      'ad_astra:mars_cobblestone', 'ad_astra:venus_cobblestone', 'ad_astra:mercury_cobblestone', 'ad_astra:glacio_cobblestone']
  }).id('kubejs:quark/cobblestone_furnace')
})
