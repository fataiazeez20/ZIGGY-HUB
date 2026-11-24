import capAccessoriesImage from '../assets/products/cap.jpeg'
import blackcroptopTopsImage from '../assets/products/blackcroptop.jpeg'
import pinkcroptopTopsImage from '../assets/products/pinkcroptop.jpeg'
import offwhitecroptopTopsImage from '../assets/products/offwhitecroptop.jpeg'
import hoddieTopsImage from '../assets/products/hoddie.png'
import whiteJerseyImage from '../assets/products/white-jersey.png'
import greenJerseyImage from '../assets/products/green-jersey.png'
import redJerseyImage from '../assets/products/red-jersey.png'
import whiteredJerseyImage from '../assets/products/whitered.png'
import blkjogBottomsImage from '../assets/products/blkjog.png'
import BlkjoggersBottomsImage from '../assets/products/Blkjoggers.png'
import SweatpantsBottomsImage from '../assets/products/Sweatpants.png'
import casualshortBottomsImage from '../assets/products/casualshort.jpg'
import pinksleevelessTopsImage from '../assets/products/pinksleeveless.jpeg'
import sleveelessblueTopsImage from '../assets/products/sleveelessblue.png'
import tanktopTopsImage from '../assets/products/tanktop.jpg'
import whitesleevelessTopsImage from '../assets/products/whitesleeveless.jpeg'
import tshirtTopsImage from '../assets/products/tshirt.jpeg'
import speedblueTopsImage from '../assets/products/speedblue.png'
import speedpinkTopsImage from '../assets/products/speedpink.png'
import blacktshirtTopsImage from '../assets/products/blacktshirt.png'
import croptracksuitTwoPieceSetsImage from '../assets/products/croptracksuit.jpeg'
import crophoodieTwoPieceSetsImage from '../assets/products/crophoodie.jpeg'
import jackettrouserTwoPieceSetsImage from '../assets/products/jackettrouser.png'
import jackettrouser2TwoPieceSetsImage from '../assets/products/jackettrouser2.jpeg'
import pinkstripeTwoPieceSetsImage from '../assets/products/pinkstripe.jpg'
import tshirtjoggerTwoPieceSetsImage from '../assets/products/tshirtjogger.png'

export const products = [
  {
    id: 1,
    name: 'Cap',
    category: 'Accessories',
    price: 7000,
    image: capAccessoriesImage,
    colour: 'Check available colours',
  },
  {
    id: 2,
    name: 'Black Crop Top',
    category: 'Tops',
    price: 5000,
    image: blackcroptopTopsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 3,
    name: 'Pink Crop Top',
    category: 'Tops',
    price: 5500,
    image: pinkcroptopTopsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 4,
    name: 'Off White Crop Top',
    category: 'Tops',
    price: 4500,
    image: offwhitecroptopTopsImage,
    colour: '',
    sizes: [],
  },
  {
   id: 5,
   name: 'White Hoodie',
   category: 'Tops',
   price: 20000,
   image: hoddieTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 6,
   name: 'Jersey',
   category: 'Jersey',
   price: 30000,
   image: greenJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 7,
   name: 'Jersey',
   category: 'Jersey',
   price: 30000,
   image: whiteJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 8,
   name: 'Jersey',
   category: 'Jersey',
   price: 30000,
   image: whiteredJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 9,
   name: 'Jersey',
   category: 'Jersey',
   price: 30000,
   image: redJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 10,
    name: 'Black & White Joggers',
    category: 'Bottoms',
    price: 18000,
    image: blkjogBottomsImage,
    sizes: [],
  },
  {
    id: 11,
    name: 'Black Joggers with white curved panel',
    category: 'Bottoms',
    price: 18000,
    image: BlkjoggersBottomsImage,
    sizes: [],
  },
  {
    id: 12,
    name: 'Black & White Sweatpants',
    category: 'Bottoms',
    price: 15000,
    image: SweatpantsBottomsImage,
    sizes: [],
  },
  {
    id: 13,
    name: 'Pink Sleeveless',
    category: 'Tops',
    price: 7500,
    image: pinksleevelessTopsImage,
    sizes: [],
  },
  {
    id: 14,
    name: 'White Sleeveless',
    category: 'Tops',
    price: 8000,
    image: whitesleevelessTopsImage,
    sizes: [],
  },
  {
    id: 15,
    name: 'T-shirt',
    category: 'Tops',
    price: 15000,
    image: tshirtTopsImage,
    colour: 'Check available colours',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A signature ZIGGY streetwear T-shirt.',
  },
  {
   id: 16,
   name: 'T-shirt',
   category: 'Tops',
   price: 5000,
   image: blacktshirtTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 17,
   name: 'Raglan sleeve T-shirt',
   category: 'Tops',
   price: 13000,
   image: speedblueTopsImage,
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 18,
   name: 'Raglan sleeve T-shirt',
   category: 'Tops',
   price: 13000,
   image: speedpinkTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 19,
  name: 'White Geometric Print Elastic-Hem Cropped Jogger Set',
  category: 'Two-Piece Sets',
  price: 25000,
  image: croptracksuitTwoPieceSetsImage,
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 20,
  name: 'Crop hoodie and joggers ',
  category: 'Two-Piece Sets',
  price: 27000,
  image: crophoodieTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 21,
  name: 'Jacket and trouser',
  category: 'Two-Piece Sets',
  price: 35000,
  image: jackettrouserTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 22,
  name: 'Jacket and trouser',
  category: 'Two-Piece Sets',
  price: 35000,
  image: jackettrouser2TwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 23,
  name: 'Pink Stripe Jogger Set',
  category: 'Two-Piece Sets',
  price: 25000,
  image: pinkstripeTwoPieceSetsImage,
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 24,
  name: 'T-shirt and jogger',
  category: 'Two-Piece Sets',
  price: 28000,
  image: tshirtjoggerTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 25,
  name: 'Blue sleveeless',
  category: 'Tops',
  price: 7000,
  image: sleveelessblueTopsImage,
  sizes: [],
  },
  {
  id: 26,
  name: 'Tank top',
  category: 'Tops',
  price: 10000,
  image: tanktopTopsImage,
  colour: 'Check available colours',
  sizes: [],
  },
  {
  id: 27,
  name: 'Men grey Stripe Short',
  category: 'Bottoms',
  price: 8000,
  image: casualshortBottomsImage,
  colour: 'Check available colours',
  sizes: [],
  },
]

export const categories = [
  'All',
  'Accessories',
  'Bottoms',
  'Jersey',
  'Outerwear',
  'Tops',
  'Two-Piece Sets',
]
