// Chowa w JEI przedmioty-duplikaty (lista musi byc taka sama jak w server_scripts/unify.js na serwerze)
const UNIFY = [
  ["spore:circuit_board", "mekanism:basic_control_circuit"],
  ["ad_astra:steel_ingot", "mekanism:ingot_steel"],
  ["superbwarfare:steel_ingot", "mekanism:ingot_steel"],
  ["ad_astra:steel_nugget", "mekanism:nugget_steel"],
  ["ad_astra:steel_block", "mekanism:block_steel"],
  ["superbwarfare:steel_block", "mekanism:block_steel"],
  ["superbwarfare:lead_ingot", "mekanism:ingot_lead"],
  ["superbwarfare:lead_block", "mekanism:block_lead"],
  ["superbwarfare:coal_powder", "mekanism:dust_coal"],
  ["superbwarfare:iron_powder", "mekanism:dust_iron"]
]
// tylko Mekanism (lista jak MEK_ONLY w server_scripts/unify.js)
const MEK_ONLY_HIDE = ["superbwarfare:cell", "superbwarfare:battery", "flashlight:battery", "mcrowners_flashlight:battery",
  "superbwarfare:small_battery_pack", "superbwarfare:medium_battery_pack", "superbwarfare:large_battery_pack",
  "ad_astra:photovoltaic_etrium_cell", "ad_astra:photovoltaic_vesnium_cell",
  "ad_astra:iron_plate", "ad_astra:steel_plate", "superbwarfare:steel_plate", "superbwarfare:copper_plate",
  "ad_astra:desh_plate", "ad_astra:ostrum_plate", "ad_astra:calorite_plate", "ad_astra:etrium_plate",
  "ad_astra:iron_rod", "ad_astra:steel_rod", "ad_astra:etrium_rod", "superbwarfare:tungsten_rod",
  "spore:compound", "spore:compound_plate",
  "superbwarfare:hammer", "superbwarfare:golden_hammer", "superbwarfare:steel_hammer",
  "superbwarfare:diamond_hammer", "superbwarfare:cemented_carbide_hammer", "superbwarfare:netherite_hammer"]
JEIEvents.hideItems(event => {
  UNIFY.forEach(pair => event.hide(pair[0]))
  MEK_ONLY_HIDE.forEach(id => event.hide(id))
})
