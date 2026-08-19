from services.gemini_service import generate_response


def coder_agent(task: str):

    prompt = f"""
You are an expert AI Coding Agent.

Create a practical implementation approach for the following task.

Task:
{task}

Provide:

1. Recommended project structure
2. Technologies and libraries
3. Main components to create
4. Important implementation logic
5. Example code structure
6. Testing approach
7. Common errors to avoid

Keep the response practical and developer-friendly.
"""

    return generate_response(prompt)