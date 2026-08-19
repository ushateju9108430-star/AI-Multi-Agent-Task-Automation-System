from services.gemini_service import generate_response


def researcher_agent(task: str):

    prompt = f"""
You are an expert AI Research Agent.

Research the following task and provide useful technical information.

Task:
{task}

Provide:

1. Technologies required
2. Libraries or frameworks required
3. Important implementation concepts
4. Recommended approach
5. Possible challenges
6. Useful best practices

Keep the response clear and practical.
"""

    return generate_response(prompt)