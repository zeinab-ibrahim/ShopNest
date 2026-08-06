
import electronicsImg from '../assets/categories/electronics.jpg'
import fashionImg from '../assets/categories/fashion.jpg'
import shoesImg from '../assets/categories/shoes.jpg'
import bagsImg from '../assets/categories/bags.jpg'
import beautyImg from '../assets/categories/beauty.jpg'
import homeImg from '../assets/categories/home.jpg'

import appleWatchImg from '../assets/products/apple-watch.jpg'
import sonyHeadphonesImg from '../assets/products/sony-headphones.jpg'
import nikeSneakerImg from '../assets/products/nike-sneaker.jpg'
import mkBagImg from '../assets/products/mk-bag.jpg'
import raybanImg from '../assets/products/rayban.jpg'
import macbookImg from '../assets/products/macbook.jpg'

export const categories = [
  {
    id: 1,
    name: 'Electronics',
    items: 120,
    image: electronicsImg,
  },
  {
    id: 2,
    name: 'Fashion',
    items: 180,
    image:fashionImg,
  },
  {
    id: 3,
    name: 'Shoes',
    items: 120,
    image: shoesImg,
    },
  {
    id: 4,
    name: 'Bags',
    items: 90,
    image: bagsImg,
  },
  {
    id: 5,
    name: 'Beauty',
    items: 100,
    image: beautyImg,
  },
  {
    id: 6,
    name: 'Home',
    items: 140,
    image: homeImg,
  },
]

export const bestSellingProducts = [
  {
    id: 1,
    name: 'Apple Watch Series 9',
    price: 399.99,
    rating: 4.9,
    image: appleWatchImg,
  },
  {
    id: 2,
    name: 'Sony WH-1000XM5',
    price: 249.99,
    rating: 4.7,
    image: sonyHeadphonesImg,
  },
  {
    id: 3,
    name: 'Nike Air Max 270',
    price: 129.99,
    rating: 4.7,
    image: nikeSneakerImg,
  },
  {
    id: 4,
    name: 'Michael Kors Bag',
    price: 169.99,
    rating: 4.6,
    image: mkBagImg,
  },
  {
    id: 5,
    name: 'Ray-Ban Sunglasses',
    price: 89.99,
    rating: 4.5,
    image: raybanImg,
  },
  {
    id: 6,
    name: 'MacBook Air M2',
    price: 999.99,
    rating: 4.8,
    image: macbookImg,
  },
]

export const features = [
  {
    id: 1,
    icon: 'bi-truck',
    title: 'Free Shipping',
    subtitle: 'On orders over $50',
  },
  {
    id: 2,
    icon: 'bi-shield-check',
    title: 'Secure Payment',
    subtitle: '100% secure payment',
  },
  {
    id: 3,
    icon: 'bi-arrow-repeat',
    title: 'Easy Returns',
    subtitle: '30-days return policy',
  },
  {
    id: 4,
    icon: 'bi-headset',
    title: '24/7 Support',
    subtitle: "We're here to help",
  },
]
