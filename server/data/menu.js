const photo = {
  meals: "https://images.timesnowhindi.com/photo/msid-153700278/153700278.jpg",
  snacks: "https://www.dietboite.com/_next/image?q=75&url=%2Fimages%2Fsnack.png&w=3840",
  namkeens: "https://b.zmtcdn.com/data/pictures/0/19257420/27489b29fc10284e7b7ef4fd74d96ccc.jpg",
  sweets: "https://b.zmtcdn.com/data/pictures/chains/9/18357549/865445ea74a7c4a0aa9b85c2c81d8b80.jpg"
};

const entries = [
  ["Meals", [
    ["Chapati & curry", 90, "Soft chapatis served with today's seasonal vegetable curry."],
    ["Vegetable pulao", 110, "Fragrant rice cooked with vegetables and gentle spices."],
    ["2 parotas with curd", 100, "Flaky parotas served with cool, fresh curd."],
    ["Pudina pulao", 110, "Mint-forward rice with herbs and whole spices."],
    ["Vegetable rice", 100, "A comforting rice preparation with mixed vegetables."],
    ["Paneer fried rice", 140, "Wok-tossed rice with paneer and vegetables."],
    ["Tomato rice", 95, "Tangy tomato rice with a homestyle spice blend."],
    ["Bisibele bath", 110, "Karnataka-style rice, lentil and vegetable comfort food."],
    ["Curd rice", 85, "Cooling curd rice finished with a traditional tempering."],
    ["Sevai upma", 90, "Light vermicelli upma with vegetables and curry leaves."]
  ]],
  ["Snacks", [
    ["Samosa", 25, "Crisp pastry filled with a spiced potato mixture."],
    ["Vada pav", 45, "Mumbai-style potato fritter in a soft pav."],
    ["Noodles", 80, "Vegetable noodles tossed with a savoury sauce."],
    ["Poha", 55, "Flattened rice with peanuts, curry leaves and lemon."],
    ["Mirchi bajji", 50, "Chilli fritters with a crisp gram-flour coating."],
    ["Onion pakoda", 60, "Crunchy onion fritters with fresh herbs."],
    ["Dabeli", 50, "Sweet-spicy potato filling tucked into toasted pav."],
    ["Masala bread toast", 55, "Toasted bread with a spiced vegetable topping."],
    ["Aloo bonda", 50, "Seasoned potato filling in a golden gram-flour shell."],
    ["Vegetable cutlet", 60, "Pan-fried vegetable patties with a crisp outside."]
  ]],
  ["Namkeens", [
    ["Chakli", 80, "Crunchy spiral snack seasoned with traditional spices."],
    ["Spicy shankarpale", 75, "Crisp, savoury diamond-shaped bites."],
    ["Poha chivda", 75, "Light flattened-rice mix with peanuts and curry leaves."],
    ["Masala chivda", 80, "A crunchy savoury mix with a lively spice finish."],
    ["Ribbon pakoda", 80, "Crisp ribbons made with a seasoned flour blend."],
    ["Nippattu", 85, "Crunchy rice-flour discs with peanuts and spices."],
    ["Congress kadlekai", 75, "Karnataka-style spicy roasted peanut snack."],
    ["Maddur vada bites", 85, "Small savoury bites inspired by Maddur vada."],
    ["Masala peanuts", 70, "Peanuts coated in a crisp, seasoned layer."],
    ["Sev mixture", 75, "Fine sev tossed with a crunchy snack mix."]
  ]],
  ["Sweets", [
    ["Paisam", 70, "A homestyle sweet pudding prepared with milk and nuts."],
    ["Gulab jamun", 60, "Soft milk-solid dumplings soaked in fragrant syrup."],
    ["Rasgulla", 60, "Soft, spongy chenna balls in light syrup."],
    ["Besan ladoo", 70, "Roasted gram-flour ladoos with a rich aroma."],
    ["Motichoor ladoo", 75, "Tiny boondi pearls shaped into a festive ladoo."],
    ["Anarse", 85, "Traditional rice-and-jaggery sweet with a delicate crunch."],
    ["Coconut ladoo", 65, "Sweet coconut bites with a gentle cardamom note."],
    ["Kesar peda", 75, "Milk-based peda flavoured with saffron."],
    ["Rava kesari", 65, "Soft semolina sweet with ghee and cardamom."],
    ["Holige", 90, "Traditional sweet flatbread with a rich filling."]
  ]]
];

export const menuItems = entries.flatMap(([category, items]) =>
  items.map(([name, price, description], index) => ({
    name, price, description, category,
    image: photo[category.toLowerCase()],
    isVeg: true,
    featured: index === 0
  }))
);
