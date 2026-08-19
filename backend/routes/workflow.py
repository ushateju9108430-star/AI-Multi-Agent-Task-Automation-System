from fastapi import APIRouter
from pydantic import BaseModel

from agents.planner import planner_agent
from agents.researcher import researcher_agent
from agents.coder import coder_agent
from agents.documentation import documentation_agent

router = APIRouter()


class TaskRequest(BaseModel):
    task: str


@router.post("/execute")
async def execute(request: TaskRequest):

    planner = planner_agent(request.task)

    research = researcher_agent(request.task)

    coding = coder_agent(request.task)

    documentation = documentation_agent(request.task)

    return {
        "planner": planner,
        "research": research,
        "coding": coding,
        "documentation": documentation
    }