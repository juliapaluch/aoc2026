async function getFileLines(filename: string): Promise<string[]>  {
	const file = Bun.file(filename);
	const text = await file.text();
	return text.split(/\n/);
}

 const Waypoints: Map<string, number> = new Map([
	 ['r', 0],
	 ['o', 1],
	 ['y', 2],
	 ['g', 3],
	 ['b', 4],
	 ['v', 5]
 ])

function partOne(input: string[]): number {
	let result = 0;
	let curPos = 0;
	let nextPos = 0;
	let program: string = input[0];
	for (const inst of program) {
		nextPos = Waypoints.get(inst);
		if (nextPos <= curPos) { result += 6; }
		result += nextPos - curPos;
		curPos = nextPos;
	}
	return result;	
}

function partTwo(input: string[]): number {
	let result = 0;
	return result;	
}

let input: string[] = await getFileLines("input/input2.txt");
console.log(partOne(input));
console.log(partTwo(input));
