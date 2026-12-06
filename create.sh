day=$1

if [ "$1" -lt "10" ]; then
	dir="day0$day"
else
	dir="day$day"
fi

# get AOC session cookie
echo "Enter your Advent of Code session cookie: "
IFS= read -r AOC_SESSION

# if dir already exists then exit
if [ -d "$dir" ]; then
	echo "$dir already exists, exiting"
	exit 1
fi

cp -r template/ $dir/
curl --cookie "session=$AOC_SESSION" "https://adventofcode.com/2026/day/${day}" | html2markdown | awk '/# ---/,/Answer:/' > $dir/DIRECTIONS.md
curl --cookie "session=$AOC_SESSION" "https://adventofcode.com/2026/day/${day}/input" > $dir/input/input.txt
