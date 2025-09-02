import { assets } from "../assets/frontend_assets/assets";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { IoStorefront } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { GoPlay } from "react-icons/go";

const { header_img, banner_food, food_50k } = assets;

export const headerData = [
  { name: "Home", to: "/", current: true },
  { name: "Menu", to: "/#menu", current: false },
  { name: "About", to: "/about", current: false },
  { name: "Contact Us", to: "/contact", current: false },
];

export const bannerData = {
  heading_1: "Order your",
  heading_2: "favourite food here",
  description:
    "FreshBites is your one-stop destination for delicious food, fresh flavors, and fast delivery. Whether you’re craving a quick snack, a hearty meal, or something sweet, we bring the best restaurants and local favorites right to your doorstep — always fresh, always on time.",
  image: header_img,
  buttonName: "View Menu",
};

export const menuData = {
  heading: "Explore our menu",
  description:
    "Freshly prepared meals, crafted with quality ingredients and bold flavors. Explore our wide range of cuisines, made just for you.",
};

export const cartData = {
  emptyCart: {
    heading: "Your cart is empty 🛒",
    description: "Looks like you haven’t added anything yet.",
    buttonName: "Go to Shop",
  },
  cartTableHeading: ["Items", "Title", "Price", "Quantity", "Total", "Remove"],
  cartTotal: {
    heading: "Cart Totals",
    subTotal: "Sub Total",
    deliveryFee: "Delivery Fee",
    total: "Total",
    buttonName: "PROCEED TO CHECKOUT",
  },
  promoCode: {
    heading: "If you have a promo code, Enter it here",
    buttonName: "Submit",
  },
};

export const contactUsData = {
  image: banner_food,
  heading: "Contact Us",
  description:
    "Have a question, craving, or a special request? Our team is ready to help you with orders, feedback, or anything that makes your food experience better. Let’s keep the conversation delicious.",
  contactUsItems: [
    {
      image: FaPhoneAlt,
      size: 25,
      name: "Phone",
      info: "455-6786-234",
    },
    {
      image: IoLogoWhatsapp,
      size: 35,
      name: "Whatsapp",
      info: "0123-4567-891",
    },
    {
      image: MdEmail,
      size: 35,
      name: "Email",
      info: "support@freshbites.com",
    },
    {
      image: IoStorefront,
      size: 35,
      name: "Our Shop",
      info: "2442 Qsk Ridge Omaha, QA 45065",
    },
  ],
};

export const aboutUsData = {
  banner_food: banner_food,
  heading: "About Us",
  description:
    "Have a question, craving, or a special request? Our team is ready to help you with orders, feedback, or anything that makes your food experience better. Let’s keep the conversation delicious.",
  main: {
    food_50k: food_50k,
    mainHeading: "All In Good Taste Food In Catering",
    peragraph1:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati suscipit possimus ipsum enim laudantium molestias ad quis repellat exercitationem illum quam veritatis, odio totam dicta commodi. Rem vel blanditiis ut.",
    peragraph2:
      "cati suscipit possimus ipsum enim laudantium molestias ad quis repellat exercitationem illum quam veritatis, odio totam dicta commodi. Rem vel blanditiis ut.",
    buttonName: "Learn More",
    FaArrowRight: FaArrowRight,
    GoPlay: GoPlay,
    watchLink: "Watch Demo",
  },
};

export const loginUserData = [
  {
    email: "a@gmail.com",
    password: "aaa",
  },
  {
    email: "b@gmail.com",
    password: "bbb",
  },
  {
    email: "c@gmail.com",
    password: "ccc",
  },
];
