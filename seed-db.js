require('dotenv').config();
const pg = require('pg');
const {Client} = pg;

async function seedDatabase() {
    try {
        const client = await new Client({pipeline: true});
        try {
            await client.connect();
            let videoIds = [];
            let imageIds = [];
            try {
                const copies = 5;
                let res;
                const numOfVideos = 5;
                let valuesArrayQuery = [];
                let makeValuesArrayString = (numColumns, numRows) => {
                    let rows = [];
                    let n = 1;
                    for (let i = 0; i < numRows; i++) {
                        let columns = [];
                        for (let j = 0; j < numColumns; j++) {
                            columns.push('$' + n);
                            n++;
                        }
                        rows.push('(' + columns.join(', ') + ')');
                    };
                    return rows.join(', ');
                };
                const insertVideos = {
                    text: 'INSERT INTO videos(name, description, cloudflare_id) VALUES' + makeValuesArrayString(3, numOfVideos) + ' RETURNING id',
                    values: [
                        'The Purpose of this Project', 'A brief explanation of what I am trying to achieve here: a demonstration of my JavaScript, HTML, CSS, React, Vue, npm, Express, and Postgres skills.', 'd56a07fa3f396738a729d839e9a48947',
                        'Why Videos Are Duplicated', 'If you clone the project yourself, you can replace my videos with whatever you like.', 'ce2c77cd0af82653b13207539c1994d5',
                        'A Brief Summary of My History', 'I have 9 years of professional web developer experience. I also have recreational experience with a variety of languages. I like learning new things and solving problems.', '52db4d19b05a30f3ce0fbe63bd89bbb3',
                        'Pointers in C', 'An explanation of what pointers are and how to use them in the C programming language.', '635b3e1f2beecb4e8f8862b6cfbbebcf',
                        'Let\'s Install Linux Mint', 'A step-by-step guide to installing Linux Mint (in 2025).', '0f7844426cb448fbb7e642a63cd1a085'
                    ]
                };
                for (let i = 0; i < copies; i++) {
                    res = await client.query(insertVideos);
                    videoIds.push(...res.rows.map(row => row.id));
                };
                const insertImages = {
                    text: 'INSERT INTO images(name, cloudflare_id) VALUES' + makeValuesArrayString(2, numOfVideos) + ' RETURNING id',
                    values: [
                        'Thumbnail for The Purpose of this Project', '0925c3f8-b21d-476f-d8d0-b0cc2d641600',
                        'Thumbnail for Why Videos Are Duplicated', '3c0aa0ce-590b-4d4b-b34e-d49096491900',
                        'Thumbnail for A Brief Summary of My History', '97f68b7f-11c7-422d-2f8e-4c566c25bc00',
                        'Thumbnail for Pointers in C', '8e45ffe5-8278-482b-a575-65a0eab8ca00',
                        'Thumbnail for Let\'s Install Linux Mint', 'c0fbf32e-ac90-4147-c41d-3110f33f3000'
                    ]
                };
                for (let i = 0; i < copies; i++) {
                    res = await client.query(insertImages);
                    imageIds.push(...res.rows.map(row => row.id));
                };
                const insertRelations = {
                    text: 'INSERT INTO images_of_videos(video_id, image_id) VALUES' + makeValuesArrayString(2, numOfVideos * copies) + ' RETURNING id',
                    values: videoIds.map((vId, i) => [vId, imageIds[i]]).flat()
                };
                await client.query(insertRelations);
                console.log("Seeded database.");
            } catch (err) {
                console.error("Error seeding database: " + err.message);
                const cleanVideos = videoIds.map(id => client.query('DELETE FROM videos WHERE id= ' + id));
                await Promise.all(cleanVideos);
                const cleanImages = imageIds.map(id => client.query('DELETE FROM images WHERE id= ' + id));
                await Promise.all(cleanImages);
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