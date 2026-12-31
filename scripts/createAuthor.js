require("dotenv").config();

const bcrypt = require("bcryptjs");
const prisma = require("../db");

async function main() {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: process.env.AUTHOR_EMAIL,
    },
  });

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(process.env.AUTHOR_PASSWORD, 12);

  const author = await prisma.user.create({
    data: {
      username: process.env.AUTHOR_USERNAME,
      email: process.env.AUTHOR_EMAIL,
      password: hashedPassword,
    },
  });

  console.log("Author account created:", author.username);
}

main()
  .catch((error) => {
    console.error("Failed to create author:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
