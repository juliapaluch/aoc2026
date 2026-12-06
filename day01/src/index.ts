async function getFileLines(filename: string): Promise<string[]>  {
	const file = Bun.file(filename);
	const text = await file.text();
	return text.split(/\n/);
}

function searchCrates(input: string[], sortFunc: (a: any, b: any) => number): number {
	let result = 0;
	const counter = new Map();
	for (const line of input) {
		let key = Number(line);
		if (key < 1) { continue; }
		counter.set(key, (counter.get(key) || 0) + 1);
	}
	result = [...counter.entries()]
		.sort(sortFunc)
		.map(entry => entry[0])
		.slice(0, 3)
		.reduce((acc, curr) => acc * curr, 1);
	return result;	
}

function partOne(input: string[]): number {
	return searchCrates(input, (a, b) => b[1] - a[1]);
}

function partTwo(input: string[]): number {
	return searchCrates(input, (a, b) => a[1] - b[1]);
}

let input: string[] = await getFileLines("input/input.txt");
console.log(partOne(input));
console.log(partTwo(input));

