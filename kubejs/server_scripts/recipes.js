// Recipe changes for the pack. Runs on the server; reload in game with /reload.
// Errors show up in logs/kubejs/server.log.

ServerEvents.recipes(event => {

  event.replaceInput(
    { output: 'mekanism:ingot_steel' },
    'minecraft:iron_ingot',
    'justdirethings:ferricore_ingot'
  )

  event.replaceInput(
    { output: 'mekanism:alloy_reinforced' },
    'mekanism:alloy_infused',
    'justdirethings:celestigem'
  )

  event.replaceInput(
    { output: 'mekanism:alloy_atomic' },
    'mekanism:alloy_reinforced',
    'justdirethings:eclipsealloy_ingot'
  )

  event.replaceInput(
    { output: 'mekanism:alloy_infused' },
    'minecraft:copper_ingot',
    'justdirethings:blazegold_ingot'
  )


  // Remove a recipe:            event.remove({ output: 'modid:item' })
  // Shaped recipe:              event.shaped('modid:item', ['AAA', 'ABA', 'AAA'], { A: 'minecraft:iron_ingot', B: '#c:chests' })
  // Swap an ingredient:         event.replaceInput({ output: 'modid:item' }, 'minecraft:iron_ingot', 'minecraft:copper_ingot')
  // Smelting:                   event.smelting('minecraft:leather', 'minecraft:rotten_flesh')
})
