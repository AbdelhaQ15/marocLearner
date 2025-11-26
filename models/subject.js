const connection = require('../db/connection');


const subjectList = async () => {
const [data] = await connection.query(`
    SELECT
        name
    FROM subjects
    `);

    return data;
}

const insertSubject = async (name, description) => {
    const [data] = await connection.query(`
        INSERT INTO subjects
        (name, description)
        VALUES (?, ?)
        `, [name, description]);

    return data;
}

const putSubject = async (subjectId, name, description) => {
    const [data] = await connection.query(`
        UPDATE subjects
        SET
            name=?,
            description=?
        WHERE subject_id=?
        `, [name, description, subjectId]);

    return data;
}

const delSubject = async (subjectId) => {
    const [data] = await connection.query(`
        DELETE FROM subjects
        WHERE subject_id=?
        `, [subjectId]);

    return data;
}

module.exports = {
    subjectList,
    insertSubject,
    putSubject,
    delSubject
}