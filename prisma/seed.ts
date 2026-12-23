import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";
import { normalizeCategoryName } from "../src/lib/category-schema";

const prisma = new PrismaClient();

const categories = ["Budines", "Postres", "Tortas"];

const products = [
  { name: "Lemon Poppy Loaf", priceCents: 680000, categoryName: "Budines" },
  { name: "Dark Chocolate Tart", priceCents: 920000, categoryName: "Postres" },
  { name: "Vanilla Bean Scone", priceCents: 380000, categoryName: null },
  {
    name: "Raspberry Almond Cake",
    priceCents: 1250000,
    categoryName: "Tortas",
  },
  { name: "Cinnamon Morning Bun", priceCents: 420000, categoryName: "Budines" },
  {
    name: "Salted Caramel Brownie",
    priceCents: 510000,
    categoryName: "Postres",
  },
  { name: "Olive Oil Orange Cake", priceCents: 840000, categoryName: "Tortas" },
  // Unavailable, so every computer has one to see the "No disponible" mark.
  {
    name: "Pumpkin Spice Loaf",
    priceCents: 610000,
    categoryName: "Budines",
    isActive: false,
  },
];

// Invented test account for local databases only. Its password is public
// (README), so it must never exist on Neon: it is skipped unless the database
// is on this computer. Juan creates Abril's real account with
// `npm run admin:password`.
const TEST_ACCOUNT = {
  username: "abril-prueba",
  password: "paniabi-prueba",
};

function isLocalDatabase(url: string | undefined) {
  try {
    return ["localhost", "127.0.0.1", "[::1]"].includes(
      new URL(url ?? "").hostname,
    );
  } catch {
    return false;
  }
}

async function main() {
  const exampleList = "TEST - Rellenos";
  const savedExampleList = await prisma.optionList.upsert({
    where: { normalizedName: normalizeCategoryName(exampleList) },
    update: {},
    create: {
      name: exampleList,
      normalizedName: normalizeCategoryName(exampleList),
    },
  });
  const exampleOption = "TEST - Dulce de leche";
  await prisma.option.upsert({
    where: {
      listId_normalizedName: {
        listId: savedExampleList.id,
        normalizedName: normalizeCategoryName(exampleOption),
      },
    },
    update: {},
    create: {
      listId: savedExampleList.id,
      name: exampleOption,
      normalizedName: normalizeCategoryName(exampleOption),
    },
  });
  const categoryIds = new Map<string, string>();

  for (const categoryName of categories) {
    const normalizedName = normalizeCategoryName(categoryName);
    const savedCategory = await prisma.category.upsert({
      where: { normalizedName },
      update: { name: categoryName },
      create: { name: categoryName, normalizedName },
    });
    categoryIds.set(categoryName, savedCategory.id);
  }

  // An invented inactive category makes both states available for local trials.
  const inactiveCategory = "TEST - Seasonal treats";
  await prisma.category.upsert({
    where: { normalizedName: normalizeCategoryName(inactiveCategory) },
    update: {},
    create: {
      name: inactiveCategory,
      normalizedName: normalizeCategoryName(inactiveCategory),
      isActive: false,
    },
  });

  for (const product of products) {
    const { categoryName, isActive = true, ...productData } = product;
    const categoryId = categoryName ? categoryIds.get(categoryName) : null;

    await prisma.product.upsert({
      where: { name: productData.name },
      update: {
        priceCents: productData.priceCents,
        isActive,
        categoryId,
      },
      create: {
        ...productData,
        isActive,
        categoryId,
        normalizedName: normalizeCategoryName(productData.name),
      },
    });
  }

  if (isLocalDatabase(process.env.DATABASE_URL)) {
    const exampleProductName = "TEST - Presentation cake";
    const exampleProduct = await prisma.product.upsert({
      where: { normalizedName: normalizeCategoryName(exampleProductName) },
      update: {},
      create: {
        name: exampleProductName,
        normalizedName: normalizeCategoryName(exampleProductName),
        priceCents: 100000,
      },
    });
    const examplePresentationName = "TEST - Small";
    const normalizedPresentationName = normalizeCategoryName(
      examplePresentationName,
    );
    await prisma.productPresentation.upsert({
      where: {
        productId_normalizedName: {
          productId: exampleProduct.id,
          normalizedName: normalizedPresentationName,
        },
      },
      update: {},
      create: {
        productId: exampleProduct.id,
        name: examplePresentationName,
        normalizedName: normalizedPresentationName,
        servings: 6.5,
        units: 1,
      },
    });
    // Resets the test password on every run, so it always matches the README.
    const passwordHash = await hashPassword(TEST_ACCOUNT.password);
    await prisma.user.upsert({
      where: { username: TEST_ACCOUNT.username },
      update: { passwordHash },
      create: { username: TEST_ACCOUNT.username, passwordHash },
    });
  } else {
    console.log("Skipping the test account: the database is not local.");
  }
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
