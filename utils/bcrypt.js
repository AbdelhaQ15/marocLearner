const bcrypt = require('bcrypt');


async function hashPassword(password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return hashedPassword
}

async function comparePassword(password, cryptedPassword) {
    const match = await bcrypt.compare(password, cryptedPassword);
    return match;
}


module.exports = {
    hashPassword,
    comparePassword
}