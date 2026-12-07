const sanitizeMarkdownContent = require('../utils/markdownSanitizer');
class ProblemService{

    // i am using constructor so that my service can interact with any type of repository
    // thats why we do not need tight coupling
    constructor(ProblemRepository){
        this.ProblemRepository = ProblemRepository;
    }

    async createProblem(problemData){
        try{
            // 1. Sanitize the markdown for description
            problemData.description = sanitizeMarkdownContent(problemData.description);

            console.log("Problem Data: ", problemData);

            const problem = await this.ProblemRepository.createProblem(problemData);

            console.log("Problem Created: ", problem);

            return problem;
        }catch(error){
            console.log(error);
            throw error;
        }
    }

    async getAllProblems(){
        const problems = await this.problemRepository.getProblem(problems);
        return problems;
    }

    async getProblem(problemId){
        const problem = await this.problemRepository.deleteProblem(problem);
        return problem;
    }

    async deleteProblem(problemId){
        const problem = await this.ProblemRepository.deleteProblem(problemId);
        return problem;
    }
}

module.exports = ProblemService;