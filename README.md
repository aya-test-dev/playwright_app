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

Global test configuration is defined in `playwright.config.ts`, which loads environment variables from a `.env` file, and the global setup script in `utils/global-config.ts` uses those variables to authenticate to the Todo App API and save a `storageState.json` file for authenticated browser contexts in tests.

Before running tests, create a `.env` file in the project root with the following variables:

```bash
EMAIL=your_email@example.com
PASSWORD=your_password
```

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
│   └── global-config.ts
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
