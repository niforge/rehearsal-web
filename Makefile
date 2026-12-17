walk-up:
	npm ci
	npm run dev -- --host 127.0.0.1 --port 5173 --strictPort > /tmp/app.log 2>&1 &
	for i in $$(seq 60); do curl -sf http://127.0.0.1:5173/ > /dev/null && exit 0; sleep 1; done; exit 1

check:
	npm test

.PHONY: walk-up check
