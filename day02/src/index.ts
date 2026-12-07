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

 function getTotalDistance(program: string): number {
	let result = 0;
	let curPos = 0;
	let nextPos = 0;
	for (const inst of program) {
		nextPos = Waypoints.get(inst);
		if (nextPos <= curPos) { result += 6; }
		result += nextPos - curPos;
		curPos = nextPos;
	}
	return result;	
 }

function partOne(input: string[]): number {
	let program: string = input[0];
	return getTotalDistance(program);
}

function partTwo(input: string[]): number {
	let program: string = input[0];
	let alphabet = "rvbgyo";
	let optimized = [...program].sort((a, b) => alphabet.indexOf(a) - alphabet.indexOf(b)).join("");
	console.log(optimized);
	return getTotalDistance(optimized);	
}

let input: string[] = await getFileLines("input/input.txt");
console.log(partOne(input));
console.log(partTwo(input));
