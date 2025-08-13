import csvParser from "csv-parser";
import fs from "fs";
import path from "path";
import { pool } from "../conexion_db.js";

//normalized data and insertion into the database in the respective table

export async function loadTransaction() {
    const rut = path.resolve('./server/data/transaction1.csv');
    const transaction = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rut)
        .pipe(csvParser({separator: ',' }))
        .on('data', (fila) => {
            transaction.push([
                fila.id_transaction,
                fila.datetime_transaction,
                fila.transaction_amount,
                fila.transaction_status,
                fila.transaction_type,
                fila.transaction_platform,
                fila.id_customer,
                fila.id_invoice

            ]);
        }).on('end', async () => {
            try {
                const sql = 'INSERT INTO transactions (id_transaction,datetime_transaction,transaction_amount,transaction_status,transaction_type,transaction_platform,id_customer,id_invoice) VALUES ?';
                const [results] = await pool.query(sql, [transaction]);
                console.log(`insert ${results.affectedRows} transaction`);
                resolve();
            } catch (error) {
                console.error('error: ', error.message);
                reject(error);
            }
        }).on('error', (error) => {
            console.error('error: ', error.message);
            reject(error);
        });
    });
}