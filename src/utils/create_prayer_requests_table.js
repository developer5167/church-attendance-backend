const pool = require('../db/index.js');

async function createTable() {
    try {
        const query = `
        CREATE TABLE IF NOT EXISTS prayer_requests (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            member_id uuid REFERENCES members(id) ON DELETE CASCADE,
            subject VARCHAR(255) NOT NULL,
            description TEXT NOT NULL,
            status VARCHAR(255) DEFAULT 'Pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        `;
        await pool.query(query);
        console.log('prayer_requests table created or already exists.');
    } catch (error) {
        console.error('Error creating table:', error);
    } finally {
        pool.end();
    }
}

createTable();
