// test-db.js
const { Client } = require('pg');

const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'beesocial_event_mgmt',
  password: '1234',
  port: 5432,
});

client.connect()
  .then(() => {
    console.log('✅ Connected to PostgreSQL successfully');
    return client.end();
  })
  .catch(err => {
    console.error('❌ Connection error:', err.message);
  });
