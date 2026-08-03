import {
  AccountInput,
  AccountManager,
  Transaction,
} from "./services/AccountManager.js";
import { readCsv } from "./services/CsvParser.js";

async function run(initialStatePath: string, transactionsPath: string) {
  try {
    const initialAccountData =
      await getAndTransformAccountData(initialStatePath);
    const transactionsData =
      await getAndTransformTransactionsData(transactionsPath);

    const accountManager = new AccountManager();
    accountManager.setAccounts(initialAccountData);
    const errorLog = accountManager.processTransactions(transactionsData);

    return {
      successLog: accountManager.getAccounts(),
      errorLog,
    };
  } catch (err) {
    console.error(err);
    return { successLog: [], errorLog: [] };
  }
}

async function getAndTransformAccountData(initialStatePath: string) {
  const initialAccountData: AccountInput[] = await readCsv(initialStatePath, [
    "accountNumber",
    "amount",
  ]);

  initialAccountData.forEach(
    (account) => (account.amount = Number(account.amount)),
  );

  return initialAccountData;
}

async function getAndTransformTransactionsData(transactionsPath: string) {
  const transactionsData: Transaction[] = await readCsv(transactionsPath, [
    "fromAccount",
    "toAccount",
    "amount",
  ]);

  transactionsData.forEach(
    (account) => (account.amount = Number(account.amount)),
  );

  return transactionsData;
}

const args = process.argv.slice(2);
const initialStateFile = args[0];
const transactionsFile = args[1];
if (initialStateFile && transactionsFile) {
  run(initialStateFile, transactionsFile)
    .then((result) => {
      console.log("Account update completed:", result.successLog);
      console.log("Transactions failed:", result.errorLog);
      process.exit(0);
    })
    .catch((err) => {
      console.error("Error processing accounts:", err.message);
      process.exit(1);
    });
}
