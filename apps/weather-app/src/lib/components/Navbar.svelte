<script lang="ts">
	import { route, navigateLink } from '../store/router';

	const locationId = $derived($route.locationId);
	const locationPath = $derived(`/${locationId}`);
	const weekPath = $derived(`/week/${locationId}`);
	const todayPath = $derived(`/today/${locationId}`);

	const locationActive = $derived($route.view === 'location');
	const weekActive = $derived($route.view === 'week');
	const todayActive = $derived($route.view === 'today');
</script>

<nav>
  <a
    href={locationPath}
    onclick={(e) => navigateLink(e, locationPath)}
    class={locationActive ? 'navlink active' : 'navlink'}
    aria-current={locationActive ? 'page' : undefined}
  >Location</a>
  <a
    href={weekPath}
    onclick={(e) => navigateLink(e, weekPath)}
    class={weekActive ? 'navlink active' : 'navlink'}
    aria-current={weekActive ? 'page' : undefined}
  >Week</a>
  <a
    href={todayPath}
    onclick={(e) => navigateLink(e, todayPath)}
    class={todayActive ? 'navlink active' : 'navlink'}
    aria-current={todayActive ? 'page' : undefined}
  >Today</a>
</nav>

<style>
.navlink {
    border: 1px solid var(--c-fg-strong);
    color: inherit;
    font-size: 0.9rem;
    padding: 1.25rem;
    text-decoration: none;
}

.active {
  background-color: var(--c-surface-contrast);
  color: var(--c-bg);
}
</style>