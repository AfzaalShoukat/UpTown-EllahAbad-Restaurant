import pizza1 from "../assets/images/pizza1.jpg";
import pizza2 from "../assets/images/pizza2.jpg";
import burger from "../assets/images/burger.jpg";

const deals = [
  {
    id: 1,
    image: pizza1,
    title: "Family Deal",
    description:
      "2 Large Pizzas, 1 Zinger Burger, 1L Drink",
    price: "Rs. 2,499",
    discount: "20% OFF",
  },
  {
    id: 2,
    image: pizza2,
    title: "Pizza Lovers Deal",
    description:
      "2 Medium Pizzas + Fries + Drink",
    price: "Rs. 1,799",
    discount: "15% OFF",
  },
  {
    id: 3,
    image: burger,
    title: "Burger Combo",
    description:
      "2 Zinger Burgers + Fries + Drinks",
    price: "Rs. 999",
    discount: "10% OFF",
  },
];

export default deals;