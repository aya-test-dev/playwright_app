# playwright_app

## Table of Contents
- [Description](#description)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

## Description
<!-- Brief description of the project. -->

## Prerequisites
- Node.js >= 14.x

## Installation
```bash
npm install
```

## Configuration
Configuration options can be modified in `playwright.config.ts` and `utils/global-config.ts`.

## Running Tests
Use the Playwright Test Runner to execute tests:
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
Contributions are welcome! Please open issues and submit pull requests.

## License
This project is licensed under the ISC License.