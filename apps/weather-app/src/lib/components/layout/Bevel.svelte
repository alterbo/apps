<script lang="ts">
	import styles from './Bevel.module.css';

	let { match = false }: { match?: boolean } = $props();

	const cssName = $derived(match ? styles.circle : styles.overflowcircle);
</script>

<div class={cssName}></div>
<div class={cssName}></div>
<div class={cssName}></div>
<div class={cssName}></div>
