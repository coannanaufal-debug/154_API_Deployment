const db = require('../models');

async function connectDatabase() {
    await db.sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    await db.sequelize.sync({alter: true});
    console.log('Database synchronized successfully.');
}

module.exports = connectDatabase;