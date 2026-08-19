from services.gemini_service import generate_response


def documentation_agent(task: str):

    prompt = f"""
You are an expert AI Documentation Agent.

Create professional project documentation for the following task.

Task:
{task}

Provide:

1. Project title
2. Introduction
3. Problem statement
4. Objectives
5. Proposed solution
6. Technologies used
7. System architecture
8. Implementation details
9. Testing approach
10. Expected results
11. Future enhancements
12. Conclusion

Keep the documentation clear, professional, and suitable for a software project.
"""

    return generate_response(prompt)