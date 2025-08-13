import csvParser from "csv-parser";
import fs from "fs";
import path from "path";
import { pool } from "../conexion_db.js";

//normalized data and insertion into the database in the respective table

export async function loadCustomer() {
    const rut = path.resolve('./server/data/customer.csv');
    const customer = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rut)
        .pipe(csvParser({separator: ';' }))
        .on('data', (fila) => {
            customer.push([
                fila.id_customer,
                fila.customer_name,
                fila.identification,
                fila.address,
                fila.phone_number,
                fila.email
            ]);
        }).on('end', async () => {
            try {
                const sql = 'INSERT INTO customers (id_customer,customer_name,identification,address,phone_number,email) VALUES ?';
                const [results] = await pool.query(sql, [customer]);
                console.log(`insert ${results.affectedRows} customers`);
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