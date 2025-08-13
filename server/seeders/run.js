import { pool } from "../conexion_db.js";
import { loadCustomer } from "../seeders/load_customers.js";
import { loadInvoice } from "./load_invoice.js";
import { loadTransaction } from "./load_transaction.js";


//data rendering
(async () => {
    try {
        console.log('loading seeders...');
        await loadCustomer();
        await loadInvoice();
        await loadTransaction();


        console.log('seeders loaded successfully');

        return
    } catch (error) {
        console.error('Imposible load seeder: ', error.message);
    } finally {
        await pool.end();
        console.log('Connection closed');
    }
})();