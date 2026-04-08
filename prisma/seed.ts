import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";

const dbPath = path.resolve(__dirname, "..", "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);

async function main() {
  console.log("Seeding database...");

  // Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "mujer" },
      update: {},
      create: { name: "Mujer", slug: "mujer" },
    }),
    prisma.category.upsert({
      where: { slug: "hombre" },
      update: {},
      create: { name: "Hombre", slug: "hombre" },
    }),
    prisma.category.upsert({
      where: { slug: "accesorios" },
      update: {},
      create: { name: "Accesorios", slug: "accesorios" },
    }),
    prisma.category.upsert({
      where: { slug: "novedades" },
      update: {},
      create: { name: "Novedades", slug: "novedades" },
    }),
  ]);

  const [mujer, hombre, accesorios, novedades] = categories;

  // Admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@lumiere.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@lumiere.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Test user
  const userPassword = await bcrypt.hash("user123", 12);
  await prisma.user.upsert({
    where: { email: "user@lumiere.com" },
    update: {},
    create: {
      name: "María González",
      email: "user@lumiere.com",
      password: userPassword,
      role: "USER",
    },
  });

  const allProducts = [
    // Mujer
    {
      name: "Vestido Midi Lino Natural",
      slug: "vestido-midi-lino-natural",
      description: "Vestido midi confeccionado en lino natural de primera calidad. Silueta relajada con caída perfecta, ideal para días cálidos. Escote en V sutil y mangas cortas.",
      price: 48500,
      images: JSON.stringify(["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"]),
      stock: 12, featured: true, categoryId: mujer.id,
    },
    {
      name: "Blazer Oversize Crema",
      slug: "blazer-oversize-crema",
      description: "Blazer de corte oversize en tela crema de composición mixta (algodón-lino). Ideal para looks formales y casuales. Bolsillos funcionales y forro interior.",
      price: 72000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80"]),
      stock: 8, featured: true, categoryId: mujer.id,
    },
    {
      name: "Pantalón Wide Leg Negro",
      slug: "pantalon-wide-leg-negro",
      description: "Pantalón de pierna ancha en gabardina elástica negra. Tiro alto, cintura con elástico y cierre invisible.",
      price: 39000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"]),
      stock: 15, featured: false, categoryId: mujer.id,
    },
    {
      name: "Camisa Manga Larga Blanca",
      slug: "camisa-manga-larga-blanca",
      description: "Camisa clásica de algodón 100% en blanco óptico. Corte recto, cuello italiano y botonera frontal.",
      price: 32000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80"]),
      stock: 20, featured: false, categoryId: mujer.id,
    },
    {
      name: "Falda Midi Satinada",
      slug: "falda-midi-satinada",
      description: "Falda midi en tela satinada color champagne. Con abertura lateral sutil y pretina elástica.",
      price: 41000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&q=80"]),
      stock: 6, featured: true, categoryId: novedades.id,
    },
    // Hombre
    {
      name: "Camisa Lino Mostaza",
      slug: "camisa-lino-mostaza",
      description: "Camisa de lino artesanal en color mostaza. Confección italiana con costuras reforzadas, cuello button-down y mangas enrollables.",
      price: 38000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80"]),
      stock: 10, featured: true, categoryId: hombre.id,
    },
    {
      name: "Chino Slim Fit Arena",
      slug: "chino-slim-fit-arena",
      description: "Pantalón chino de corte slim en color arena. Composición 98% algodón, 2% elastán para mayor comodidad.",
      price: 45000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1624222247344-550fb60fe8ff?w=800&q=80"]),
      stock: 14, featured: false, categoryId: hombre.id,
    },
    {
      name: "Sweater Merino Gris",
      slug: "sweater-merino-gris",
      description: "Sweater de lana merino gris perla. Tejido de punto fino, cuello redondo y terminaciones ribeteadas.",
      price: 58000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=800&q=80"]),
      stock: 9, featured: true, categoryId: hombre.id,
    },
    // Accesorios
    {
      name: "Bolso Cuero Tote Natural",
      slug: "bolso-cuero-tote-natural",
      description: "Bolso tote de cuero vacuno natural curtido artesanalmente. Interior forrado con bolsillo con cierre. Hecho a mano en Buenos Aires.",
      price: 89000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80"]),
      stock: 5, featured: true, categoryId: accesorios.id,
    },
    {
      name: "Cinturón Cuero Negro",
      slug: "cinturon-cuero-negro",
      description: "Cinturón de cuero legítimo negro con hebilla dorada. Talla única ajustable.",
      price: 22000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"]),
      stock: 18, featured: false, categoryId: accesorios.id,
    },
    {
      name: "Pañuelo Seda Estampado",
      slug: "panuelo-seda-estampado",
      description: "Pañuelo 100% seda con estampado botánico en tonos tierra. 90x90 cm, terminados en rollado manual.",
      price: 18500,
      images: JSON.stringify(["https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=800&q=80"]),
      stock: 22, featured: false, categoryId: accesorios.id,
    },
    {
      name: "Sombrero Panamá Natural",
      slug: "sombrero-panama-natural",
      description: "Sombrero de paja toquilla tejido a mano. Ala media, cinta negra. Perfecto para el verano porteño.",
      price: 31000,
      images: JSON.stringify(["https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=80"]),
      stock: 7, featured: false, categoryId: accesorios.id,
    },
  ];

  for (const product of allProducts) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log(`✓ ${categories.length} categorías creadas`);
  console.log(`✓ ${allProducts.length} productos creados`);
  console.log("✓ admin@lumiere.com / admin123");
  console.log("✓ user@lumiere.com / user123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
