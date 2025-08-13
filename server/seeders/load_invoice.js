import csvParser from "csv-parser";
import fs from "fs";
import path from "path";
import { pool } from "../conexion_db.js";

//normalized data and insertion into the database in the respective table

export async function loadInvoice() {
    const rut = path.resolve('./server/data/invoice.csv');
    const invoice = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rut)
        .pipe(csvParser({separator: ';' }))
        .on('data', (fila) => {
            invoice.push([
                fila.id_invoice,
                fila.period_invoice,
                fila.invoice_amount,
                fila.amount_paid
            ]);
        }).on('end', async () => {
            try {
                const sql = 'INSERT INTO invoices (id_invoice,period_invoice,invoice_amount,amount_paid) VALUES ?';
                const [results] = await pool.query(sql, [invoice]);
                console.log(`insert ${results.affectedRows} invoice`);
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