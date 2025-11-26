const jwt = require('jsonwebtoken');



function createToken(userId, secretKey, expireTime) {
    const token = jwt.sign(
        { id: userId },
        secretKey,
        { expiresIn: expireTime }
    );
    return token;
}

function checkToken(token, secretKey) {
    try {
        const check = jwt.verify(token, secretKey);
        return check; 
    }catch{
    }
          
}


module.exports = {
    createToken,
    checkToken
}