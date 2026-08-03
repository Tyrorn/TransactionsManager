import { expect, test } from "vitest";
import { execa } from "execa";
import path from "path";

test("cli", async () => {
  const accountPath = path.resolve(
    __dirname,
    "testData/mable_account_balances.csv",
  );
  const transactionsPath = path.resolve(
    __dirname,
    "testData/mable_transactions.csv",
  );
  const cliPath = path.resolve(__dirname, "../src/processor.ts");
  const { stdout, exitCode } = await execa("tsx", [
    cliPath,
    accountPath,
    transactionsPath,
  ]);
  expect(exitCode).toBe(0);
  expect(stdout).toContain(`Account update completed: [
  { accountNumber: '1111234522226789', amount: 4820.5 },
  { accountNumber: '1111234522221234', amount: 9974.4 },
  { accountNumber: '2222123433331212', amount: 1550 },
  { accountNumber: '1212343433335665', amount: 1725.6 },
  { accountNumber: '3212343433335755', amount: 48679.5 }
]`);
  expect(stdout).toContain("Transactions failed: []");
  expect(stdout).toContain("Account errors: []");
});

test("cli - failure", async () => {
  const cliPath = path.resolve(__dirname, "../src/processor.ts");
  const { exitCode } = await execa("tsx", [cliPath, "fail.csv", "fail2.csv"], {
    reject: false,
  });
  expect(exitCode).toBe(1);
});
