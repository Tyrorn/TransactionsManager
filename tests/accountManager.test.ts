import { AccountManager } from "../src/services/AccountManager.js";

describe("Account Manager", () => {
  let accountManager: AccountManager;
  beforeEach(() => {
    accountManager = new AccountManager();
  });
  describe("set/get Accounts", () => {
    it("Successfully set accounts", async () => {
      const accountErrorLog = accountManager.setAccounts([
        { accountNumber: "1111234522226789", amount: 5000.0 },
      ]);

      const accounts = accountManager.getAccounts();
      expect(accounts).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 5000.0 },
      ]);

      expect(accountErrorLog).toStrictEqual([]);
    });

    it("Dont save invalid account Number", async () => {
      const accountErrorLog = accountManager.setAccounts([
        { accountNumber: "111123452222678", amount: 5000.0 },
      ]);

      const accounts = accountManager.getAccounts();
      expect(accounts).toStrictEqual([]);
      expect(accountErrorLog).toStrictEqual([
        { accountNumber: "111123452222678", amount: 5000.0 },
      ]);
    });

    it("Dont save invalid account amount", async () => {
      const accountErrorLog = accountManager.setAccounts([
        { accountNumber: "1111234522226789", amount: "test" },
      ]);

      const accounts = accountManager.getAccounts();
      expect(accounts).toStrictEqual([]);
      expect(accountErrorLog).toStrictEqual([
        { accountNumber: "1111234522226789", amount: "test" },
      ]);
    });
  });

  describe("processTransactions", () => {
    beforeEach(() => {
      accountManager.setAccounts([
        { accountNumber: "1111234522226789", amount: 5000.0 },
        { accountNumber: "1111234522221234", amount: 10000.0 },
        { accountNumber: "2222123433331212", amount: 550.0 },
        { accountNumber: "1212343433335665", amount: 1200.0 },
        { accountNumber: "3212343433335755", amount: 50000.0 },
      ]);
    });

    it("Updates account values", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226789",
          toAccount: "1212343433335665",
          amount: 500.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "2222123433331212",
          amount: 1000.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "1111234522226789",
          amount: 320.5,
        },
        {
          fromAccount: "1111234522221234",
          toAccount: "1212343433335665",
          amount: 25.6,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 4820.5 },
        { accountNumber: "1111234522221234", amount: 9974.4 },
        { accountNumber: "2222123433331212", amount: 1550 },
        { accountNumber: "1212343433335665", amount: 1725.6 },
        { accountNumber: "3212343433335755", amount: 48679.5 },
      ]);

      expect(errorLog).toStrictEqual([]);
    });

    it("Updates account values, excluding negative values", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226789",
          toAccount: "1212343433335665",
          amount: 500.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "2222123433331212",
          amount: -1000.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "1111234522226789",
          amount: 320.5,
        },
        {
          fromAccount: "1111234522221234",
          toAccount: "1212343433335665",
          amount: 25.6,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 4820.5 },
        { accountNumber: "1111234522221234", amount: 9974.4 },
        { accountNumber: "2222123433331212", amount: 550 },
        { accountNumber: "1212343433335665", amount: 1725.6 },
        { accountNumber: "3212343433335755", amount: 49679.5 },
      ]);
      expect(errorLog).toStrictEqual([
        {
          amount: -1000,
          fromAccount: "3212343433335755",
          toAccount: "2222123433331212",
        },
      ]);
    });

    it("Updates account values, excluding values greater than whats available", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226789",
          toAccount: "1212343433335665",
          amount: 500.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "2222123433331212",
          amount: 1000.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "1111234522226789",
          amount: 320000.5,
        },
        {
          fromAccount: "1111234522221234",
          toAccount: "1212343433335665",
          amount: 25.6,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 4500 },
        { accountNumber: "1111234522221234", amount: 9974.4 },
        { accountNumber: "2222123433331212", amount: 1550 },
        { accountNumber: "1212343433335665", amount: 1725.6 },
        { accountNumber: "3212343433335755", amount: 49000 },
      ]);

      expect(errorLog).toStrictEqual([
        {
          amount: 320000.5,
          fromAccount: "3212343433335755",
          toAccount: "1111234522226789",
        },
      ]);
    });

    it("Giving all account money away", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226789",
          toAccount: "1212343433335665",
          amount: 5000.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "2222123433331212",
          amount: 1000.0,
        },
        {
          fromAccount: "3212343433335755",
          toAccount: "1111234522226789",
          amount: 320.5,
        },
        {
          fromAccount: "1111234522221234",
          toAccount: "1212343433335665",
          amount: 25.6,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 320.5 },
        { accountNumber: "1111234522221234", amount: 9974.4 },
        { accountNumber: "2222123433331212", amount: 1550 },
        { accountNumber: "1212343433335665", amount: 6225.6 },
        { accountNumber: "3212343433335755", amount: 48679.5 },
      ]);
      expect(errorLog).toStrictEqual([]);
    });

    it("sending money to non-existent account", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226789",
          toAccount: "1212343433111111",
          amount: 5000.0,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 5000 },
        { accountNumber: "1111234522221234", amount: 10000 },
        { accountNumber: "2222123433331212", amount: 550 },
        { accountNumber: "1212343433335665", amount: 1200 },
        { accountNumber: "3212343433335755", amount: 50000 },
      ]);

      expect(errorLog).toStrictEqual([
        {
          amount: 5000,
          fromAccount: "1111234522226789",
          toAccount: "1212343433111111",
        },
      ]);
    });

    it("sending money from non-existent account", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226111",
          toAccount: "1111234522221234",
          amount: 5000.0,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 5000 },
        { accountNumber: "1111234522221234", amount: 10000 },
        { accountNumber: "2222123433331212", amount: 550 },
        { accountNumber: "1212343433335665", amount: 1200 },
        { accountNumber: "3212343433335755", amount: 50000 },
      ]);
      expect(errorLog).toStrictEqual([
        {
          amount: 5000,
          fromAccount: "1111234522226111",
          toAccount: "1111234522221234",
        },
      ]);
    });

    it("sending invalid transaction value", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226111",
          toAccount: "1111234522221234",
          amount: "hello",
        },
        {
          fromAccount: "1111234522226789",
          toAccount: "1111234522221234",
          amount: 100,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 4900 },
        { accountNumber: "1111234522221234", amount: 10100 },
        { accountNumber: "2222123433331212", amount: 550 },
        { accountNumber: "1212343433335665", amount: 1200 },
        { accountNumber: "3212343433335755", amount: 50000 },
      ]);
      expect(errorLog).toStrictEqual([
        {
          amount: "hello",
          fromAccount: "1111234522226111",
          toAccount: "1111234522221234",
        },
      ]);
    });

    it("Floating point arithmetic", () => {
      const errorLog = accountManager.processTransactions([
        {
          fromAccount: "1111234522226789",
          toAccount: "1111234522221234",
          amount: 0.2,
        },
        {
          fromAccount: "1111234522226789",
          toAccount: "1111234522221234",
          amount: 0.1,
        },
      ]);

      const results = accountManager.getAccounts();
      expect(results).toStrictEqual([
        { accountNumber: "1111234522226789", amount: 4999.7 },
        { accountNumber: "1111234522221234", amount: 10000.3 },
        { accountNumber: "2222123433331212", amount: 550 },
        { accountNumber: "1212343433335665", amount: 1200 },
        { accountNumber: "3212343433335755", amount: 50000 },
      ]);
      expect(errorLog).toStrictEqual([]);
    });
  });
});
