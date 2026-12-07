const express = require('express');
const bodyParser = require('body-parser');

const { PORT } = require('./config/server.config');
const apiRouter = require('./routes');
const BaseError = require('./errors/base.error');
const NotFoundError = require('./errors/notImplemented.error');
const errorHandler = require('./utils/errorHandler');
const connectToDB = require('./config/db.config');

const Problem = require('./models/problem.model');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.text());

// If an request comes and route continues with /api, we map it to apiRouter
app.use('/api', apiRouter);

app.get('/ping', (req, res) => {
    return res.json({ message: 'Problem Service is alive' })
});

app.use(errorHandler);

async function startServer(){
    try{
        await connectToDB();
        console.log("Successfully connected to DB");

        app.listen(PORT, () => {
            console.log(`server started at PORT: ${PORT}`);
        });
    }catch(error){
        console.error('Unable to start server:', error);
        process.exitCode = 1;
    }
}

startServer();