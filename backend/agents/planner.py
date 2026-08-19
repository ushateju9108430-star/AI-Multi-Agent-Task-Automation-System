from services.gemini_service import generate_response


def planner_agent(task: str):
    prompt = f"""
You are an expert AI Project Planner.

Break the following task into detailed implementation steps.

Task:
{task}

Return only the implementation plan in numbered points.
"""

    return generate_response(prompt)