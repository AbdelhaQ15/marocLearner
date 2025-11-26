


const notFound = async (req, res, next) => {
    res.status(404).json({
        success: true,
        message: '404 Page does not exist'
    })
}



module.exports = {
    notFound
}

