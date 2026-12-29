<script lang="ts">
	import styles from './Today.module.css';

	import DayImage from '../layout/DayImage.svelte';
	import Bevel from '../layout/Bevel.svelte';

	import { locations } from '../location/locations';
	import { baseURL } from '../../../lib/api/api';
	import type { Today as TodayModel, TodayApiResponse } from '../../types/today';
	import { route } from '../../store/router';

	let today: TodayModel | undefined = $state();
	let loading = $state(false);
	let error: string | undefined = $state();

	const locationId = $derived($route.locationId);
	const location = $derived(locations.find((l) => l.url === locationId));
	const lat = $derived(location?.lat);
	const lon = $derived(location?.lon);

	const fetchToday = async (latitude: number, longitude: number) => {
		loading = true;
		error = undefined;
		try {
			const response = await fetch(
				`${baseURL}/weather?lat=${latitude}&lon=${longitude}&units=metric`
			);
			const data: TodayApiResponse = await response.json();
			today = data;
		} catch (e) {
			error = e instanceof Error ? e.message : String(e);
		} finally {
			loading = false;
		}
	};

	let lastFetchKey = '';
	$effect(() => {
		const key = lat != null && lon != null ? `${lat},${lon}` : '';
		if (key && key !== lastFetchKey) {
			lastFetchKey = key;
			fetchToday(lat!, lon!);
		}
	});
</script>

{#if location}
	<div class={styles.today}>
		<h1 class={styles.title}>Now in {location.label ?? ''}</h1>
		<div class={styles.container}>
			<div class={styles.bg}>
				<DayImage name={today?.weather?.[0]?.id?.toString() ?? ''} />
			</div>
			<div class={styles.frame}>
				<Bevel match={true} />
				<div class={styles.secondary}>
					<span>{today?.main.temp_min}º</span>
				</div>
				<div class={styles.main}>
					<span>{today?.main.temp}º</span>
				</div>
				<div class={styles.tertiary}>
					<span>{today?.main.temp_max}º</span>
				</div>
			</div>
		</div>
	</div>
{/if}
