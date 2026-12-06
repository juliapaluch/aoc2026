day=$1

if [ "$1" -lt "10" ]; then
	dir="day0$day"
else
	dir="day$day"
fi

docker run --rm -v "$(pwd):/app" -w /app/$dir oven/bun:1 bun run "src/index.js"
