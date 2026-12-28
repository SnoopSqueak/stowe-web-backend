/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createTable('images_of_videos', {
        id: 'id',
        video_id: {
            type: 'int'
        },
        image_id: {
            type: 'int'
        }
    });
    pgm.addConstraint("images_of_videos", "images_of_videos_image_id_constraint", {
        foreignKeys: {
            columns: "image_id",
            references: {
                name: "images"
            }
        }
    });
    pgm.addConstraint("images_of_videos", "images_of_videos_video_id_constraint", {
        foreignKeys: {
            columns: "video_id",
            references: {
                name: "videos"
            }
        }
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('images_of_videos');
};
