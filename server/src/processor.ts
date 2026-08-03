import {
  Account,
  AccountManager,
  Transaction,
} from "./services/AccountManager.js";
import { readCsv } from "./services/csvParser.js";

async function run(initialStatePath: string, transactionsPath: string) {
  try {
    const initialAccountData: Account[] = await readCsv(initialStatePath, [
      "accountNumber",
      "amount",
    ]);
    const transactionsData: Transaction[] = (await readCsv(transactionsPath, [
      "fromAccount",
      "toAccount",
      "amount",
    ])) as [];

    const accountManager = new AccountManager();
    accountManager.setAccounts(initialAccountData);
    accountManager.processTransactions(transactionsData);
    return accountManager.getAccounts(); //write to output
  } catch (err) {
    console.error(err);
  }
}

const args = process.argv.slice(2);
const initialStateFile = args[0];
const transactionsFile = args[1];
if (initialStateFile && transactionsFile) {
  run(initialStateFile, transactionsFile)
    .then((result) => {
      console.log("Account update completed:", result);
      process.exit(0);
    })
    .catch((err) => {
      console.error("Error processing accounts:", err.message);
      process.exit(1);
    });
}
