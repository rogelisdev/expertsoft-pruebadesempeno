# ExpertSoft Fintech Financial Data Management System

## Description ##
ExpertSoft faces challenges managing financial information from Fintech platforms like Nequi and Daviplata. Data is disorganized and scattered across multiple Excel (.xlsx) files.

 
# Technologies Used
    MySQL
    Node.js
    Express.js
    csv-parser
    JavaScript (Vanilla)
    HTML, CSS
    Postman (for API testing)


# System Normalization Explanation

The system's database design follows normalization principles:

1NF (First Normal Form): Eliminates repeating groups by ensuring each field contains atomic values.

2NF (Second Normal Form): Removes partial dependencies by ensuring non-key attributes depend on the whole primary key.

3NF (Third Normal Form): Removes transitive dependencies, ensuring non-key attributes depend only on the primary key.

This normalization reduces redundancy and improves data integrity.

# How to Run the Project

Install dependencies:

>bash
cd server
npm install

Run the SQL script located in /docs/mysql_scripts.sql to create the database schema.

>bash
mysql -u your_user -p < docs/mysql_scripts.sql


>bash
node src/seender/run_seeders.js

# Start the server:

>bash
node src/index.js

The API will be available at http://localhost:3000.

# Access the frontend dashboard:
Open app/index.html in your browser to interact with the system.
Bulk Load CSV Instructions
Prepare CSV files matching the schema of each table (clients, platforms, invoices, transactions).

Ensure CSV columns match database columns.

Place CSV files in server/data/.

Run the bulk loader (run_seeders.js), which parses CSV and inserts data efficiently into MySQL.

# Advanced Queries Explanation
The system includes advanced SQL queries to support business needs such as:

Total amount paid by each client: Aggregates payments from transactions to monitor income.

Pending invoices with client and transaction details: Identifies invoices not fully paid to support collections.

Transactions filtered by platform: Lists all transactions by platform (e.g., Nequi, Daviplata), including client and invoice info.

These queries are implemented in the backend and exposed via API endpoints.

# Relational Model Diagram
Please refer to the file ./docs/modeloER.png for the entity-relationship model diagram.

# Script SQL

Please refer to the file ./docs/script.sql for the script SQL

# Developer Information
Name: Rogelis Garcia
Clan: Sierra# expertsoft-pruebadesempeno
