export type Transaction = {
  fromAccount: string;
  toAccount: string;
  amount: number;
};

export type AccountInput = {
  accountNumber: string;
  amount: number;
};

import { Account } from "./Account.js";

export class AccountManager {
  private _accounts: Map<string, Account>;

  constructor() {
    this._accounts = new Map();
  }

  setAccounts(initialAccounts: AccountInput[]) {
    initialAccounts.forEach((account) => {
      try {
        let newAcc = new Account(account.accountNumber, Number(account.amount));
        this._accounts.set(account.accountNumber, newAcc);
      } catch (err) {}
    });
  }

  getAccounts() {
    return Array.from(this._accounts, ([accountNumber, account]) => ({
      accountNumber: account.getAccountNumber(),
      amount: account.getAmount(),
    }));
  }

  processTransactions(transactions: Transaction[]) {
    for (const transaction of transactions) {
      try {
        this._processTransaction(transaction);
      } catch (err) {
        /*
          TODO do we want to report that a transaction was invalid, or simply stop the entire process?
         if we want to reverse entire process (keeping all transactions as an atomic transaction we just need a 
         temp accounts (or stack) to reverse each prior transaction
         */
        continue;
      }
    }
  }

  private _processTransaction(transaction: Transaction) {
    const fromAccount = this._accounts.get(transaction.fromAccount);
    const toAccount = this._accounts.get(transaction.toAccount);
    this._isValidTransaction(transaction, fromAccount, toAccount);
    this._updateAccount(transaction, fromAccount!, toAccount!);
  }

  private _isValidTransaction(
    transaction: Transaction,
    fromAccount: Account | undefined,
    toAccount: Account | undefined,
  ) {
    if (!fromAccount) throw new Error("From account doesn't exist");
    if (!toAccount) throw new Error("Destination account doesn't exist");

    if (transaction?.amount <= 0)
      throw new Error("Negative transactions not supported");
  }

  private _updateAccount(
    transaction: Transaction,
    fromAccount: Account,
    toAccount: Account,
  ) {
    let fromAccountTempValue = fromAccount.getAmount();
    let toAccountTempValue = toAccount.getAmount();
    try {
      if (transaction.amount < 100) {
        console.log("transactionadd", transaction.amount);
      }
      fromAccount.withdraw(transaction.amount);
      toAccount.addAmount(transaction.amount);
    } catch (err) {
      fromAccount.setAmount(fromAccountTempValue);
      toAccount.setAmount(toAccountTempValue);
    }
  }
}
