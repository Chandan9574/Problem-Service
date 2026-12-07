const winston = require('winston');
require('winston-mongodb');
const { LOG_DB_URL } = require('./server.config');

const allowedTransports = [];

// custom formatting for Console
// The below transport configuration enables logging on the console
allowedTransports.push(new winston.transports.Console({
    format: winston.format.combine(
        winston.format.colorize(),
        // first argument to the combine method is defining how we want the timestamp to come up
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        // second method to the combine method, which defines what is exactly going to be printed in log
        winston.format.printf((log) => `${log.timestamp} [${log.level}]: ${log.message}`)
    )
}));

// The below transport configuration enables logging in mongodb database
if (LOG_DB_URL) {
    allowedTransports.push(new winston.transports.MongoDB({
        level: 'error',
        db: LOG_DB_URL,
        collection: 'logs'
    }));
}

// The below transport configuration enables logging in the File
allowedTransports.push(new winston.transports.File({
    filename: 'app.log'
}))

// this method creates a new logger
const logger = winston.createLogger({
    // default formatting
    format: winston.format.combine(
        // first argument to the combine method is defining how we want the timestamp to come up
        winston.format.errors({stack: true}),
        winston.format.timestamp({
            format: 'YYYY/MM/DD HH:mm:ss'
        }),
        // second argument to the combine method, which defines what is exactly going to be printed in log
        winston.format.printf((log) => `${log.timestamp} [${log.level.toUpperCase()}]: ${log.message}`)
    ),

    transports: allowedTransports
});

module.exports = logger;