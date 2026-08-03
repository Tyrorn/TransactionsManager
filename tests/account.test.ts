import { Account } from "../src/services/Account.js";

describe("Account", () => {
  let account: Account;

  describe("constructor", () => {
    it("test invalid AccountNumber", () => {
      expect(() => (account = new Account("111123452222678", 10))).toThrow();
    });
    it("test invalid amount", () => {
      expect(() => (account = new Account("1111234522226789", -1))).toThrow();
    });
  });

  describe("set/getAmount", () => {
    it("Should correctly add amount", () => {
      account = new Account("1111234522226789", 10);
      account.addAmount(50);
      expect(account.getAmount()).toBe(60);
    });
    it("Should prevent adding amount", () => {
      account = new Account("1111234522226789", 10);
      expect(() => account.addAmount(-50)).toThrow();
    });
  });

  describe("Withdraw", () => {
    it("should correctly withdraw", () => {
      account = new Account("1111234522226789", 10);
      account.withdraw(5);
      expect(account.getAmount()).toBe(5);
    });

    it("Should prevent withdrawing amount", () => {
      account = new Account("1111234522226789", 10);
      expect(() => account.withdraw(50)).toThrow();
    });
  });
});
