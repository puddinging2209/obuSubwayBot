const lines = require('../temp/lines.json');
const fs = require('fs');

const result = Object.values(lines)
	.map((l) => ({
		name: l.name,
		id: l.id,
		color: l.color,
	}))
	.sort((a, b) => a.id.localeCompare(b.id));

const json = JSON.stringify(result);
fs.writeFileSync('lineList.json', json);
