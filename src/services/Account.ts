export class Account {
  private _accountNumber: string;
  private _amount: number = 0;

  constructor(accountNumber: string, amount: number = 0) {
    if (!this._isValidAccount(accountNumber, amount))
      throw new Error("Account invalid");
    this._accountNumber = accountNumber;
    this.setAmount(amount);
  }

  getAccountNumber() {
    return this._accountNumber;
  }

  getAmount() {
    return this._amount / 100;
  }

  setAmount(amount: number) {
    let parsedAmount = Math.round(Number(amount) * 100);
    if (!this._isValidAmount(parsedAmount))
      throw new Error("Not a valid amount");
    this._amount = Math.round(Number(amount) * 100);
  }

  withdraw(amount: number) {
    let parsedAmount = Math.round(Number(amount) * 100);
    if (!this._isValidAmount(parsedAmount))
      throw new Error("Not a valid transaction amount");
    if (parsedAmount > this._amount) throw new Error("Insufficient Funds");

    this._amount -= parsedAmount;
  }

  addAmount(amount: number) {
    let parsedAmount = Math.round(Number(amount) * 100);

    if (!this._isValidAmount(parsedAmount))
      throw new Error("Invalid amount to add");
    this._amount += parsedAmount;
  }

  private _isValidAccount(accountNumber: string, amount: number) {
    //Ensure accountNumber is a 16 digits number
    const isValidAccountNumber = /^\d{16}$/.test(accountNumber);
    const isValidAccountValue = this._isValidAmount(amount);

    return isValidAccountNumber && isValidAccountValue;
  }

  private _isValidAmount(amount: any) {
    let regex = /^\d+(\.\d+)?$/;
    return regex.test(amount);
  }
}
