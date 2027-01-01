// ===================== OIL RIG: WYDOBYCIE TYLKO PRZY ZLOZU ROPY Z AD ASTRA + STAWIANIE NA WODZIE =====================
// 19.12.2026
// 1) Oil Rig (mekanism_rocketry:oil_rig) da sie postawic wszedzie, ale wydobywa tylko przy zlozu ropy z Ad Astra
//    (oil well: ropa wylewajaca sie z dna oceanu). Szuka bloku ad_astra:oil w chunku platformy + OR_RADIUS kratek
//    dookola i do OR_DEPTH w dol. Od 31.12: bez zloza platforma zostaje, jest komunikat, a zloze chunku dostaje 0.
//    (Nie anulowac postawienia: gra gracza pokazuje wtedy pusty slot, jakby maszyna zniknela.)
//    Przy zlozu: jezeli losowe zloze chunku (OilReservoirData) jest puste, dostaje OR_MIN..OR_MAX wiader.
//    Zloze jest wspolne dla chunku: gdy stoi w nim juz inna platforma, bez ropy w okolicy niczego nie zeruje.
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

// ropa w chunku platformy i OR_RADIUS kratek dookola niego (zloze jest liczone na chunk)
function OR_findOil(level, x, y, z) {
  var cx = Math.floor(x / 16) * 16, cz = Math.floor(z / 16) * 16
  for (var by = y + 3; by >= y - OR_DEPTH; by--) {
    for (var bx = cx - OR_RADIUS; bx <= cx + 15 + OR_RADIUS; bx++) for (var bz = cz - OR_RADIUS; bz <= cz + 15 + OR_RADIUS; bz++) {
      if (String(level.getBlock(bx, by, bz).id) == OR_OIL) return true
    }
  }
  return false
}

// czy w tym chunku stoi juz inna platforma
function OR_otherRig(level, x, y, z) {
  var cx = Math.floor(x / 16) * 16, cz = Math.floor(z / 16) * 16
  for (var by = y - OR_DEPTH; by <= y + OR_DEPTH; by++) {
    for (var bx = cx; bx < cx + 16; bx++) for (var bz = cz; bz < cz + 16; bz++) {
      if (bx == x && by == y && bz == z) continue
      if (String(level.getBlock(bx, by, bz).id) == OR_ID) return true
    }
  }
  return false
}

BlockEvents.placed(OR_ID, function (event) {
  var b = event.block, level = event.level
  var x = b.x, y = b.y, z = b.z
  try {
    var ok = OR_findOil(level, x, y, z)
    var mc = level.minecraftLevel || level
    var data = OR_Data ? OR_Data.get(mc) : null
    var pos = new OR_BlockPos(x, y, z)
    var left = data ? Number(data.getRemaining(mc, pos)) : 0
    if (!ok) {
      if (left > 0 && OR_otherRig(level, x, y, z)) return
      if (data && left > 0) data.setRemaining(pos, 0)
      if (event.player) event.player.tell(Text.red('Brak złóż ropy w okolicy.'))
      return
    }
    if (data && left <= 0) {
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
