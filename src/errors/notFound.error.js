const BaseError = require('./base.error');
const {StatusCodes} = require('http-status-codes');

class NotFoundError extends BaseError {
    constructor(resourceName, id) {
        super(
            'Not Found',
            StatusCodes.NOT_FOUND,
            `${resourceName} with id ${id} was not found`,
            {}
        );
    }
}

module.exports = NotFoundError;
