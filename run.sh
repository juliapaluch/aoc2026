day=$1

if [ "$1" -lt "10" ]; then
	dir="day0$day"
else
	dir="day$day"
fi

docker run --rm -v "$(pwd):/app" -w /app oven/bun:1 bun run "$dir/src/index.js"
