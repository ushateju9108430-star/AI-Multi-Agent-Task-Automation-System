# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# 🤖 TaskForge AI – Multi-Agent Task Automation System

TaskForge AI is an AI-powered multi-agent task automation system that accepts a user's task and coordinates multiple specialized AI agents to analyze, plan, research, implement, and document the solution.

## 🚀 Overview

Instead of relying on a single AI model, TaskForge AI uses multiple specialized agents working together.

The system currently includes:

- 🧠 Planner Agent
- 🔎 Research Agent
- 💻 Coding Agent
- 📚 Documentation Agent

The user provides a task through the React frontend, and the FastAPI backend sends it through the multi-agent workflow.

---

## ✨ Features

### 🤖 Multi-Agent Architecture

Each agent performs a specialized role:

| Agent | Responsibility |
|---|---|
| 🧠 Planner Agent | Breaks complex tasks into implementation steps |
| 🔎 Research Agent | Researches technologies, tools, and possible solutions |
| 💻 Coding Agent | Creates practical implementation approaches |
| 📚 Documentation Agent | Generates documentation and explanations |

### 📝 Task Execution

Users can enter tasks such as:

```text
Build an IoT based smart farming system