const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // Seed users (upsert)
  await Promise.all([
    prisma.user.upsert({
      where: { email: "user1@example.com" },
      update: {},
      create: {
        email: "user1@example.com",
        password: "password1",
        name: "User One",
      },
    }),
    prisma.user.upsert({
      where: { email: "user2@example.com" },
      update: {},
      create: {
        email: "user2@example.com",
        password: "password2",
        name: "User Two",
      },
    }),
  ]);

  // Seed categories (upsert)
  const categoriesData = [
    { name: "T-shirts" },
    { name: "jeans" },
    { name: "shoes" },
  ];
  const categories = {};
  for (const cat of categoriesData) {
    const category = await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    });
    categories[cat.name] = category;
  }

  // Удалить все продукты перед созданием новых
  await prisma.product.deleteMany();

  // Seed products (create)
  const productsData = [
    // T-shirts
    {
      name: "T-shirt 1",
      description: "First T-shirt",
      price: 19.99,
      imageUrl: "/images/p11-1.jpg",
      categoryId: categories["T-shirts"].id,
    },
    {
      name: "T-shirt 2",
      description: "Second T-shirt",
      price: 24.99,
      imageUrl: "/images/p11-2.jpg",
      categoryId: categories["T-shirts"].id,
    },
    // Jeans
    {
      name: "Jeans 1",
      description: "First Jeans",
      price: 49.99,
      imageUrl: "/images/p12-1.jpg",
      categoryId: categories["jeans"].id,
    },
    {
      name: "Jeans 2",
      description: "Second Jeans",
      price: 54.99,
      imageUrl: "/images/p12-2.jpg",
      categoryId: categories["jeans"].id,
    },
    // Shoes
    {
      name: "Shoes 1",
      description: "First Shoes",
      price: 79.99,
      imageUrl: "/images/p21-1.jpg",
      categoryId: categories["shoes"].id,
    },
    {
      name: "Shoes 2",
      description: "Second Shoes",
      price: 89.99,
      imageUrl: "/images/p21-2.jpg",
      categoryId: categories["shoes"].id,
    },
  ];
  await prisma.product.createMany({ data: productsData });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
