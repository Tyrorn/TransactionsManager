export type Transaction = {
  fromAccount: string;
  toAccount: string;
  amount: number;
};

export type Account = {
  accountNumber: string;
  amount: number;
};

export type AccountInput = {
  accountNumber: string;
  amount: number | string;
};

export class AccountManager {
  private _accounts: Map<Account["accountNumber"], Account>;

  constructor() {
    this._accounts = new Map();
  }

  setAccounts(initialAccounts: AccountInput[]) {
    initialAccounts.forEach((account) => {
      if (this._isValidAccount(account)) {
        this._accounts.set(account.accountNumber, {
          accountNumber: account.accountNumber,
          //Store numbers in cents to help avoid floating point arithmetic issues
          amount: Math.round(Number(account.amount) * 100),
        });
      }
    });
  }

  private _isValidAccount(account: AccountInput) {
    const isValidAccountNumber = account.accountNumber.length === 16;
    const isValidAccountValue = this._isValidNumber(account.amount);

    return isValidAccountNumber && isValidAccountValue;
  }

  private _isValidNumber(amount: any) {
    return (
      typeof Number(amount) === "number" &&
      !isNaN(Number(amount)) &&
      isFinite(Number(amount))
    );
  }

  getAccounts() {
    return Array.from(this._accounts, ([accountNumber, account]) => ({
      accountNumber: accountNumber,
      amount: account.amount / 100,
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

    if (!this._isValidNumber(transaction.amount))
      throw new Error("Not a valid transaction amount");

    const transactionAmount = transaction.amount * 100;
    const fromAccountAmount = fromAccount.amount;

    if (transactionAmount <= 0)
      throw new Error("Negative transactions not supported");
    if (transactionAmount > fromAccountAmount)
      throw new Error("Insufficient funds");
  }

  private _updateAccount(
    transaction: Transaction,
    fromAccount: Account,
    toAccount: Account,
  ) {
    //Round numbers to integers to avoid floating point arithmetic issues
    const transactionAmount: number = Math.round(
      Number(transaction?.amount) * 100,
    );

    fromAccount.amount = fromAccount.amount - transactionAmount;
    toAccount!.amount = toAccount?.amount + transactionAmount;
  }
}
