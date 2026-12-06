async function getFileLines(filename: string): Promise<string[]>  {
	const file = Bun.file(filename);
	const text = await file.text();
	return text.split(/\n/);
}



function partOne(input: string[]): number {
	let result = 0;
	const counter = new Map();
	for (const line of input) {
		let key = Number(line);
		counter.set(key, (counter.get(key) || 0) + 1);
	}
	result = [...counter.entries()]
		.sort((a, b) => b[1] - a[1])
		.map(entry => entry[0])
		.slice(0, 3)
		.reduce((acc, curr) => acc * curr, 1);
	return result;	
}

function partTwo(input: string[]): number {
	let result = 0;
	return result;	
}

let input: string[] = await getFileLines("input/input.txt");
console.log(partOne(input));
console.log(partTwo(input));

