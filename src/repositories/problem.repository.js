const {Problem} = require('../models');
const NotFoundError = require('../errors/notFound.error');
const logger = require('../config/logger.config');

class ProblemRepository{
    async getAllProblems(){
        return Problem.find({}, '_id title description difficulty');
    }

    async createProblem(problemData){
        try{
            const problem = await Problem.create({
                title: problemData.title,
                description: problemData.description,
                difficulty: problemData.difficulty,
                testCases: problemData.testCases || [],
                editorial: problemData.editorial
            });

            return problem;
        }catch(error){
            console.error('Unable to create problem:', error);
            throw error;
        }
    }
    
    async deleteProblem(id){
        try{
            const deleteProblem = await Problem.findByIdAndDelete(id);
            if(!deleteProblem){
                logger.error(`Problem.Repository: Problem with id: ${id} not found in the db`);  
                throw new NotFoundError("Problem", id);
            }
            return deleteProblem;
        }catch(error){
            console.log(error);
            throw error;
        }
    }
}

module.exports = ProblemRepository;