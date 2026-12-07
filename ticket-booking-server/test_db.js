const sql = require('msnodesqlv8');

const connectionString = "Driver={ODBC Driver 17 for SQL Server};Server=localhost\\SQLEXPRESS;Database=TicketBookingDB;Trusted_Connection=yes;";

console.log('Testing raw msnodesqlv8 connection...');

sql.open(connectionString, (err, conn) => {
    if (err) {
        console.error('Connection FAILED:', err);
        return;
    }
    console.log('Connection SUCCESS!');
    conn.query('SELECT 1 as val', (err, rows) => {
        if (err) console.error('Query Failed:', err);
        else console.log('Query Result:', rows);
        conn.close();
    });
});
