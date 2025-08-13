CREATE DATABASE pd_rogelis_garcia_sierra;

USE pd_rogelis_garcia_sierra;

CREATE TABLE customers(
id_customer INT PRIMARY KEY AUTO_INCREMENT,
customer_name VARCHAR(250),
identification VARCHAR(100) UNIQUE ,
address VARCHAR(150),
phone_number VARCHAR(150),
email VARCHAR(250) UNIQUE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);


CREATE TABLE invoices(
id_invoice VARCHAR(100) PRIMARY KEY,
period_invoice CHAR(7) NOT NULL,
invoice_amount DECIMAL(10,2) NOT NULL,
amount_paid DECIMAL(10,2)NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP);

CREATE TABLE transactions(
id_transaction VARCHAR(100) PRIMARY KEY,
datetime_transaction DATETIME NOT NULL,
transaction_amount DECIMAL(10,2),
transaction_status VARCHAR(100),
transaction_type VARCHAR(100),
transaction_platform VARCHAR(200),
id_customer INT,
id_invoice VARCHAR(100),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

FOREIGN KEY (id_customer) REFERENCES customers(id_customer)  ON DELETE SET NULL ON UPDATE CASCADE,
FOREIGN KEY (id_invoice) REFERENCES invoices(id_invoice)  ON DELETE SET NULL ON UPDATE CASCADE
);

SELECT * FROM customers;
SELECT * FROM invoices;
SELECT * FROM transactions;
