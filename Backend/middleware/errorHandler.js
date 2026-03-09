// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
    console.error(`❌ Error: ${err.message}`);
    console.error(err.stack);

    // Error in database
    if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
            success: false,
            message: 'Duplicate entry',
            error: err.message
        });
    }

    // Error in database's Connection
    if (err.code === 'ECONNREFUSED') {
        return res.status(503).json({
            success: false,
            message: 'Database connection failed',
            error: err.message
        });
    }

    // General Error
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
};

module.exports = errorHandler;