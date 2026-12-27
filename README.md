# Object-oriented account simulator

Compare deposits, withdrawals and fee thresholds on three fictional accounts.

[![CI](https://github.com/Sohail-AI-Architect/cli-oop_bank_app/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/cli-oop_bank_app/actions/workflows/ci.yml) ![TypeScript](https://img.shields.io/badge/TypeScript-155e75?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-374151?style=flat-square) ![License](https://img.shields.io/badge/license-MIT-166534)

[Check runs](https://github.com/Sohail-AI-Architect/cli-oop_bank_app/actions) · [Report an issue](https://github.com/Sohail-AI-Architect/cli-oop_bank_app/issues)

## How it works

Inquirer collects text input. The account class validates decimal strings, converts amounts into safe integer cents and rejects invalid transactions before updating the balance.

## Run locally

Use Node.js 24 and npm.

~~~sh
git clone https://github.com/Sohail-AI-Architect/cli-oop_bank_app.git
cd cli-oop_bank_app
npm ci
npm run build
node index.js
~~~

Choose 1001, 1002 or 1003. Deposits over $100 incur a $1 fee. All balances reset on exit. No credentials are needed.

## Verify changes

~~~sh
npm run lint
npm run build
npm test
~~~

## Attribution

The original package credits Syeda Shanzay as the author.
