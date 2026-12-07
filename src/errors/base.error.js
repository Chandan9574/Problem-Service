const logger = require('../config/logger.config');

class BaseError extends Error{
    constructor(name, statusCode, description, details){
        super(description);
        this.name = name;
        this.statusCode = statusCode;
        this.details = details;
        Error.captureStackTrace(this);

        logger.error(this.stack);
    }
}

module.exports = BaseError;