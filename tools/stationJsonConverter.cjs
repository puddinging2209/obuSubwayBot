const stations = require('../temp/stations.json');
const fs = require('fs');

const result = Object.values(stations)
	.map((s) => ({
		name: s.name,
		id: s.id,
		lines: s.routes,
		govId: s.govId,
		pos: [s.lat, s.lng],
	}))
	.sort((a, b) => a.id.localeCompare(b.id));

const json = JSON.stringify(result);
fs.writeFileSync('stationList.json', json);
