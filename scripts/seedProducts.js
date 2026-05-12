const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDatabase = require('../src/database/connect');
const Product = require('../src/modules/products/models/product.model');
const User = require('../src/modules/users/models/user.model');

dotenv.config();

const products = [
  {
    name: 'Oud Royal Extrait',
    description: 'Deep woody oud with saffron and amber blend.',
    shortDescription: 'Luxury oud signature',
    price: 180,
    salePrice: 149,
    stock: 40,
    category: 'Perfume',
    images: ['https://images.example.com/perfume-1.jpg'],
    attributes: { concentration: 'Extrait', volume: '100ml', gender: 'Unisex' },
    status: 'active',
    featured: true,
    slug: 'oud-royal-extrait'
  },
  {
    name: 'Citrus Bloom Eau De Parfum',
    description: 'Fresh citrus opening with floral heart and musk base.',
    shortDescription: 'Fresh daily wear',
    price: 120,
    stock: 100,
    category: 'Perfume',
    images: ['https://images.example.com/perfume-2.jpg'],
    attributes: { concentration: 'EDP', volume: '100ml', season: 'Summer' },
    status: 'active',
    featured: true,
    slug: 'citrus-bloom-eau-de-parfum'
  },
  {
    name: 'Velvet Noir',
    description: 'Dark vanilla, patchouli, and smoky incense.',
    shortDescription: 'Evening fragrance',
    price: 135,
    stock: 70,
    category: 'Perfume',
    images: ['https://images.example.com/perfume-3.jpg'],
    attributes: { concentration: 'EDP', volume: '50ml', mood: 'Night' },
    status: 'active',
    featured: false,
    slug: 'velvet-noir'
  }
];

const run = async () => {
  await connectDatabase();

  await Product.deleteMany({});
  await Product.insertMany(products);

  const adminEmail = 'admin@perfumehouse.com';
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin123!', 10);
    await User.create({
      name: 'Admin User',
      email: adminEmail,
      passwordHash,
      role: 'admin',
      phone: '+10000000000'
    });
  }

  console.log('Seed completed successfully');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
