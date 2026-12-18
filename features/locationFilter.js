export async function filterStationsByLocation(stations, filters, localGovClient) {
	if (filters.length === 0) return stations;

	const resolvedFilters = await Promise.all(
		filters.map(async (filter) => {
			const prefectureCode =
				localGovClient.getPrefectureCodeByName(filter) ?? (/^\d{1,2}$/.test(filter) ? filter.padStart(2, '0') : null);
			const municipalityCode = /^\d{6}$/.test(filter)
				? filter
				: prefectureCode
					? null
					: await localGovClient.getLocalGovCodeByName(filter, { target: 'cities' });

			return { filter, municipalityCode, prefectureCode };
		}),
	);

	return stations.filter((station) =>
		resolvedFilters.some(
			({ filter, municipalityCode, prefectureCode }) =>
				filter === station.prefecture ||
				filter === station.city ||
				filter === station.govId ||
				municipalityCode === station.govId ||
				(prefectureCode !== null && station.govId.startsWith(prefectureCode)),
		),
	);
}
