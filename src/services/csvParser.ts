import csv from "csv-parser";
import fs from "fs";

export function readCsv(
  filePath: string,
  headers?: string[] | boolean,
): Promise<any[]> {
  let results: any = [];
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(filePath)) reject("File Path not found");

    fs.createReadStream(filePath)
      .on("error", (error) => {
        reject(error);
      })
      .pipe(csv({ headers: headers || false }))
      .on("data", (data) => {
        results.push(data);
      })
      .on("end", () => {
        resolve(results);
      });
  });
}
