async function testConnection() {
  const { default: dotenv } = await import('dotenv');
  const { default: pg } = await import('pg');
  dotenv.config({ path: '.env.local' });

  const { Client } = pg;
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true'
      ? { rejectUnauthorized: false }
      : false
  });

  try {
    await client.connect();
    console.log('Database connected successfully!');

    const result = await client.query('SELECT NOW()');
    console.log('Database time:', result.rows[0]);

  } catch (error) {
  console.log("Error Code:", error.code);
  console.log("Error Message:", error.message);
  console.log("Full Error:", error);
} finally {
  await client.end().catch(() => {});
}
}

testConnection();
