const UNITS = ['metric', 'imperial', 'standard'];

const json = (body: unknown, status: number) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});

export const proxyOpenWeather = async (req: Request, endpoint: 'weather' | 'forecast') => {
	try {
		const params = new URL(req.url).searchParams;
		const lat = params.get('lat');
		const lon = params.get('lon');
		const units = params.get('units') ?? 'metric';

		if (!lat || !lon) {
			return json({ error: 'lat and lon query parameters are required' }, 400);
		}

		const latNum = parseFloat(lat);
		const lonNum = parseFloat(lon);

		if (isNaN(latNum) || isNaN(lonNum)) {
			return json({ error: 'lat and lon must be valid numbers' }, 400);
		}

		if (!UNITS.includes(units)) {
			return json({ error: `units must be one of: ${UNITS.join(', ')}` }, 400);
		}

		const apiKey = process.env.OPENWEATHER_API_KEY;
		if (!apiKey) {
			return json({ error: 'API key not configured' }, 500);
		}

		const query = new URLSearchParams({
			lat: String(latNum),
			lon: String(lonNum),
			appid: apiKey,
			units,
		});
		const response = await fetch(`https://api.openweathermap.org/data/2.5/${endpoint}?${query}`);

		return json(await response.json(), response.status);
	} catch {
		return json({ error: 'Internal server error' }, 500);
	}
};
