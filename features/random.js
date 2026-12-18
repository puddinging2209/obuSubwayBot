import { filterStationsByLocation } from './locationFilter.js';

export async function handleRandomMessage(message, stations, localGovClient) {
	if (!message.content.startsWith('!random')) return false;

	const filters = message.content.trim().split(/\s+/).slice(1);
	const candidates = await filterStationsByLocation(stations, filters, localGovClient);
	if (candidates.length === 0) {
		await message.reply('該当する駅がありません');
		return true;
	}
	const random = Math.floor(Math.random() * candidates.length);
	await message.reply(candidates[random].name);
	return true;
}
