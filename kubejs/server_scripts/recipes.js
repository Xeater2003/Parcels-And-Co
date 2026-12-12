// Recipe changes for the pack. Runs on the server; reload in game with /reload.
// Errors show up in logs/kubejs/server.log.

ServerEvents.recipes(event => {
  // Example (placeholder): a shapeless recipe that turns 2 sugar cane into 4 paper.
  event.shapeless('4x minecraft:paper', ['minecraft:sugar_cane', 'minecraft:sugar_cane'])

  // Remove a recipe:            event.remove({ output: 'modid:item' })
  // Shaped recipe:              event.shaped('modid:item', ['AAA', 'ABA', 'AAA'], { A: 'minecraft:iron_ingot', B: '#c:chests' })
  // Swap an ingredient:         event.replaceInput({ output: 'modid:item' }, 'minecraft:iron_ingot', 'minecraft:copper_ingot')
  // Smelting:                   event.smelting('minecraft:leather', 'minecraft:rotten_flesh')
})
