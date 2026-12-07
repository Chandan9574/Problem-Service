# AlgoGrind Problem Setting Service



==============================

## How routing is wroking in my project
 - /api/v1/problems/ping
   
   -because the route startts with /api
   
    /api      -> /v1      -> /problems         -> /ping
   
    apiRouter -> v1Router -> problemController -> service layer

## List problems

Send a `GET` request to `/api/v1/problems` to list saved problems. The response includes each problem's ID, title, description, and difficulty; test cases and editorials are not included.
