const mongoose = require('mongoose');
const {ATLAS_DB_URL} = require('./server.config');

async function connectToDB(){
    if(!ATLAS_DB_URL){
        throw new Error('ATLAS_DB_URL is not configured');
    }

    await mongoose.connect(ATLAS_DB_URL);
}

module.exports = connectToDB;