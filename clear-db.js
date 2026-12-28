require('dotenv').config();
const pg = require('pg');
const {Client} = pg;

async function seedDatabase() {
    try {
        const client = await new Client();
        try {
            await client.connect();
            try {
                const clearRelations = {
                    text: 'TRUNCATE images_of_videos'
                };
                await client.query(clearRelations);
                const clearImages = {
                    text: 'TRUNCATE images CASCADE'
                };
                await client.query(clearImages);
                const clearVideos = {
                    text: 'TRUNCATE videos CASCADE'
                };
                await client.query(clearVideos);
                console.log("Cleared database.");
            } catch (err) {
                console.error("Error clearing database: " + err.message);
            } finally {
                await client.end();
            };
        } catch (err) {
            console.error("Error connecting to database: " + err.message);
        } finally {
            await client.end();
        };
    } catch (err) {
        console.error("Error creating postgres client: " + err.message);
    };
};
 
seedDatabase();