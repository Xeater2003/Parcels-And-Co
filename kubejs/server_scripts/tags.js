// Item tags for the pack's quests. Reload in game with /reload.

ServerEvents.tags('item', event => {
  // "A Picture of the Cube" (Mark Rover) accepts a 4k storage disk from either Refined Storage or AE2.
  event.add('reincorporated:storage_disks_4k', [
    'refinedstorage:4k_storage_disk',
    'ae2:item_storage_cell_4k'
  ])
})
