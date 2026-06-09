# Playwright Automation Testing Project

## Overview

This project demonstrates automated testing of the Sauce Demo e-commerce application using Playwright and TypeScript.

The test suite covers:

* Navigation testing
* Form interactions
* Product sorting
* Add to Cart functionality
* Checkout process
* Validation scenarios
* Negative test cases
* Logout functionality
* Data-driven testing using JSON

---

## Technology Stack

* Playwright
* TypeScript
* Node.js
* JSON Test Data

---

## Project Structure

```text
project-root/
│
├── Data/
│   └── users.json
│
├── tests/
│   └── example.spec.ts
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Test Scenarios Covered

### 1. Complete E-Commerce Flow

* Login
* Sort products
* Add products to cart
* Checkout
* Verify successful order

### 2. Add Product to Cart

* Login
* Add product
* Verify cart count

### 3. Checkout Validation

* Attempt checkout without entering required information
* Verify validation message

### 4. Invalid Login

* Login using incorrect credentials
* Verify error message

### 5. Empty Login Validation

* Attempt login without entering credentials
* Verify validation message

### 6. Logout Functionality

* Login
* Logout
* Verify redirection to login page

### 7. Complete Purchase

* Login
* Add product
* Complete checkout
* Verify successful purchase

---

## Setup Instructions

### Prerequisites

Install:

* Node.js (v18 or higher)
* npm

Verify installation:

```bash
node -v
npm -v
```

---

### Install Dependencies

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

For Linux:

```bash
sudo env "PATH=$PATH" npx playwright install-deps
```

---

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

Run a specific test:

```bash
npx playwright test -g "Complete E-Commerce Flow"
```

---

## Generate Test Report

Generate HTML report:

```bash
npx playwright test --reporter=html
```

Open report:

```bash
npx playwright show-report
```

---

## Test Data

Test data is stored in:

```text
Data/users.json
```

Example:

```json
{
  "username": "standard_user",
  "password": "secret_sauce"
}
```

This allows data-driven testing and easier maintenance.

---

## Application Under Test

Website:

https://www.saucedemo.com/

Test Credentials:

```text
Username: standard_user
Password: secret_sauce
```

---

## Author

Developed using Playwright and TypeScript for automated web application testing.
