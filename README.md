# Account Manager CLI & Transaction Processor

A TypeScript application that reads initial account balances and transaction data from CSV files, validates inputs, processes valid transfers, and outputs final balances.

---

## 🛠 Features

- **Safe Floating-Point Arithmetic:** Converts dollar/decimal values to integer cents internally to prevent JavaScript floating-point precision issues.
- **CSV Stream Ingestion:** Efficiently parses CSV files using Node streams and `csv-parser`.
- **Strict Validation Rules:**
  - Account numbers must be exactly **16 characters**.
  - Rejects non-numeric initial account balances.
  - Rejects transactions with negative or zero amounts.
  - Rejects transactions if source account has **insufficient funds**.
  - Rejects transactions involving non-existent account IDs.
- **Fault-Tolerant Transaction Processing:** Skips invalid individual transactions without halting the rest of the batch processing.

---

## 🏗 System Design & Key Decisions

1. **Cent Conversion Pattern:** JavaScript's `Number` type suffers from floating-point rounding bugs (e.g., $0.1 + 0.2 = 0.30000000000000004$). All inputs are converted into integer cents ($\text{amount} \times 100$) before performing calculations, and converted back to standard units upon output.
2. **Map Data Structure:** `AccountManager` stores accounts inside a `Map<string, Account>` for $O(1)$ constant-time lookup performance during transaction processing.

---

## 📁 Project Structure

```text
├── src/
│   ├── services/
|   |   |── Account.ts          # Core logic around accounts and arithmetic calculations
│   │   ├── AccountManager.ts   # Core business logic
│   │   └── csvParser.ts        # Stream reader & CSV parsing utility
│   └── index.ts                # Application CLI entrypoint
└── tests/
    └── AccountManager.test.ts  # Test suite for transaction logic
    |── Account.test.ts         # Test suite for Account logic ( add,withdraw )
```

## Setup

npm install

## Run against the example data from the brief

npm run demo

## Run against your own files

npm start -- <path-to-balances.csv> <path-to-transactions.csv>

## Run tests

npm test

# or, in watch mode:

npm run test:watch
