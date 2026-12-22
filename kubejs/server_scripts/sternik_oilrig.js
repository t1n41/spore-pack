// ===================== OIL RIG: TYLKO NAD ZLOZEM ROPY Z AD ASTRA + STAWIANIE NA WODZIE =====================
// 19.12.2026
// 1) Oil Rig (mekanism_rocketry:oil_rig) da sie postawic tylko nad zlozem ropy z Ad Astra (oil well:
//    ropa wylewajaca sie z dna oceanu). Szuka bloku ad_astra:oil w promieniu OR_RADIUS i do OR_DEPTH w dol.
//    Gdzie indziej postawienie jest anulowane z komunikatem, wiec platforma bez zloza nie powstanie.
//    Nad zlozem: jezeli losowe zloze chunku (OilReservoirData) jest puste, dostaje OR_MIN..OR_MAX wiader.
// 2) Prawy klik platforma w powierzchnie wody stawia ja na wodzie (jak lilie wodne).
// Uwaga: platformy postawione przed ta zmiana nie sa sprawdzane.
// ===========================================================================================================

var OR_ID = 'mekanism_rocketry:oil_rig'
var OR_OIL = 'ad_astra:oil'
var OR_RADIUS = 7
var OR_DEPTH = 48
var OR_MIN = 300, OR_MAX = 900 // wiadra ropy dla zloza oil well
var OR_REACH = 6

var OR_BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
var OR_Vec3 = Java.loadClass('net.minecraft.world.phys.Vec3')
var OR_BlockHitResult = Java.loadClass('net.minecraft.world.phys.BlockHitResult')
var OR_UseOnContext = Java.loadClass('net.minecraft.world.item.context.UseOnContext')
var OR_Direction = Java.loadClass('net.minecraft.core.Direction')
var OR_Data = null
try { OR_Data = Java.loadClass('pl.sternik.mekrocketry.common.oil.OilReservoirData') } catch (err) { console.warn('[sternik_oilrig] brak OilReservoirData: ' + err) }

function OR_call(o, names) {
  var args = Array.prototype.slice.call(arguments, 2)
  for (var i = 0; i < names.length; i++) { var f = o[names[i]]; if (typeof f == 'function') return f.apply(o, args) }
  throw new Error('brak metody ' + names.join('/'))
}

function OR_findOil(level, x, y, z) {
  for (var dy = 3; dy >= -OR_DEPTH; dy--) {
    for (var dx = -OR_RADIUS; dx <= OR_RADIUS; dx++) for (var dz = -OR_RADIUS; dz <= OR_RADIUS; dz++) {
      if (String(level.getBlock(x + dx, y + dy, z + dz).id) == OR_OIL) return true
    }
  }
  return false
}

BlockEvents.placed(OR_ID, function (event) {
  var b = event.block, level = event.level
  var x = b.x, y = b.y, z = b.z
  var ok = false
  try { ok = OR_findOil(level, x, y, z) } catch (err) { console.error('[sternik_oilrig] skan: ' + err); return }
  if (!ok) {
    if (event.player) event.player.tell(Text.red('Brak złoża ropy pod platformą. Oil Rig działa tylko nad wyciekiem ropy z dna oceanu (złoże Ad Astra).'))
    event.cancel()
    return
  }
  if (!OR_Data) return
  try {
    var mc = level.minecraftLevel || level
    var data = OR_Data.get(mc)
    var pos = new OR_BlockPos(x, y, z)
    if (Number(data.getRemaining(mc, pos)) <= 0) {
      var buckets = OR_MIN + Math.floor(Math.random() * (OR_MAX - OR_MIN + 1))
      data.setRemaining(pos, buckets * 1000)
      if (event.player) event.player.tell(Text.green('Złoże ropy: ok. ' + buckets + ' wiader.'))
    }
  } catch (err) { console.error('[sternik_oilrig] zloze: ' + err) }
})

// stawianie na wodzie: prawy klik "w powietrze" (vanilla nie widzi wody) -> szukamy wody na linii wzroku
ItemEvents.rightClicked(OR_ID, function (event) {
  var p = event.player
  if (!p || event.level.isClientSide()) return
  try {
    var yaw = p.yaw * 0.017453292519943295, pitch = p.pitch * 0.017453292519943295
    var lx = -Math.sin(yaw) * Math.cos(pitch), ly = -Math.sin(pitch), lz = Math.cos(yaw) * Math.cos(pitch)
    var ex = p.x, ey = p.y + p.eyeHeight, ez = p.z
    var hit = null
    for (var d = 0.25; d <= OR_REACH; d += 0.25) {
      var bx = Math.floor(ex + lx * d), by = Math.floor(ey + ly * d), bz = Math.floor(ez + lz * d)
      var id = String(event.level.getBlock(bx, by, bz).id)
      if (id == 'minecraft:air' || id == 'minecraft:cave_air') continue
      if (id == 'minecraft:water') hit = [bx, by, bz]
      break
    }
    if (!hit) return
    var pos = new OR_BlockPos(hit[0], hit[1], hit[2])
    var bhr = new OR_BlockHitResult(new OR_Vec3(hit[0] + 0.5, hit[1] + 1.0, hit[2] + 0.5), OR_Direction.UP, pos, false)
    var ctx = new OR_UseOnContext(p, event.hand, bhr)
    OR_call(event.item, ['useOn', 'm_41661_'], ctx)
    p.swing(event.hand)
    event.cancel()
  } catch (err) { console.error('[sternik_oilrig] woda: ' + err) }
})
