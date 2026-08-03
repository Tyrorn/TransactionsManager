import {
  AccountInput,
  AccountManager,
  Transaction,
} from "./services/AccountManager.ts";
import { readCsv } from "./services/csvParser.ts";

export async function run(initialStatePath: string, transactionsPath: string) {
  return new Promise(async (resolve, reject) => {
    try {
      const initialAccountData =
        await getAndTransformAccountData(initialStatePath);
      const transactionsData =
        await getAndTransformTransactionsData(transactionsPath);

      const accountManager = new AccountManager();
      const accountErrorLog = accountManager.setAccounts(initialAccountData);
      const errorLog = accountManager.processTransactions(transactionsData);

      resolve({
        successLog: accountManager.getAccounts(),
        errorLog,
        accountErrorLog,
      });
    } catch (err) {
      reject(err);
    }
  });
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
      console.log("Account errors:", result.accountErrorLog);
      process.exit(0);
    })
    .catch((err) => {
      console.error("Error processing accounts:", err.message);
      process.exit(1);
    });
}
