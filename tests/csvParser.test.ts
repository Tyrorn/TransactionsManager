import { readCsv } from "../src/services/csvParser.js";

describe("readCsv", () => {
  it("parses the account balances CSV using the given headers", async () => {
    const rows = await readCsv("tests/testData/mable_account_balances.csv", [
      "accountNumber",
      "amount",
    ]);

    expect(rows).toHaveLength(5);
    expect(rows[0]).toStrictEqual({
      accountNumber: "1111234522226789",
      amount: "5000.00",
    });
    expect(rows[4]).toStrictEqual({
      accountNumber: "3212343433335755",
      amount: "50000.00",
    });
  });

  it("parses the transactions CSV using the given headers", async () => {
    const rows = await readCsv("tests/testData/mable_transactions.csv", [
      "fromAccount",
      "toAccount",
      "amount",
    ]);

    expect(rows).toHaveLength(4);
    expect(rows[3]).toStrictEqual({
      fromAccount: "1111234522221234",
      toAccount: "1212343433335665",
      amount: "25.60",
    });
  });

  it("rejects instead of crashing when the file does not exist", async () => {
    expect(
      readCsv("tests/testData/does-not-exist.csv", ["a", "b"]),
    ).rejects.toThrow();
  });
});
