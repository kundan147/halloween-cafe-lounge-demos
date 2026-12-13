// Full menu as listed on Zomato (Halloween Cafe Lounge, Satna) — names and prices copied exactly.
// Format: [category, sub-heading, item name, price, note]
window.MENU = [
  { cat: "Pizza & Pasta", icon: "🍕", groups: [
    { sub: "Pasta", items: [
      ["Chilli Chatpata Pasta",150],["Red Sauce Pasta",170],["White Sauce Pasta",180],["Pink Sauce Pasta",200]]},
    { sub: "Pizza", items: [
      ["Cheese Pizza [9 inches]",250],["Paneer Pizza [9 inches]",250],["Margherita Pizza [9 inches]",250],
      ["Veg Overload Pizza [9 inches]",250],["Corn Pizza [9 inches]",220],["Tomato Pizza [9 inches]",220],
      ["Onion Pizza [9 inches]",220],["Capsicum Pizza [9 inches]",220],["Mushroom Pizza [9 inches]",240],
      ["Baby Corn Pizza [9 inches]",240],["Chilli Corn Pizza [9 inches]",240],["Pasta Pizza [9 inches]",240],
      ["Halloween Special Pizza [9 inches]",300],["Chicken Pizza [9 inches]",350]]}
  ]},
  { cat: "Starters", icon: "🔥", groups: [
    { sub: "Kabab Starters", items: [
      ["Hara Bhara Kabab",150],["Paneer ke Kabab",180],["Corn ke Kebab",180],["Mushroom ke Kabab",180]]},
    { sub: "Starters", items: [
      ["Chicken Fry [6 Pieces]",220],["Grilled Chicken [8 Pieces]",300],["Paneer Tikka",260,"Chef special."],
      ["Paneer Achari Tikka",280],["Paneer Malai Tikka",300],["Paneer Garlic Tikka",300],["Paneer Hariyali Tikka",300],
      ["Mushroom Tikka",240],["Mushroom Achari Tikka",300],["Mushroom Hariyali Tikka",300],["Baby Corn Tikka",280]]},
    { sub: "Chinese Veg Starters", items: [
      ["Chilli Potato",140],["Honey Chilli Potato",150],["Chilli Mushroom Dry",180],["Chilli Baby Corn Dry",180],
      ["Chilli Paneer Dry",180],["Garlic Paneer Dry",180],["Veg Manchurian Dry",180],["Sweet Corn Salt & Pepper",130],
      ["Baby Corn Salt & Pepper",140],["Veg Lollipop",150],["Crispy Corn",180],["Paneer 65",200],["Chinese Bhel",160]]},
    { sub: "Chinese Non Veg Starters", items: [
      ["Chilli Chicken Dry",280],["Garlic Chicken Dry",300],["Chicken Manchurian Dry",280],
      ["Chicken Lollipop [5 Pieces]",210],["Chicken 65 [8 Pieces]",280],["Chicken Peri Peri [8 Pieces]",280],
      ["Chicken Lemon Peri Peri",250]]}
  ]},
  { cat: "Main Course", icon: "🍛", groups: [
    { sub: "Dal", items: [["Plain Dal",140],["Dal Tadka",160],["Dal Fry",180],["Butter Dal",200]]},
    { sub: "Egg & Chicken", items: [
      ["Egg Curry",170],["Egg Bhurji",80],["Halloween Special Egg",200],["Butter Chicken",400],["Bageli Chicken",400],
      ["Kadai Chicken",400],["Punjabi Chicken",400],["Halloween Special Chicken",500]]},
    { sub: "Chinese Main Course", items: [
      ["Chilli Mushroom Gravy",180],["Chilli Baby Corn Gravy",180],["Chilli Paneer Gravy",180],["Garlic Paneer Gravy",180],
      ["Veg Manchurian Gravy",180],["Chilli Chicken Gravy",280],["Garlic Chicken Gravy",300],["Chicken Manchurian Gravy",280]]},
    { sub: "Paneer Main Course", items: [
      ["Butter Paneer Masala",280],["Matar Paneer",300],["Kadai Paneer",320],["Paneer Do Pyaza",350],["Shahi Paneer",350],
      ["Paneer Bhurji",400],["Paneer Mushroom Masala",380],["Halloween Special Paneer",450]]},
    { sub: "Mushroom Main Course", items: [["Matar Mushroom",250],["Mushroom Masala",250],["Halloween Special Mushroom",300]]}
  ]},
  { cat: "Rolls", icon: "🌯", groups: [
    { sub: "Rolls", items: [["Veg Roll",120],["Paneer Roll",150],["Mushroom Roll",140],["Egg Roll",150],
      ["Double Egg Roll",160],["Chicken Roll",180],["Double Egg Chicken Roll",200]]}
  ]},
  { cat: "Maggi", icon: "🍜", groups: [
    { sub: "Maggi", items: [["Masala Maggi",70],["Veg Maggi",80],["Tomato Maggi",80],["Corn Maggi",90],["Cheese Maggi",100],
      ["Veg Cheese Maggi",110],["Cheese Corn Maggi",110],["Paneer Maggi",110],["Peri Peri Maggi",120],["Tadka Dry Maggi",130],
      ["Egg Maggi",130],["Chicken Maggi",170]]}
  ]},
  { cat: "Burgers & Sandwiches", icon: "🍔", groups: [
    { sub: "Burgers", items: [["Aloo Tikki Burger",90],["Veg Burger",100],["Cheese Burger",100],["Crispy Burger",110],
      ["Masala Burger",110],["Chilli Corn Burger",110],["Paneer Burger",120],["Cheese Pizza Bun Burger",180],
      ["Halloween Special Burger",160],["Egg Burger",120],["Chicken Burger",160]]},
    { sub: "Sandwiches", items: [["Veg Sandwich",80],["Cheese Sandwich",90],["Paneer Sandwich",100],["Corn Sandwich",100],
      ["Cheese Corn Sandwich",110],["Masala Sandwich",100],["Chilli Chatpata Sandwich",110],["Butter Cheese Sandwich",120],
      ["Halloween Special Sandwich",160],["Egg Sandwich",120],["Chicken Sandwich",160]]}
  ]},
  { cat: "Fried Rice & Noodles", icon: "🥢", groups: [
    { sub: "Fried Rice", items: [["Veg Fried Rice",130],["Hot Garlic Fried Rice",140],["Paneer Fried Rice",150],
      ["Schezwan Corn Fried Rice",150],["Egg Fried Rice",150],["Chicken Fried Rice",180]]},
    { sub: "Noodles", items: [["Veg Noodles",120],["Paneer Noodles",150],["Singapore Noodles",150],["Schezwan Noodles",150],
      ["Hakka Noodles",150],["Veg Garlic Noodles",150],["Egg Noodles",140],["Chicken Noodles",180]]}
  ]},
  { cat: "Rice & Breads", icon: "🍚", groups: [
    { sub: "Rice", items: [["Plain Rice",100],["Jeera Rice",130],["Matar Pulao",170]]},
    { sub: "Breads", items: [["Plain Tawa Roti",15],["Butter Tawa Roti",20]]}
  ]},
  { cat: "Soups & Salad", icon: "🥣", groups: [
    { sub: "Soups", items: [["Cream of Tomato Soup",90],["Cream of Vegetable Soup",90],["Tomato Soup",90],["Veg Manchow Soup",90],
      ["Veg Sweet Corn Soup",90],["Veg Hot n Sour Soup",90],["Lemon Coriander Soup",90],["Chicken Soup",150]]},
    { sub: "Salad", items: [["Mixed Salad",150]]}
  ]},
  { cat: "Snacks", icon: "🍟", groups: [
    { sub: "Fries", items: [["French Fries",100],["Peri Peri French Fries",120],["Creamy French Fries",140]]},
    { sub: "Snacks", items: [["Veg Cheese Balls",170],["Corn Cheese Balls",180],["Paneer Pop Roast",200],["Egg Omelette [2 Eggs]",80],
      ["Egg Half Fry [2 Eggs]",80],["Egg Bread Omelette [2 Eggs]",90],["Egg Fry [2 Eggs]",70],["Boiled Egg [2 Eggs]",50]]},
    { sub: "Cheese Toasts", items: [["Garlic Toast",90],["Schezwan Toast",90],["Corn Toast",90],["Chicken Chilli Toast",150]]},
    { sub: "Accompaniments", items: [["Masala Papad",35],["Roasted Papad",30],["Fried Papad",25],["Onion Salad",100]]}
  ]},
  { cat: "Shakes & Mocktails", icon: "🥤", groups: [
    { sub: "Cold Shakes", items: [["Vanilla Shake",110],["Strawberry Shake",110],["Butterscotch Shake",120],["Blueberry Shake",140],
      ["Chocolate Shake",140],["Oreo Shake",150],["KitKat Shake",150],["Blackcurrant Shake",140],["Cold Coffee",120]]},
    { sub: "Mocktails", items: [["Blue Lagoon Mocktail",140,"Non Alcoholic"],["Blackcurrant Mocktail",140,"Non Alcoholic"],
      ["Mint Mocktail",130,"Non Alcoholic"],["Mojito Mocktail",130,"Non Alcoholic"]]}
  ]}
];
