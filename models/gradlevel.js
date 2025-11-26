const connection = require('../db/connection');


const gradeList = async () => {
    const [data] = await connection.query(`
        SELECT
            name, stage, description
        FROM grade_levels
        `);

    return data;
}

const insertGrade = async (name, stage, description) => {
    const [data] = await connection.query(`
        INSERT INTO grade_levels
        (name, stage, description)
        VALUES (?, ?, ?)
        `, [name, stage, description]);

    return data;
}

const updateGrade = async (gradeId, name, stage, description) => {
    const [data] = await connection.query(`
        UPDATE grade_levels
        SET
            name=?,
            stage=?,
            description=?
        WHERE grade_level_id=?
        `, [name, stage, description, gradeId]);

    return data;
}

const removeGrade = async (gradeId) => {
    const [data] = await connection.query(`
        DELETE FROM grade_levels
        WHERE grade_level_id=?
        `, [gradeId]);

    return data;
}

module.exports = {
    gradeList,
    insertGrade,
    updateGrade,
    removeGrade
}