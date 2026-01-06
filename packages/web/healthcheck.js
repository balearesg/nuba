// healthcheck.js for Next.js
const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/',
    timeout: 2000
};

const request = http.request(options, (res) => {
    // Accept any 2xx or 3xx status code as healthy
    const isHealthy = res.statusCode >= 200 && res.statusCode < 400;
    process.exit(isHealthy ? 0 : 1);
});

request.on('error', (err) => {
    console.error(`Healthcheck failed: ${err.message}`);
    process.exit(1);
});

request.setTimeout(2000, () => {
    request.destroy();
    console.error('Healthcheck timeout');
    process.exit(1);
});

request.end();

