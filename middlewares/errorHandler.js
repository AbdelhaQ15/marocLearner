

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'internal server error';

    if(err.name === 'TokenExpiredError')
        return res.status(401).json({
            success: false,
            message: 'Token are expired'
        });
    if(err.name === 'LIMIT_FILE_SIZE')
        return res.status(413).json({
            message: 'File max size exceeded!'
        })

    res.status(statusCode).json({
        success: false,
        message: message
    });
}

module.exports = errorHandler