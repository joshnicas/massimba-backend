import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is required to run the seed.');
}

const pool = new Pool({ connectionString });
const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
});

async function main() {
  const username = process.env.DEFAULT_ADMIN_USERNAME;
  const email = process.env.DEFAULT_ADMIN_EMAIL;
  const password = process.env.DEFAULT_ADMIN_PASSWORD;

  if (!username || !email || !password) {
    console.warn('Skipping seed: DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_EMAIL, or DEFAULT_ADMIN_PASSWORD is missing.');
    return;
  }

  const existingAdmin = await prisma.admin.findFirst();
  if (existingAdmin) {
    console.log('Admin already exists. Seed skipped.');
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.admin.create({
    data: {
      username,
      email,
      password: hashedPassword,
    },
  });

  console.log('Default admin created.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });