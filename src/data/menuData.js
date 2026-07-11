import pizza1 from "../assets/images/pizza1.jpg";
import pizza2 from "../assets/images/pizza2.jpg";
import pizza3 from "../assets/images/pizza3.jpg";
import pizza4 from "../assets/images/pizza4.jpg";
import pizza5 from "../assets/images/pizza5.jpg";
import pizza6 from "../assets/images/pizza6.jpg";

import burger from "../assets/images/burger.jpg";
import shawarma from "../assets/images/shawarma.jpg";
import pasta from "../assets/images/pasta.jpg";
import fries from "../assets/images/fries.jpg";
import sandwich from "../assets/images/sandwich.jpg";
import wings from "../assets/images/wings.jpg";
import nuggets from "../assets/images/nuggets.jpg";

const menu = [
  // ================= PIZZAS =================

  {
    id: 1,
    category: "Pizza",
    name: "Chicken Tikka Pizza",
    image: pizza1,
    price: "Starting From Rs.600",
    description: "Loaded with chicken tikka & mozzarella cheese.",
  },
  {
    id: 2,
    category: "Pizza",
    name: "Chicken Fajita Pizza",
    image: pizza2,
    price: "Starting From Rs.600",
    description: "Juicy fajita chicken with vegetables.",
  },
  {
    id: 3,
    category: "Pizza",
    name: "Afghani Boti Pizza",
    image: pizza3,
    price: "Starting From Rs.650",
    description: "Creamy Afghani chicken with cheese.",
  },
  {
    id: 4,
    category: "Pizza",
    name: "Veggie Lover Pizza",
    image: pizza4,
    price: "Starting From Rs.550",
    description: "Fresh vegetables with mozzarella cheese.",
  },
  {
    id: 5,
    category: "Pizza",
    name: "Kabab Stuffer Pizza",
    image: pizza5,
    price: "Starting From Rs.700",
    description: "Stuffed crust with kabab filling.",
  },
  {
    id: 6,
    category: "Pizza",
    name: "Malai Boti Pizza",
    image: pizza6,
    price: "Starting From Rs.700",
    description: "Creamy malai chicken with cheese.",
  },
  {
    id: 7,
    category: "Pizza",
    name: "Up Town Special Pizza",
    image: pizza1,
    price: "Starting From Rs.750",
    description: "Our signature pizza with premium toppings.",
  },
  {
    id: 8,
    category: "Pizza",
    name: "Hot & Spicy Pizza",
    image: pizza2,
    price: "Starting From Rs.600",
    description: "Spicy chicken with jalapeños.",
  },
  {
    id: 9,
    category: "Pizza",
    name: "Lazanin Pizza",
    image: pizza3,
    price: "Starting From Rs.650",
    description: "Inspired by delicious lasagna flavors.",
  },
  {
    id: 10,
    category: "Pizza",
    name: "Zinger Stuffer Pizza",
    image: pizza4,
    price: "Starting From Rs.700",
    description: "Stuffed crust with crispy zinger chicken.",
  },
  {
    id: 11,
    category: "Pizza",
    name: "Beef Pizza",
    image: pizza5,
    price: "Starting From Rs.700",
    description: "Premium beef with mozzarella cheese.",
  },
  {
    id: 12,
    category: "Pizza",
    name: "Cheese Stuffer Pizza",
    image: pizza6,
    price: "Starting From Rs.700",
    description: "Cheese-filled crust for cheese lovers.",
  },
  {
    id: 13,
    category: "Pizza",
    name: "Super Supreme Pizza",
    image: pizza1,
    price: "Starting From Rs.750",
    description: "Loaded with premium toppings.",
  },
  {
    id: 14,
    category: "Pizza",
    name: "Crunchy Crispy Pizza",
    image: pizza2,
    price: "Starting From Rs.700",
    description: "Crunchy crust with delicious toppings.",
  },
  {
    id: 15,
    category: "Pizza",
    name: "Crown Crust Pizza",
    image: pizza3,
    price: "Starting From Rs.800",
    description: "Special crown crust filled with cheese.",
  },
  {
    id: 16,
    category: "Pizza",
    name: "Behari Kabab Pizza",
    image: pizza4,
    price: "Starting From Rs.750",
    description: "Behari kabab with signature spices.",
  },

  // ================= BURGERS =================

  {
    id: 17,
    category: "Burger",
    name: "Beef Burger",
    image: burger,
    price: "Rs.450",
    description: "Juicy beef burger with fresh vegetables.",
  },
  {
    id: 18,
    category: "Burger",
    name: "Zinger Burger",
    image: burger,
    price: "Rs.450",
    description: "Crispy chicken fillet with mayo.",
  },
  {
    id: 19,
    category: "Burger",
    name: "Pizza Burger",
    image: burger,
    price: "Rs.500",
    description: "Burger with pizza sauce and cheese.",
  },
  {
    id: 20,
    category: "Burger",
    name: "Grill Burger",
    image: burger,
    price: "Rs.480",
    description: "Flame grilled chicken burger.",
  },
  {
    id: 21,
    category: "Burger",
    name: "BBQ Burger",
    image: burger,
    price: "Rs.500",
    description: "Smoky BBQ flavor with cheese.",
  },
  {
    id: 22,
    category: "Burger",
    name: "Patty Burger",
    image: burger,
    price: "Rs.350",
    description: "Classic crispy patty burger.",
  },
  {
    id: 23,
    category: "Burger",
    name: "Up Town Special Burger",
    image: burger,
    price: "Rs.550",
    description: "Signature special burger.",
  },

  // ================= SHAWARMA =================

  {
    id: 24,
    category: "Shawarma",
    name: "Chicken Shawarma",
    image: shawarma,
    price: "Rs.300",
    description: "Fresh chicken shawarma with garlic sauce.",
  },
  {
    id: 25,
    category: "Shawarma",
    name: "Malai Shawarma",
    image: shawarma,
    price: "Rs.350",
    description: "Creamy malai shawarma.",
  },
  {
    id: 26,
    category: "Shawarma",
    name: "Chicken Wrap",
    image: shawarma,
    price: "Rs.350",
    description: "Grilled chicken wrap.",
  },
  {
    id: 27,
    category: "Shawarma",
    name: "Chicken Paratha Roll",
    image: shawarma,
    price: "Rs.350",
    description: "Chicken wrapped in crispy paratha.",
  },
  {
    id: 28,
    category: "Shawarma",
    name: "Malai Paratha Roll",
    image: shawarma,
    price: "Rs.380",
    description: "Creamy malai chicken in paratha.",
  },
  {
    id: 29,
    category: "Shawarma",
    name: "Zinger Wrap",
    image: shawarma,
    price: "Rs.400",
    description: "Crispy zinger wrap.",
  },
  {
    id: 30,
    category: "Shawarma",
    name: "Zinger Paratha Roll",
    image: shawarma,
    price: "Rs.420",
    description: "Zinger wrapped in crispy paratha.",
  },
  {
    id: 31,
    category: "Shawarma",
    name: "Up Town Special Wrap",
    image: shawarma,
    price: "Rs.450",
    description: "Loaded special wrap.",
  },

  // ================= PASTA =================

  {
    id: 32,
    category: "Pasta",
    name: "Creamy Pasta",
    image: pasta,
    price: "Rs.550",
    description: "Rich creamy white sauce pasta.",
  },
  {
    id: 33,
    category: "Pasta",
    name: "Chicken Pasta",
    image: pasta,
    price: "Rs.600",
    description: "Chicken pasta with creamy sauce.",
  },
  {
    id: 34,
    category: "Pasta",
    name: "Crunchy Pasta",
    image: pasta,
    price: "Rs.600",
    description: "Creamy pasta topped with crispy chicken.",
  },
  {
    id: 35,
    category: "Pasta",
    name: "Alfredo Pasta",
    image: pasta,
    price: "Rs.650",
    description: "Authentic Alfredo pasta.",
  },

  // ================= SANDWICH =================

  {
    id: 36,
    category: "Sandwich",
    name: "Club Sandwich",
    image: sandwich,
    price: "Rs.450",
    description: "Classic chicken club sandwich.",
  },
  {
    id: 37,
    category: "Sandwich",
    name: "Chicken Sandwich",
    image: sandwich,
    price: "Rs.350",
    description: "Grilled chicken sandwich.",
  },

  // ================= FRIES =================

  {
    id: 38,
    category: "Fries",
    name: "Mayo Fries",
    image: fries,
    price: "Rs.250",
    description: "French fries served with mayo.",
  },
  {
    id: 39,
    category: "Fries",
    name: "Masala Fries",
    image: fries,
    price: "Rs.280",
    description: "Spicy masala fries.",
  },
  {
    id: 40,
    category: "Fries",
    name: "Loaded Fries",
    image: fries,
    price: "Rs.450",
    description: "Loaded with cheese & sauces.",
  },
  {
    id: 41,
    category: "Fries",
    name: "Crunch Fries",
    image: fries,
    price: "Rs.350",
    description: "Extra crispy seasoned fries.",
  },

  // ================= FRIED ITEMS =================

  {
    id: 42,
    category: "Fried",
    name: "Chicken Nuggets",
    image: nuggets,
    price: "Rs.400",
    description: "Golden crispy chicken nuggets.",
  },
  {
    id: 43,
    category: "Fried",
    name: "Hot Wings",
    image: wings,
    price: "Rs.500",
    description: "Spicy crispy chicken wings.",
  },
  {
    id: 44,
    category: "Fried",
    name: "Hot Shots",
    image: nuggets,
    price: "Rs.450",
    description: "Crunchy hot shots.",
  },
  {
    id: 45,
    category: "Fried",
    name: "Baked Wings",
    image: wings,
    price: "Rs.550",
    description: "Fresh oven-baked chicken wings.",
  },
];

export default menu;