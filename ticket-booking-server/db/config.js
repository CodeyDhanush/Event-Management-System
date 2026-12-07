const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const dotenv = require('dotenv');

dotenv.config();

const server = process.env.DB_SERVER || 'localhost';
const port = process.env.DB_PORT || '57676';
const database = process.env.DB_DATABASE || 'TicketBookingDB';
const dbClient = (process.env.DB_CLIENT || 'auto').toLowerCase();
const sqlitePath = process.env.SQLITE_PATH || path.join(__dirname, 'ticket_booking.sqlite');

let pool = null;
let sqliteDb = null;
let activeDbType = null;
let mssqlLib = null;

const initSqlite = () => {
    sqliteDb = new DatabaseSync(sqlitePath);
    sqliteDb.exec(`
        CREATE TABLE IF NOT EXISTS Bookings (
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            UserName TEXT NOT NULL,
            Email TEXT NOT NULL,
            Phone TEXT NOT NULL,
            College TEXT NOT NULL,
            Dept TEXT NOT NULL,
            Year TEXT NOT NULL,
            EventName TEXT NOT NULL,
            NumTickets INTEGER NOT NULL,
            TotalAmount INTEGER NOT NULL,
            BookingDate TEXT NOT NULL DEFAULT (datetime('now'))
        );
    `);
    activeDbType = 'sqlite';
    console.log(`✅ SQLite Database Connected (${sqlitePath})`);
    return sqliteDb;
};

const connectMssql = async () => {
    const sql = require('mssql/msnodesqlv8');
    mssqlLib = sql;

    const connectionString = `Driver={ODBC Driver 17 for SQL Server};Server=${server},${port};Database=${database};Trusted_Connection=yes;`;
    const config = {
        connectionString,
        connectionTimeout: 3000,
        requestTimeout: 5000,
    };

    pool = await sql.connect(config);
    activeDbType = 'mssql';
    console.log('✅ SQL Server Connected Successfully!');
    return pool;
};

const connectDB = async () => {
    if (dbClient === 'sqlite') {
        return initSqlite();
    }

    try {
        return await connectMssql();
    } catch (err) {
        if (dbClient === 'mssql') {
            console.error('❌ SQL Server Connection Failed:', err.message);
            process.exit(1);
        }
        console.warn(`⚠️ SQL Server unavailable (${err.message}). Falling back to local SQLite database.`);
        return initSqlite();
    }
};

const getDbType = () => {
    if (!activeDbType) {
        throw new Error('Database not connected. Call connectDB() first.');
    }
    return activeDbType;
};

const getPool = () => {
    if (!pool) {
        throw new Error('SQL Server pool not initialized.');
    }
    return pool;
};

const getSqlite = () => {
    if (!sqliteDb) {
        throw new Error('SQLite database not initialized.');
    }
    return sqliteDb;
};

module.exports = {
    connectDB,
    getDbType,
    getPool,
    getSqlite,
    get sql() {
        return mssqlLib;
    }
};
