<script lang="ts">
  let { count }: { count: number } = $props()
</script>

<div class="bg-white dark:bg-black flex items-center p-3">
  <span class="mr-3 text-xs">Score:</span>
  <span class="text-3xl">{ count }</span>
</div>
