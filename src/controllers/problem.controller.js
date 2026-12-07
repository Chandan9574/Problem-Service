const { StatusCodes } = require('http-status-codes');
const notImplemented = require('../errors/notImplemented.error');
const { ProblemService } = require('../services');
const { ProblemRepository } = require('../repositories');

// create a problem service object
const problemService = new ProblemService(new ProblemRepository());

function pingProblemController(req, res) {
    return res.json({ message: 'Problem Controller is up' });
}

async function addProblem(req, res, next) {
    try {
        console.log("Incoming req body", req.body);
        const newProblem = await problemService.createProblem(req.body);
        return res.status(StatusCodes.CREATED).json({
            success: true,
            message: 'Successfully created a new problem',
            error: {},
            data: newProblem
        });
    } catch (error) {
        next(error);
    }
}

function getProblem(req, res, next) {
    try {
        throw new notImplemented('get Problem');
    } catch (error) {
        next(error);
    }
}

async function getProblems(req, res, next) {
    try {
        const problems = await problemService.getAllProblems();
        return res.status(StatusCodes.OK).json({
            success: true,
            message: 'Successfully retrieved all problems',
            error: {},
            data: problems
        });
    } catch (error) {
        next(error);
    }
}

function updateProblem(req, res, next) {
    try {
        throw new notImplemented('Update Problem');
    } catch (error) {
        next(error);
    }
}

async function deleteProblem(req, res, next) {
    try {
        const deletedProblem = await problemService.deleteProblem(req.params.id);
        return res.status(StatusCodes.OK).json({
            success: true,
            message: 'Successfully deleted the problem',
            error: {},
            data: deletedProblem
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    addProblem,
    getProblem,
    getProblems,
    updateProblem,
    deleteProblem,
    pingProblemController
}