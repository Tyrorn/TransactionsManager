import csv from "csv-parser";
import fs from "fs";

export function readCsv(
  filePath: string,
  headers?: string[] | boolean,
): Promise<any[]> {
  let results: any = [];
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv({ headers: headers || false }))
      .on("data", (data) => {
        results.push(data);
      })
      .on("end", () => {
        resolve(results);
      })
      .on("error", (error) => {
        console.log("error", error);
        reject(error);
      });
  });
}
