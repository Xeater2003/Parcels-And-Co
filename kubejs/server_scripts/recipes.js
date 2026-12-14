// Recipe changes you write by hand. Runs on the server; reload in game with /reload.
// Errors show up in logs/kubejs/server.log.
//
// The pack's recipe changes are made in the quest editor's Recipes page, which writes
// editor_recipes.js (turned-off recipes, ingredient swaps, machine and crafting recipes).
// Use this file only for things that page can't do.

ServerEvents.recipes(event => {

  // Remove a recipe:            event.remove({ output: 'modid:item' })
  // Shaped recipe:              event.shaped('modid:item', ['AAA', 'ABA', 'AAA'], { A: 'minecraft:iron_ingot', B: '#c:chests' })
  // Swap an ingredient:         event.replaceInput({ output: 'modid:item' }, 'minecraft:iron_ingot', 'minecraft:copper_ingot')
  // Smelting:                   event.smelting('minecraft:leather', 'minecraft:rotten_flesh')
})
