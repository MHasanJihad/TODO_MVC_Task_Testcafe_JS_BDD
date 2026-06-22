# TodoMVC TestCafe BDD Automation Framework

## Overview

This project is a **UI automation framework** built for the TodoMVC React application using **TestCafe**, **Gherkin-TestCafe**, and **JavaScript**.

Application under test:

**https://todomvc.com/examples/react/dist/#/**

---

## Tech Stack

- **JavaScript**
- **TestCafe**
- **Gherkin-TestCafe**
- **Cucumber/Gherkin**
- **Page Object Model**
- **Winston Logger**
- **Yarn**

---

## Project Structure

The project is organized into a few main folders:

- **features/**: Contains the positive and negative Gherkin feature files, step definitions, and hooks.
- **pages/**: Contains page classes such as `BasePage` and `TodoPage`.
- **framework/**: Contains reusable UI components like `Input`, `Button`, `Checkbox`, and `Label`.
- **utils/**: Contains helper utilities for assertions, data handling, logging, screenshots, strings, and TestCafe actions.
- **constants/**: Contains environment values, test data, and test context helpers.
- **config/**: Contains timeout and framework configuration constants.
- **artifacts/**: Stores generated logs and screenshots after test execution.

Main config files:

- `.testcaferc.cjs`
- `package.json`
- `yarn.lock`

## Design Patterns Used

### Page Object Model (POM)

The framework follows the Page Object Model design pattern.

Responsibilities are separated into:

- Pages : Business actions and page-specific locators
- Components : Reusable UI elements
- Step Definitions : Test flow implementation
- Feature Files : Business-readable scenarios

Benefits:

- Better maintainability
- Reusable page actions
- Reduced code duplication
- Easier test updates when UI changes

### Component-Based Architecture

Reusable components were implemented:

- BaseComponent
- Input
- Button
- Checkbox
- Label

This approach avoids direct usage of TestCafe selectors throughout the test implementation and provides a single place for common actions.
---
## Test Approach

The goal of this framework is to validate the major user workflows of the TodoMVC React application.

The implemented scenarios cover:

### Positive User Flows
- Creating a todo item
- Completing a todo item
- Filtering active and completed items
- Editing an existing todo item
- Deleting a todo item

### Negative User Flows
- Submitting an empty todo
- Submitting a todo containing only spaces
- Clearing the text of an existing todo
- Verifying unavailable actions are hidden when not applicable

The focus was placed on validating critical user behavior rather than exhaustive UI checks.

## Test Organization

The framework is organized into multiple layers:

Feature Files
- Step Definitions
- Page Objects
- Reusable Components
- TestCafe

# Installation

## Clone the repository:

git clone <https://github.com/MHasanJihad/TODO_MVC_Task_Testcafe_JS_BDD.git>

cd TODO_MVC_Task_Testcafe_JS_BDD

Install dependencies:

yarn install

# Run Tests

## Run all tests:

yarn test

## Run positive scenarios:

yarn test:positive

## Run negative scenarios:

yarn test:negative

## Run a specific tag:

gherkin-testcafe chrome features/**/*.js features/**/*.feature --tags @tagName

This separation ensures that business scenarios remain readable while technical implementation is isolated within page and component classes.

# Test Artifacts

After execution, artifacts are generated automatically.

## Logs
artifacts/logs/

## Screenshots
artifacts/screenshots/
