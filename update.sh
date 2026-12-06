day=$1

if [ "$1" -lt "10" ]; then
	dir="day0$day"
else
	dir="day$day"
fi

curl --cookie "session=$AOC_SESSION" "https://adventofcode.com/2026/day/${day}" | html2markdown | awk '/# ---/,/Answer:/' > $dir/DIRECTIONS.md

