#!/usr/bin/env node
import inquirer from "inquirer";
import { BankAccount } from "./account.js";
const accounts = [new BankAccount(1001, 50000), new BankAccount(1002, 100000), new BankAccount(1003, 200000)];
console.log("Account simulation · use 1001, 1002 or 1003");
for (;;) {
    const { id } = await inquirer.prompt([{ name: "id", type: "number", message: "Demo account number" }]);
    const account = accounts.find(item => item.accountNumber === id);
    if (!account) {
        console.log("Unknown demo account");
        continue;
    }
    const { action } = await inquirer.prompt([{
            name: "action", type: "list", message: "Action", choices: ["Deposit", "Withdraw", "Balance", "Exit"]
        }]);
    if (action === "Exit")
        break;
    if (action !== "Balance") {
        const { amount } = await inquirer.prompt([{ name: "amount", type: "input", message: "Amount" }]);
        try {
            if (action === "Withdraw")
                account.withdraw(amount);
            else
                account.deposit(amount);
        }
        catch (error) {
            console.log(error instanceof Error ? error.message : "Invalid amount");
        }
    }
    console.log("Balance", account.display());
}
