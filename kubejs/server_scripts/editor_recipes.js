// Made by the quest editor's Recipes page. Don't edit by hand: the editor rewrites this file.
// Anything the page can't do can still go in another script, like recipes.js.
const PQ_EDITOR_RECIPES = {
  "recipes": [],
  "removed": [
    "mekanism:control_circuit/infused_advanced",
    "mekanism:control_circuit/infused_elite",
    "mekanism:control_circuit/infused_ultimate",
    "ae2:inscriber/logic_processor_print",
    "ae2:inscriber/calculation_processor_print",
    "ae2:inscriber/engineering_processor_print",
    "advanced_ae:quantum_processor_print",
    "extendedae:inscriber/concurrent_print"
  ],
  "removeAll": [
    {
      "output": "angelring:diamond_ring"
    },
    {
      "type": "ars_nouveau:imbuement",
      "output": "ars_nouveau:source_gem"
    },
    {
      "type": "ars_nouveau:imbuement",
      "output": "ars_nouveau:source_gem_block"
    }
  ],
  "swaps": [
    {
      "match": {
        "output": "oritech:steel_ingot"
      },
      "from": "#c:ingots/iron",
      "to": "justdirethings:ferricore_ingot"
    },
    {
      "match": {
        "output": "oritech:biosteel_ingot"
      },
      "from": "#c:ingots/iron",
      "to": "justdirethings:ferricore_ingot"
    },
    {
      "match": {
        "id": "mekanism:processing/steel/enriched_iron_to_dust"
      },
      "from": "mekanism:enriched_iron",
      "to": "justdirethings:ferricore_ingot"
    },
    {
      "match": {
        "id": "refinedstorage:processor_binding"
      },
      "from": "#c:slime_balls",
      "to": "#c:plastics"
    },
    {
      "match": {
        "output": "mekanism:alloy_reinforced"
      },
      "from": "mekanism:alloy_infused",
      "to": "justdirethings:celestigem"
    },
    {
      "match": {
        "output": "mekanism:alloy_atomic"
      },
      "from": "mekanism:alloy_reinforced",
      "to": "justdirethings:eclipsealloy_ingot"
    },
    {
      "match": {
        "output": "mekanism:alloy_infused"
      },
      "from": "minecraft:copper_ingot",
      "to": "justdirethings:blazegold_ingot"
    }
  ],
  "machine": [
    {
      "id": "kubejs:editor/machine/ae2_printed_logic_processor_1",
      "output": "ae2:printed_logic_processor",
      "json": {
        "type": "ae2:inscriber",
        "ingredients": {
          "top": {
            "item": "ae2:logic_processor_press"
          },
          "middle": {
            "tag": "c:ingots/gold"
          },
          "bottom": {
            "tag": "c:plastics"
          }
        },
        "mode": "inscribe",
        "result": {
          "count": 1,
          "id": "ae2:printed_logic_processor"
        }
      },
      "replaces": "ae2:inscriber/logic_processor_print"
    },
    {
      "id": "kubejs:editor/machine/ae2_printed_calculation_processor_1",
      "output": "ae2:printed_calculation_processor",
      "json": {
        "type": "ae2:inscriber",
        "ingredients": {
          "top": {
            "item": "ae2:calculation_processor_press"
          },
          "middle": {
            "item": "ae2:certus_quartz_crystal"
          },
          "bottom": {
            "tag": "c:plastics"
          }
        },
        "mode": "inscribe",
        "result": {
          "count": 1,
          "id": "ae2:printed_calculation_processor"
        }
      },
      "replaces": "ae2:inscriber/calculation_processor_print"
    },
    {
      "id": "kubejs:editor/machine/ae2_printed_engineering_processor_1",
      "output": "ae2:printed_engineering_processor",
      "json": {
        "type": "ae2:inscriber",
        "ingredients": {
          "top": {
            "item": "ae2:engineering_processor_press"
          },
          "middle": {
            "tag": "c:gems/diamond"
          },
          "bottom": {
            "tag": "c:plastics"
          }
        },
        "mode": "inscribe",
        "result": {
          "count": 1,
          "id": "ae2:printed_engineering_processor"
        }
      },
      "replaces": "ae2:inscriber/engineering_processor_print"
    },
    {
      "id": "kubejs:editor/machine/advanced_ae_printed_quantum_processor_1",
      "output": "advanced_ae:printed_quantum_processor",
      "json": {
        "type": "ae2:inscriber",
        "ingredients": {
          "top": {
            "item": "advanced_ae:quantum_processor_press"
          },
          "middle": {
            "item": "advanced_ae:quantum_alloy"
          },
          "bottom": {
            "tag": "c:plastics"
          }
        },
        "mode": "inscribe",
        "result": {
          "count": 1,
          "id": "advanced_ae:printed_quantum_processor"
        }
      },
      "replaces": "advanced_ae:quantum_processor_print"
    },
    {
      "id": "kubejs:editor/machine/extendedae_concurrent_processor_print_1",
      "output": "extendedae:concurrent_processor_print",
      "json": {
        "type": "ae2:inscriber",
        "ingredients": {
          "top": {
            "item": "extendedae:concurrent_processor_press"
          },
          "middle": {
            "tag": "c:gems/entro"
          },
          "bottom": {
            "tag": "c:plastics"
          }
        },
        "mode": "inscribe",
        "result": {
          "count": 1,
          "id": "extendedae:concurrent_processor_print"
        }
      },
      "replaces": "extendedae:inscriber/concurrent_print"
    },
    {
      "id": "kubejs:editor/machine/ars_nouveau_source_gem_1",
      "output": "ars_nouveau:source_gem",
      "json": {
        "type": "ars_nouveau:imbuement",
        "input": {
          "item": "minecraft:amethyst_shard"
        },
        "output": {
          "count": 1,
          "id": "ars_nouveau:source_gem"
        },
        "pedestalItems": [],
        "source": 1000
      }
    },
    {
      "id": "kubejs:editor/machine/ars_nouveau_source_gem_2",
      "output": "ars_nouveau:source_gem",
      "json": {
        "type": "ars_nouveau:imbuement",
        "input": {
          "tag": "c:gems/lapis"
        },
        "output": {
          "count": 1,
          "id": "ars_nouveau:source_gem"
        },
        "pedestalItems": [],
        "source": 1000
      }
    },
    {
      "id": "kubejs:editor/machine/ars_nouveau_source_gem_block_1",
      "output": "ars_nouveau:source_gem_block",
      "json": {
        "type": "ars_nouveau:imbuement",
        "input": {
          "item": "minecraft:amethyst_block"
        },
        "output": {
          "count": 1,
          "id": "ars_nouveau:source_gem_block"
        },
        "pedestalItems": [],
        "source": 4000
      }
    }
  ],
  "owners": {
    "ae2:inscriber/logic_processor_print": "ae2:printed_logic_processor",
    "ae2:inscriber/calculation_processor_print": "ae2:printed_calculation_processor",
    "ae2:inscriber/engineering_processor_print": "ae2:printed_engineering_processor",
    "advanced_ae:quantum_processor_print": "advanced_ae:printed_quantum_processor",
    "extendedae:inscriber/concurrent_print": "extendedae:concurrent_processor_print",
    "mekanism:control_circuit/infused_advanced": "mekanism:advanced_control_circuit",
    "mekanism:control_circuit/infused_elite": "mekanism:elite_control_circuit",
    "mekanism:control_circuit/infused_ultimate": "mekanism:ultimate_control_circuit",
    "mekanism:processing/steel/enriched_iron_to_dust": "mekanism:dust_steel",
    "refinedstorage:processor_binding": "refinedstorage:processor_binding"
  }
}
// end

ServerEvents.recipes(event => {
  let D = PQ_EDITOR_RECIPES
  D.removed.forEach(id => event.remove({id: id}))
  ;(D.removeAll || []).forEach(f => event.remove(f.type ? {type: f.type, output: f.output} : {output: f.output}))
  ;(D.machine || []).forEach(m => event.custom(m.json).id(m.id))
  ;(D.swaps || []).forEach(s => event.replaceInput(s.match, s.from, s.to))
  D.recipes.forEach(r => {
    if (r.replace) event.remove({output: r.output})
    let out = Item.of(r.output, r.count || 1)
    if (r.kind === 'shaped') event.shaped(out, r.pattern, r.key).id(r.id)
    else event.shapeless(out, r.ingredients).id(r.id)
  })
})
