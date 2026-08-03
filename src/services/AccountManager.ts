export type Transaction = {
  fromAccount: string;
  toAccount: string;
  amount: number;
};

export type AccountInput = {
  accountNumber: string;
  amount: number;
};

import { Account } from "./Account.ts";

export class AccountManager {
  private _accounts: Map<string, Account>;

  constructor() {
    this._accounts = new Map();
  }

  setAccounts(initialAccounts: AccountInput[]) {
    let errorLog: AccountInput[] = [];
    initialAccounts.forEach((account) => {
      try {
        let newAcc = new Account(account.accountNumber, Number(account.amount));
        this._accounts.set(account.accountNumber, newAcc);
      } catch (err) {
        errorLog.push(account);
      }
    });
    return errorLog;
  }

  getAccounts() {
    return Array.from(this._accounts, ([accountNumber, account]) => ({
      accountNumber: account.getAccountNumber(),
      amount: account.getAmount(),
    }));
  }

  processTransactions(transactions: Transaction[]) {
    let errorLog: Transaction[] = [];
    for (const transaction of transactions) {
      try {
        this._processTransaction(transaction);
      } catch (err) {
        errorLog.push(transaction);
        continue;
      }
    }
    return errorLog;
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
  }

  private _updateAccount(
    transaction: Transaction,
    fromAccount: Account,
    toAccount: Account,
  ) {
    let fromAccountTempValue = fromAccount.getAmount();
    let toAccountTempValue = toAccount.getAmount();
    try {
      fromAccount.withdraw(transaction.amount);
      toAccount.addAmount(transaction.amount);
    } catch (err) {
      fromAccount.setAmount(fromAccountTempValue);
      toAccount.setAmount(toAccountTempValue);
      throw err;
    }
  }
}
