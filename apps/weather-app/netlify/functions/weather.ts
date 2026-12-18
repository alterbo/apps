import { proxyOpenWeather } from '../lib/openweather.ts';

export default (req: Request) => proxyOpenWeather(req, 'weather');
