// Recipe changes for the pack. Runs on the server; reload in game with /reload.
// Errors show up in logs/kubejs/server.log.

ServerEvents.recipes(event => {
  event.remove({ id: 'mekanism:control_circuit/infused_advanced' })
  event.remove({ id: 'mekanism:control_circuit/infused_elite' })
  event.remove({ id: 'mekanism:control_circuit/infused_ultimate' })

  event.remove({ output: 'angelring:diamond_ring' })

  const printedCircuitRecipes = [
    ['ae2:inscriber/logic_processor_print', 'ae2:logic_processor_press', 'ae2:printed_logic_processor', { tag: 'c:ingots/gold' }],
    ['ae2:inscriber/calculation_processor_print', 'ae2:calculation_processor_press', 'ae2:printed_calculation_processor', { item: 'ae2:certus_quartz_crystal' }],
    ['ae2:inscriber/engineering_processor_print', 'ae2:engineering_processor_press', 'ae2:printed_engineering_processor', { tag: 'c:gems/diamond' }],
    ['advanced_ae:quantum_processor_print', 'advanced_ae:quantum_processor_press', 'advanced_ae:printed_quantum_processor', { item: 'advanced_ae:quantum_alloy' }],
    ['extendedae:inscriber/concurrent_print', 'extendedae:concurrent_processor_press', 'extendedae:concurrent_processor_print', { tag: 'c:gems/entro' }]
  ]

  for (const [id, press, result, middle] of printedCircuitRecipes) {
    event.remove({ id })
    event.custom({
      type: 'ae2:inscriber',
      ingredients: {
        top: { item: press },
        middle,
        bottom: { tag: 'c:plastics' }
      },
      mode: 'inscribe',
      result: { count: 1, id: result }
    })
  }

  event.replaceInput(
    { output: 'oritech:steel_ingot' },
    '#c:ingots/iron',
    'justdirethings:ferricore_ingot'
  )

  event.replaceInput(
    { output: 'oritech:biosteel_ingot' },
    '#c:ingots/iron',
    'justdirethings:ferricore_ingot'
  )

  event.replaceInput(
    { id: 'mekanism:processing/steel/enriched_iron_to_dust' },
    'mekanism:enriched_iron',
    'justdirethings:ferricore_ingot'
  )

  event.replaceInput(
    { id: 'refinedstorage:processor_binding' },
    '#c:slime_balls',
    '#c:plastics'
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

  event.remove({ type: 'ars_nouveau:imbuement', output: 'ars_nouveau:source_gem' })
  event.remove({ type: 'ars_nouveau:imbuement', output: 'ars_nouveau:source_gem_block' })

  event.custom({
    type: 'ars_nouveau:imbuement',
    input: { item: 'minecraft:amethyst_shard' },
    output: { count: 1, id: 'ars_nouveau:source_gem' },
    pedestalItems: [],
    source: 1000
  })

  event.custom({
    type: 'ars_nouveau:imbuement',
    input: { tag: 'c:gems/lapis' },
    output: { count: 1, id: 'ars_nouveau:source_gem' },
    pedestalItems: [],
    source: 1000
  })

  event.custom({
    type: 'ars_nouveau:imbuement',
    input: { item: 'minecraft:amethyst_block' },
    output: { count: 1, id: 'ars_nouveau:source_gem_block' },
    pedestalItems: [],
    source: 4000
  })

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
