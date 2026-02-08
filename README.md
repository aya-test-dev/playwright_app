# playwright_app

## Table of Contents
- [Description](#description)
- [Purpose](#purpose)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration & Global Setup](#configuration--global-setup)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

## Description

`playwright_app` is a Node.js project leveraging the Playwright Test framework to automate end-to-end testing of a sample Todo web application (https://todo.qacart.com).

## Purpose

This repository provides example test suites, configurations, and utility code demonstrating best practices for UI and API test automation using Playwright. It can serve as a boilerplate for teams adopting Playwright for reliable, maintainable test automation.

## Prerequisites

- Node.js >= 14.x

## Installation

```bash
npm install
```

## Configuration & Global Setup

Global test configuration is defined in `playwright.config.ts` and the global setup script in `utils/global-cofig.ts`. The setup script authenticates to the Todo App API and saves a `storageState.json` file to enable authenticated browser contexts in tests. Modify the credentials or endpoints in `utils/global-cofig.ts` as needed.

## Running Tests

Use the Playwright Test Runner to execute the test suites:

```bash
npx playwright test
```

## Project Structure

```
.
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
├── utils/
│   └── global-cofig.ts
├── tests-examples/
│   └── demo-todo-app.spec.ts
└── tests/
    ├── basics.spec.ts
    ├── todos.spec.ts
    └── api.spec.ts
```

## Scripts

```json
{
  "scripts": {
    "test": "npx playwright test"
  }
}
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request to propose enhancements or fixes.

## License

This project is licensed under the ISC License.
