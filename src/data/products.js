import headphonesPhoto from '../assets/products/headphones.jpg'
import watchPhoto from '../assets/products/watch.jpg'
import sneakersPhoto from '../assets/products/sneakers.jpg'
import jeansPhoto from '../assets/products/jeans.jpg'
import earbudsPhoto from '../assets/products/earbuds.jpg'
import phonePhoto from '../assets/products/phone.jpg'
import shirtPhoto from '../assets/products/shirt.jpg'
import lampPhoto from '../assets/products/lamp.jpg'

export const products = [
  {
    id: 1,
    name: 'boAt Rockerz 450',
    category: 'Electronics',
    price: 1599,
    visual: 'headphones',
    image: headphonesPhoto,
    description: 'Wireless on-ear headphones',
  },
  {
    id: 2,
    name: 'Noise ColorFit Pro 4',
    category: 'Electronics',
    price: 2999,
    visual: 'watch',
    image: watchPhoto,
    description: 'Everyday fitness watch',
  },
  {
    id: 3,
    name: 'Red Tape Sneakers',
    category: 'Fashion',
    price: 2099,
    visual: 'sneakers',
    image: sneakersPhoto,
    description: 'Casual lace-up sneakers',
  },
  {
    id: 4,
    name: "Levi's Jeans",
    category: 'Fashion',
    price: 2099,
    visual: 'jeans',
    image: jeansPhoto,
    description: 'Classic straight-fit denim',
  },
  {
    id: 5,
    name: 'boAt Airdopes 141',
    category: 'Electronics',
    price: 1299,
    visual: 'earbuds',
    image: earbudsPhoto,
    description: 'True wireless earbuds',
  },
  {
    id: 6,
    name: 'iPhone 17 Pro Max',
    category: 'Electronics',
    price: 124000,
    visual: 'phone',
    image: phonePhoto,
    description: 'Pro smartphone',
  },
  {
    id: 7,
    name: "Men's Casual Shirt",
    category: 'Fashion',
    price: 899,
    visual: 'shirt',
    image: shirtPhoto,
    description: 'Relaxed everyday shirt',
  },
  {
    id: 8,
    name: 'Minimalist Table Lamp',
    category: 'Home & Kitchen',
    price: 1199,
    visual: 'lamp',
    image: lampPhoto,
    description: 'Compact table lighting',
  },
]

export const categories = ['All products', ...new Set(products.map((product) => product.category))]

export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}
