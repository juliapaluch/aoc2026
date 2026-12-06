async function getFileLines(filename: string): Promise<string[]>  {
	const file = Bun.file(filename);
	const text = await file.text();
	return text.split(/\n/);
}

function partOne(input: string[]): number {
	let result = 0;
	return result;	
}

function partTwo(input: string[]): number {
	let result = 0;
	return result;	
}

let input: string[] = await getFileLines("input/input.txt");
console.log(partOne(input));
console.log(partTwo(input));
