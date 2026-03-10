require('dotenv').config();

const app = require('./app');
const { testConnection } = require('./config/database');

const PORT = process.env.PORT || 3000;

(async () => {
    // Verify database is reachable before accepting traffic
    await testConnection();

    app.listen(PORT, () => {
        console.log(`🚀 RideShare API running on  http://localhost:${PORT}`);
        console.log(`📄 Swagger docs at           http://localhost:${PORT}/api-docs`);
    });
})();
