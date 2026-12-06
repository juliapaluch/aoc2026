async function getFileLines(filename: string): Promise<string[]>  {
	const file = Bun.file(filename);
	const text = await file.text();
	return text.split(/\n/);
}

function partOne(input: string[]): number {
	return 0;	
}

function partTwo(input: string[]): number {
	return 0;
}

let input: string[] = await getFileLines("input/input.txt");
console.log(input);
console.log(partOne(input));
console.log(partTwo(input));
