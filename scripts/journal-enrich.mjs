// Everbowl Spokane — Build-time Journal enrichment & HTML-to-blocks parser.
// Pure Node ESM with zero TypeScript syntax and zero external dependencies.

const UPSTREAM_ORIGIN = "https://everbowlspokane.com";
const INCENTIVIO_MENU_URL = "https://order.incentivio.com/c/everbowl/locations/spokanewa/menu";
const incentivioItemUrl = (mik) => `${INCENTIVIO_MENU_URL}?mik=${mik}`;

export const MENU_ITEMS = [
  // Signature Bowls (9)
  {
    id: "everbowl",
    categoryId: "signature-bowls",
    name: "Everbowl",
    price: "$11.99 / $14.99",
    ingredients: "Acai, granola, banana, strawberry, blueberry.",
    image: "/assets/menu/everbowl.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650603"),
  },
  {
    id: "pb-everbowl",
    categoryId: "signature-bowls",
    name: "PB Everbowl",
    price: "$11.99 / $14.99",
    ingredients: "Acai, granola, peanut butter, banana, strawberry, blueberry.",
    image: "/assets/menu/pb-everbowl.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650607"),
  },
  {
    id: "berry-boost",
    categoryId: "signature-bowls",
    name: "Berry Boost",
    price: "$11.99 / $14.99",
    ingredients: "Acai, chia pudding, banana, strawberry, blueberry, goji berry.",
    image: "/assets/menu/berry-boost.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650601"),
  },
  {
    id: "blue-lagoon",
    categoryId: "signature-bowls",
    name: "Blue Lagoon",
    price: "$11.99 / $14.99",
    ingredients: "Blue Majic, pitaya, Coco Love, chia pudding, strawberry, pineapple, coconut.",
    image: "/assets/menu/blue-lagoon.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f65060f"),
  },
  {
    id: "pitayum",
    categoryId: "signature-bowls",
    name: "Pitayum",
    price: "$11.99 / $14.99",
    ingredients: "Acai, pitaya, Coco Love, granola, banana, pineapple, kiwi, coconut.",
    image: "/assets/menu/pitayum.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f65060d"),
  },
  {
    id: "mango-majic",
    categoryId: "signature-bowls",
    name: "Mango Majic",
    price: "$11.99 / $14.99",
    ingredients: "Mango, Blue Majic, granola, pineapple, strawberry, kiwi, coconut.",
    image: "/assets/menu/mango-majic.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f65060b"),
  },
  {
    id: "full-moon",
    categoryId: "signature-bowls",
    name: "Full Moon",
    price: "$11.99 / $14.99",
    ingredients: "Vanilla, Cacao Wow, granola, banana, strawberry, peanut butter, cacao nibs.",
    image: "/assets/menu/full-moon.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650605"),
  },
  {
    id: "nutty-butty",
    categoryId: "signature-bowls",
    name: "Nutty Butty",
    price: "$11.99 / $14.99",
    ingredients: "Vanilla, everoats, banana, strawberry, peanut butter, almond butter, almonds, cinnamon.",
    image: "/assets/menu/nutty-butty.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650609"),
  },
  {
    id: "perfect-date",
    categoryId: "signature-bowls",
    name: "Perfect Date",
    price: "$11.99 / $14.99",
    ingredients: "Cacao Wow, Coco Love, granola, peanut butter, banana, blueberry, date.",
    image: "/assets/menu/perfect-date.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f6505ff"),
  },

  // Build Your Own (5)
  {
    id: "regular-whatever-bowl",
    categoryId: "build-your-own",
    name: "Regular Whatever Bowl",
    price: "$11.99",
    ingredients: "Choose your own bases, toppings, and more.",
    image: "/assets/menu/whatever-bowl.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65056c"),
  },
  {
    id: "large-whatever-bowl",
    categoryId: "build-your-own",
    name: "Large Whatever Bowl",
    price: "$14.99",
    ingredients: "Large build-your-own bowl with your choice of bases and toppings.",
    image: "/assets/menu/large-whatever-bowl.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058d"),
  },
  {
    id: "kids-bowl",
    categoryId: "build-your-own",
    name: "Kids Bowl",
    price: "$7.99",
    ingredients: "Kid-sized custom bowl with your choice of base and fresh toppings.",
    image: "/assets/menu/kids-bowl.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058a"),
  },
  {
    id: "chia-pudding-whatever-bowl",
    categoryId: "build-your-own",
    name: "Chia Pudding Whatever Bowl",
    price: "$7.99",
    ingredients: "House chia pudding layered with your choice of fruit and toppings.",
    image: "/assets/menu/chia-pudding-whatever-bowl.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058e"),
  },
  {
    id: "oats-whatever-bowl",
    categoryId: "build-your-own",
    name: "Oats Whatever Bowl",
    price: "$7.99",
    ingredients: "Everoats overnight oats layered with your choice of fruit and toppings.",
    image: "/assets/menu/oats-whatever-bowl.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058b"),
  },

  // Smoothies (6)
  {
    id: "nanaberry-bliss",
    categoryId: "smoothies",
    name: "Nanaberry Bliss",
    price: "$9.99 / $10.99",
    ingredients: "Vanilla base, bananas, strawberries, and almond milk.",
    image: "/assets/menu/nanaberry-bliss.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650625"),
  },
  {
    id: "pb-cacao-dream",
    categoryId: "smoothies",
    name: "PB Cacao Dream",
    price: "$9.99 / $10.99",
    ingredients: "Cacao Wow base, bananas, cacao nibs, peanut butter, and almond milk.",
    image: "/assets/menu/pb-cacao-dream.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650629"),
  },
  {
    id: "pitaya-paradise",
    categoryId: "smoothies",
    name: "Pitaya Paradise",
    price: "$9.99 / $10.99",
    ingredients: "Pitaya and Coco Love base, strawberries, pineapple, and coconut milk.",
    image: "/assets/menu/pitaya-paradise.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f65062b"),
  },
  {
    id: "glow-up",
    categoryId: "smoothies",
    name: "Glow Up",
    price: "$9.99 / $10.99",
    ingredients: "Mango base, mango, pineapple, and apple juice.",
    image: "/assets/menu/glow-up.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650627"),
  },
  {
    id: "evergreen",
    categoryId: "smoothies",
    name: "Evergreen",
    price: "$9.99 / $10.99",
    ingredients: "Blue Majic and Coco Love base, mango, pineapple, spinach, and apple juice.",
    image: "/assets/menu/evergreen.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650623"),
  },
  {
    id: "whatever-smoothie",
    categoryId: "smoothies",
    name: "Whatever Smoothie",
    price: "$9.99 / $10.99",
    ingredients: "Choose your own bases, fruits, and more to blend together.",
    image: "/assets/menu/whatever-smoothie.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505b0.6b217ae3a20762848f6505af.6b217ae3a20762848f6505ae"),
  },

  // Hot Melts (4)
  {
    id: "bacon-egg-cheddar-melt",
    categoryId: "hot-melts",
    name: "Bacon Egg & Cheddar Melt",
    price: "$10.49",
    ingredients: "Two griddled eggs, crispy bacon, and melty cheddar on toasted artisan rustic bread.",
    image: "/assets/menu/bacon-egg-cheddar-melt.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f650694"),
  },
  {
    id: "pesto-egg-provolone-melt",
    categoryId: "hot-melts",
    name: "Pesto Egg & Provolone Melt",
    price: "$10.49",
    ingredients: "Two griddled eggs, melty provolone, and pesto on toasted artisan rustic bread.",
    image: "/assets/menu/pesto-egg-provolone-melt.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f650698"),
  },
  {
    id: "chicken-pesto-provolone-melt",
    categoryId: "hot-melts",
    name: "Chicken Pesto Provolone Melt",
    price: "$12.99",
    ingredients: "Grilled white meat chicken breast, melty provolone, and pesto on toasted artisan rustic bread.",
    image: "/assets/menu/chicken-pesto-provolone-melt.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f65069e"),
  },
  {
    id: "chicken-chipotle-cheddar-melt",
    categoryId: "hot-melts",
    name: "Chicken Chipotle Cheddar Melt",
    price: "$12.99",
    ingredients: "Grilled white meat chicken breast, melty cheddar, and creamy chipotle sauce on toasted artisan rustic bread.",
    image: "/assets/menu/chicken-chipotle-cheddar-melt.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f65069c"),
  },

  // Artisan Toast (4)
  {
    id: "classic-avocado-toast",
    categoryId: "artisan-toast",
    name: "Classic Avocado Toast",
    price: "$6.99",
    ingredients: "Toasted artisan rustic bread, house-made avocado spread, everything seasoning, chili flakes, and honey.",
    image: "/assets/menu/classic-avocado-toast.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505fa.6b217ae3a20762848f6505f9.6b217ae3a20762848f6505f2"),
  },
  {
    id: "bruschetta-avocado-toast",
    categoryId: "artisan-toast",
    name: "Bruschetta Avocado Toast",
    price: "$7.99",
    ingredients: "Toasted artisan rustic bread, house-made avocado spread, marinated tomatoes, basil, and balsamic glaze.",
    image: "/assets/menu/bruschetta-avocado-toast.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505fa.6b217ae3a20762848f6505f9.6b217ae3a20762848f6505f8"),
  },
  {
    id: "nutella-banana-toast",
    categoryId: "artisan-toast",
    name: "Nutella Banana Toast",
    price: "$6.99",
    ingredients: "Toasted artisan rustic bread topped with creamy Nutella and sliced banana.",
    image: "/assets/menu/nutella-banana-toast.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505fa.6b217ae3a20762848f6505f9.6b217ae3a20762848f6505f5"),
  },
  {
    id: "whatever-toast",
    categoryId: "artisan-toast",
    name: "Whatever Toast",
    price: "$6.99",
    ingredients: "Choose your own base, fruits, and more on toasted artisan rustic bread.",
    image: "/assets/menu/whatever-toast.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506d3.6b217ae3a20762848f6506d2.6b217ae3a20762848f650615"),
  },

  // Sips & Matcha (13)
  {
    id: "strawberry-lemonade",
    categoryId: "sips-matcha",
    name: "Strawberry Lemonade",
    price: "$3.99 / $4.49",
    ingredients: "Chilled house strawberry lemonade, Regular or Large.",
    image: "/assets/menu/strawberry-lemonade.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505ca"),
  },
  {
    id: "dragon-fruit-lemonade",
    categoryId: "sips-matcha",
    name: "Dragon Fruit Lemonade",
    price: "$3.99 / $4.49",
    ingredients: "Chilled house dragon fruit lemonade, Regular or Large.",
    image: "/assets/menu/dragon-fruit-lemonade.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505c2"),
  },
  {
    id: "cinnamon-ice-blended-coffee",
    categoryId: "sips-matcha",
    name: "Cinnamon Ice Blended Coffee",
    price: "$6.99 / $7.99",
    ingredients: "Ice blended coffee with warm cinnamon, Regular or Large.",
    image: "/assets/menu/cinnamon-ice-blended-coffee.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505c6"),
  },
  {
    id: "cacao-ice-blended-coffee",
    categoryId: "sips-matcha",
    name: "Cacao Ice Blended Coffee",
    price: "$6.99 / $7.99",
    ingredients: "Ice blended coffee with rich cacao, Regular or Large.",
    image: "/assets/menu/cacao-ice-blended-coffee.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505ce"),
  },
  {
    id: "pb-protein-ice-blended-coffee",
    categoryId: "sips-matcha",
    name: "Peanut Butter Protein Ice Blended Coffee",
    price: "$6.99 / $7.99",
    ingredients: "Ice blended coffee with peanut butter and protein, Regular or Large.",
    image: "/assets/menu/pb-protein-ice-blended-coffee.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505e0"),
  },
  {
    id: "cold-brew",
    categoryId: "sips-matcha",
    name: "Cold Brew",
    price: "$4.99 / $5.99",
    ingredients: "Smooth chilled cold brew coffee over ice, Regular or Large.",
    image: "/assets/menu/cold-brew.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505ba"),
  },
  {
    id: "cold-brew-cinnamon-foam",
    categoryId: "sips-matcha",
    name: "Cold Brew with Cinnamon Cold Foam",
    price: "$6.99 / $7.99",
    ingredients: "Chilled cold brew topped with cinnamon cold foam, Regular or Large.",
    image: "/assets/menu/cold-brew-cinnamon-foam.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505e8"),
  },
  {
    id: "cold-brew-cacao-foam",
    categoryId: "sips-matcha",
    name: "Cold Brew with Cacao Cold Foam",
    price: "$6.99 / $7.99",
    ingredients: "Chilled cold brew topped with cacao cold foam, Regular or Large.",
    image: "/assets/menu/cold-brew-cacao-foam.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505d4"),
  },
  {
    id: "cold-brew-pb-foam",
    categoryId: "sips-matcha",
    name: "Cold Brew with Peanut Butter Cold Foam",
    price: "$6.99 / $7.99",
    ingredients: "Chilled cold brew topped with peanut butter cold foam, Regular or Large.",
    image: "/assets/menu/cold-brew-pb-foam.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505d8"),
  },
  {
    id: "iced-matcha",
    categoryId: "sips-matcha",
    name: "Iced Matcha",
    price: "$4.99 / $5.99",
    ingredients: "Chilled matcha poured over ice, Regular or Large.",
    image: "/assets/menu/iced-matcha.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505be"),
  },
  {
    id: "iced-strawberry-matcha",
    categoryId: "sips-matcha",
    name: "Iced Strawberry Matcha",
    price: "$6.99 / $7.99",
    ingredients: "Layered iced matcha with real strawberry, Regular or Large.",
    image: "/assets/menu/iced-strawberry-matcha.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505dc"),
  },
  {
    id: "ice-blended-matcha",
    categoryId: "sips-matcha",
    name: "Ice Blended Matcha",
    price: "$6.99 / $7.99",
    ingredients: "Creamy ice blended matcha, Regular or Large.",
    image: "/assets/menu/ice-blended-matcha.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505e4"),
  },
  {
    id: "ice-blended-strawberry-matcha",
    categoryId: "sips-matcha",
    name: "Ice Blended Strawberry Matcha",
    price: "$6.99 / $7.99",
    ingredients: "Ice blended matcha swirled with real strawberry, Regular or Large.",
    image: "/assets/menu/ice-blended-strawberry-matcha.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505b4"),
  },

  // Yogurt & everFuel (5)
  {
    id: "greek-yogurt-bowl",
    categoryId: "yogurt-everfuel",
    name: "Greek Yogurt Bowl",
    price: "$9.99 / $11.49",
    ingredients: "High protein plain nonfat Greek yogurt, gluten free granola, strawberries, bananas, blueberries, and creamy peanut butter.",
    image: "/assets/menu/greek-yogurt-bowl.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506d1.6b217ae3a20762848f6506d0.6b217ae3a20762848f6506cf"),
  },
  {
    id: "everfuel-greek-yogurt-nutella",
    categoryId: "yogurt-everfuel",
    name: "everFuel Greek Yogurt Bowl ft. nutella",
    price: "$9.99 / $10.49",
    ingredients: "High protein plain nonfat Greek yogurt, gluten free granola, strawberries, bananas, and Nutella.",
    image: "/assets/menu/everfuel-greek-yogurt-nutella.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506b0"),
  },
  {
    id: "everfuel-protein-smoothie-nutella",
    categoryId: "yogurt-everfuel",
    name: "everFuel Protein Smoothie ft. nutella",
    price: "$9.99 / $10.99",
    ingredients: "Cacao Wow, frozen strawberries, almond milk, and whey protein, served in a Nutella-drizzled cup.",
    image: "/assets/menu/everfuel-protein-smoothie-nutella.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506b5"),
  },
  {
    id: "everfuel-toast-nutella",
    categoryId: "yogurt-everfuel",
    name: "Strawberry and Banana Toast ft. nutella",
    price: "$6.99",
    ingredients: "Toasted artisan rustic bread, Nutella, gluten free granola, banana, strawberries, and cacao nibs.",
    image: "/assets/menu/everfuel-toast-nutella.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506bd"),
  },
  {
    id: "everfuel-cold-brew-nutella",
    categoryId: "yogurt-everfuel",
    name: "everFuel Ice Blended Cold Brew ft. nutella",
    price: "$8.99 / $10.99",
    ingredients: "Vanilla base, cold brew, almond milk, ice, Nutella, whey protein, and cacao nibs.",
    image: "/assets/menu/everfuel-cold-brew-nutella.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506bb"),
  },

  // Take Me Homes (11)
  {
    id: "acai-pint",
    categoryId: "take-me-homes",
    name: "Acai Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/acai-pint.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650634"),
  },
  {
    id: "pitaya-pint",
    categoryId: "take-me-homes",
    name: "Pitaya Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/pitaya-pint.png",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f65062d"),
  },
  {
    id: "cacao-wow-pint",
    categoryId: "take-me-homes",
    name: "Cacao Wow Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/cacao-wow-pint.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650633"),
  },
  {
    id: "vanilla-pint",
    categoryId: "take-me-homes",
    name: "Vanilla Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/vanilla-pint.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f65062f"),
  },
  {
    id: "blue-majic-pint",
    categoryId: "take-me-homes",
    name: "Blue Majic Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/blue-majic-pint.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650630"),
  },
  {
    id: "coco-love-pint",
    categoryId: "take-me-homes",
    name: "Coco Love Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/coco-love-pint.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650632"),
  },
  {
    id: "mango-pint",
    categoryId: "take-me-homes",
    name: "Mango Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base.",
    image: "/assets/menu/mango-pint.jpg",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f65062e"),
  },
  {
    id: "guava-pint",
    categoryId: "take-me-homes",
    name: "Guava Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base. Available for a limited time.",
    image: "/assets/menu/guava-pint.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f6506a9"),
  },
  {
    id: "ube-pint",
    categoryId: "take-me-homes",
    name: "Ube Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base. Available for a limited time.",
    image: "/assets/menu/ube-pint.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f6506a7"),
  },
  {
    id: "pineapple-pint",
    categoryId: "take-me-homes",
    name: "Pineapple Base Pint",
    price: "$9.99",
    ingredients: "Take home your favorite base. Available for a limited time.",
    image: "/assets/menu/pineapple-pint.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f6506a6"),
  },
  {
    id: "vanilla-everwich",
    categoryId: "take-me-homes",
    name: "Vanilla Everwich",
    price: "$5.49",
    ingredients: "Vanilla base sandwiched between two vegan oatmeal cookies.",
    image: "/assets/menu/vanilla-everwich.webp",
    orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650631"),
  },
].map((item) => ({
  ...item,
  shortPrice: item.price.split("/")[0]?.trim() || item.price,
}));

const MENU_BY_ID = new Map(MENU_ITEMS.map((item) => [item.id, item]));

export const LOCAL_LANDMARK_POOL = [
  {
    url: "/assets/brand/garland-theater-spokane-2016.jpg",
    alt: "Historic Garland Theater marquee and neon facade in Spokane, Washington",
    keywords: ["garland", "movie", "theater", "theatre", "cinema", "film", "north monroe"],
  },
  {
    url: "/assets/brand/spokane-post-street-river-park-square-2021.webp",
    alt: "Downtown Spokane Post Street corridor and River Park Square brick skywalk",
    keywords: [
      "post street",
      "river park",
      "riverfront",
      "downtown",
      "snowfest",
      "carousel",
      "pavilion",
      "clocktower",
      "mall",
    ],
  },
  {
    url: "/assets/brand/palouse-falls-david-lee-2010.jpg",
    alt: "Palouse Falls cascading into the basalt canyon in eastern Washington",
    keywords: ["palouse falls", "palouse", "scablands", "waterfall", "washtucna", "day trip"],
  },
  {
    url: "/blog-img/hanford-reach-dj-cane-2019.webp",
    alt: "The Columbia River curving below the White Bluffs at Hanford Reach",
    keywords: ["richland", "hanford", "reach museum", "columbia river", "tri-cities", "pasco", "kennewick", "fish"],
  },
  {
    url: "/blog-img/campbell-house-kitchen-antony-22-2018.webp",
    alt: "Historic Campbell House kitchen in Spokane's Browne's Addition",
    keywords: ["campbell house", "campbell", "kitchen", "cook", "christmas dinner", "feast", "hosting", "baking"],
  },
  {
    url: "/blog-img/spokane-valley-city-hall-howpper-2018.webp",
    alt: "Spokane Valley City Hall along E. Sprague Avenue",
    keywords: ["spokane valley", "sprague", "balfour", "city hall", "ugly sweater", "shipping", "errand", "party"],
  },
  {
    url: "/blog-img/spokane-fox-balcony-walter-smith-2008.webp",
    alt: "Historic Martin Woldson Theater at The Fox balcony in downtown Spokane",
    keywords: ["fox", "nutcracker", "symphony", "ballet", "orchestra", "concert", "holiday show"],
  },
  {
    url: "/blog-img/spokane-mac-warren-lemay-2023.webp",
    alt: "Northwest Museum of Arts and Culture in Spokane's Browne's Addition",
    keywords: ["mac", "museum", "browne", "art", "gallery", "exhibit", "history"],
  },
  {
    url: "/blog-img/round-lake-d-taylor-2015.webp",
    alt: "Pine trees and shoreline trail at Round Lake State Park in North Idaho",
    keywords: ["round lake", "sandpoint", "lake", "trail", "hike", "walk", "forest", "pine"],
  },
  {
    url: "/blog-img/coeur-dalene-library-antony-22-2018.webp",
    alt: "Coeur d'Alene Public Library overlooking McEuen Park in North Idaho",
    keywords: ["coeur d'alene", "coeur dalene", "cda", "mceuen", "library", "reading"],
  },
  {
    url: "/blog-img/farragut-state-park-entrance-tony-webster.jpg",
    alt: "Timber entrance sign at Farragut State Park near Lake Pend Oreille",
    keywords: ["farragut", "pend oreille", "athol", "state park", "camping", "reset"],
  },
  {
    url: "/blog-img/pullman-main-street-spicypepper999-2023.webp",
    alt: "Historic brick storefronts along Main Street in Pullman, Washington",
    keywords: ["pullman", "wsu", "cougar", "bazaar", "train", "depot"],
  },
  {
    url: "/blog-img/spalding-visitor-center-snow-nps.webp",
    alt: "Snow-dusted grounds at the Nez Perce National Historical Park visitor center in Spalding",
    keywords: ["spalding", "nez perce", "snow", "ski", "winter", "sled", "december", "cold"],
  },
  {
    url: "/blog-img/coolin-leonard-paul-store-pecky-cox-2020.webp",
    alt: "Historic Leonard Paul Store in Coolin near Priest Lake, Idaho",
    keywords: ["coolin", "priest lake", "north idaho", "cabin", "general store"],
  },
  {
    url: "/blog-img/walla-walla-kirkman-house-phbludwig.webp",
    alt: "Historic Victorian Kirkman House Museum in Walla Walla, Washington",
    keywords: ["walla walla", "kirkman", "victorian", "historic home"],
  },
  {
    url: "/blog-img/kootenai-refuge-carlene-hardt-2023.webp",
    alt: "Wetland marsh and mountain ridge at Kootenai National Wildlife Refuge",
    keywords: ["kootenai", "refuge", "bird", "wildlife", "bonners ferry", "wetland"],
  },
  {
    url: "/blog-img/grand-coulee-visitor-center-steven-pavlov-2016.webp",
    alt: "Grand Coulee Dam Visitor Arrival Center in central Washington",
    keywords: ["grand coulee", "coulee", "dam", "laser"],
  },
  {
    url: "/blog-img/wallace-railroad-depot-warren-lemay-2023.jpg",
    alt: "Historic Northern Pacific Railroad Depot in Wallace, Idaho",
    keywords: ["wallace", "silver valley", "railroad", "mining"],
  },
  {
    url: "/blog-img/ritzville-carnegie-library-carol-highsmith-2018.jpg",
    alt: "Historic Ritzville Carnegie Library in eastern Washington",
    keywords: ["ritzville", "carnegie", "wheat", "small town"],
  },
  {
    url: "/blog-img/fort-sherman-chapel-carol-highsmith.jpg",
    alt: "Historic Fort Sherman Chapel in Coeur d'Alene, Idaho",
    keywords: ["fort sherman", "chapel", "lakefront"],
  },
  {
    url: "/blog-img/fort-spokane-day-use-nps.jpg",
    alt: "Fort Spokane day-use area overlooking Lake Roosevelt",
    keywords: ["fort spokane", "lake roosevelt", "roosevelt", "spokane river"],
  },
];

const UPSTREAM_TO_LOCAL_ASSET = {
  "/blog-img/garland-theater-spokane-2016.jpg": "/assets/brand/garland-theater-spokane-2016.jpg",
  "/blog-img/spokane-post-street-river-park-square-2021.webp":
    "/assets/brand/spokane-post-street-river-park-square-2021.webp",
  "/blog-img/palouse-falls-david-lee-2010.jpg": "/assets/brand/palouse-falls-david-lee-2010.jpg",
};

const LANDMARK_BY_URL = new Map(LOCAL_LANDMARK_POOL.map((entry) => [entry.url, entry]));

const BAD_STOCK_TOKENS = [
  "storefront-grand-opening",
  "everbowl-food-truck",
  "everbowl-crew-truck",
  "everbowl-team",
  "ocean-splash",
  "beach-cruiser",
  "sunset-surfers",
  "surf-session",
  "beach-sprint",
];

const AI_BANNED_FILENAMES = [
  "9a971840-0b65-4f07-ab00-54336a4f0f74.jpg",
  "b5c5a817-5e1e-4b3f-b7c3-61c677f0a7bb.jpg",
  "b52051c7-b0fd-466d-a0e3-45d75298d6fa.jpg",
  "ee557844-fb66-41b2-8d32-c78a539eb48b.jpg",
  "a0f7344d-7ab1-4371-a11e-ba41e440b4dd.jpg",
];

const FULL_BLEED_BRAND_PHOTOS = new Set([
  "bowls-together",
  "two-parfait-cups",
  "topping-bar-build",
  "building-a-bowl",
  "pb-drizzle-pour",
  "smoothies-and-sips",
  "toast-stylized",
  "everbowl-stylized",
  "full-moon-stylized",
  "sip-toast-combo",
]);

const CONTAIN_SINGLE_PRODUCT_FILENAMES = new Set([
  "nutty-butty.jpg",
  "full-moon.jpg",
  "everbowl.jpg",
  "pb-everbowl.jpg",
  "blue-lagoon.jpg",
  "berry-boost.jpg",
  "mango-majic.jpg",
  "pitayum.jpg",
  "perfect-date.jpg",
  "pitaya-paradise.jpg",
  "pb-cacao-dream.jpg",
  "nanaberry-bliss.jpg",
  "glow-up.jpg",
  "evergreen.jpg",
  "classic-avocado-toast.jpg",
  "bruschetta-avocado-toast.jpg",
  "nutella-banana-toast.jpg",
  "whatever-toast.jpg",
  "cold-brew.jpg",
  "cold-brew-cinnamon-foam.jpg",
  "cold-brew-cacao-foam.jpg",
  "cold-brew-pb-foam.jpg",
  "cinnamon-ice-blended-coffee.jpg",
  "cacao-ice-blended-coffee.jpg",
  "pb-protein-ice-blended-coffee.jpg",
  "iced-matcha.jpg",
  "iced-strawberry-matcha.jpg",
  "ice-blended-matcha.jpg",
  "ice-blended-strawberry-matcha.jpg",
  "oats-whatever-bowl.jpg",
  "chia-pudding-whatever-bowl.jpg",
  "large-whatever-bowl.jpg",
  "regular-whatever-bowl.jpg",
  "whatever-bowl.jpg",
  "kids-bowl.jpg",
  "whatever-smoothie.jpg",
  "vanilla-everwich.jpg",
  "cacao-everwich.jpg",
  "dragon-fruit-lemonade.jpg",
  "strawberry-lemonade.jpg",
  "bacon-egg-cheddar-melt.jpg",
  "pesto-egg-provolone-melt.jpg",
  "chicken-pesto-provolone-melt.jpg",
  "chicken-chipotle-cheddar-melt.jpg",
  "greek-yogurt-bowl.jpg",
]);

export function detectJournalImageFit(url) {
  if (!url) return "cover";
  const lower = String(url).trim().toLowerCase().split("?")[0];
  const filename = lower.split("/").pop() ?? "";
  const stem = filename.replace(/\.[a-z0-9]+$/i, "");

  if (lower.startsWith("/blog-img/duo-") || lower.includes("/blog-img/duo-")) {
    return "contain";
  }
  if (lower.includes("/assets/menu/")) {
    return "contain";
  }
  if (lower.includes("/new/assets/brand/")) {
    return FULL_BLEED_BRAND_PHOTOS.has(stem) ? "cover" : "contain";
  }
  if (lower.includes("/blog-img/")) {
    if (
      CONTAIN_SINGLE_PRODUCT_FILENAMES.has(filename) ||
      /-base-pint\.(?:jpg|webp|png)$/i.test(filename)
    ) {
      return "contain";
    }
  }
  return "cover";
}

function toPairedItem(item) {
  return {
    id: item.id,
    name: item.name,
    shortPrice: item.shortPrice,
    price: item.price,
    ingredients: item.ingredients,
    image: item.image,
    orderUrl: item.orderUrl,
  };
}

function normalizeForMatch(input) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function hashSlug(slug) {
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i += 1) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function normalizeCandidatePhotoUrl(rawUrl) {
  let trimmed = rawUrl.trim();
  if (trimmed.startsWith("https://everbowlspokane.com/")) {
    trimmed = trimmed.slice("https://everbowlspokane.com".length);
  } else if (trimmed.startsWith("https://www.everbowlspokane.com/")) {
    trimmed = trimmed.slice("https://www.everbowlspokane.com".length);
  }
  return UPSTREAM_TO_LOCAL_ASSET[trimmed] ?? trimmed;
}

export function isFoodOrBlockedImage(url) {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;

  const normalized = normalizeCandidatePhotoUrl(trimmed);
  let pathname;
  let hostname = "";
  try {
    if (normalized.startsWith("/")) {
      pathname = normalized.toLowerCase();
    } else {
      const parsed = new URL(normalized, UPSTREAM_ORIGIN);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return true;
      }
      hostname = parsed.hostname.toLowerCase();
      pathname = parsed.pathname.toLowerCase();
    }
  } catch {
    return true;
  }

  if (hostname.includes("cloudfront.net")) {
    return true;
  }

  const filename = pathname.split("/").pop() ?? "";
  if (!filename) return true;

  if (AI_BANNED_FILENAMES.some((banned) => filename === banned.toLowerCase())) {
    return true;
  }

  if (BAD_STOCK_TOKENS.some((token) => filename.includes(token))) {
    return true;
  }

  return false;
}

export function resolveLocalJournalPhoto(
  rawUrl,
  rawAlt,
  title,
  slug,
  excerpt,
  category,
  usedImages,
) {
  const normalizedRaw = rawUrl ? normalizeCandidatePhotoUrl(rawUrl) : "";
  if (
    normalizedRaw &&
    normalizedRaw.startsWith("/") &&
    !isFoodOrBlockedImage(normalizedRaw) &&
    (!usedImages || !usedImages.has(normalizedRaw))
  ) {
    usedImages?.add(normalizedRaw);
    const curated = LANDMARK_BY_URL.get(normalizedRaw);
    return {
      image: normalizedRaw,
      imageAlt: (rawAlt && rawAlt.trim()) || curated?.alt || title,
      imageFit: detectJournalImageFit(normalizedRaw),
    };
  }

  const haystack = normalizeForMatch(`${title} ${slug.replace(/-/g, " ")} ${excerpt} ${category}`);

  const scored = LOCAL_LANDMARK_POOL.map((landmark, index) => {
    let score = 0;
    for (const kw of landmark.keywords) {
      if (haystack.includes(normalizeForMatch(kw))) {
        score += kw.includes(" ") ? 4 : 2;
      }
    }
    return { landmark, score, index };
  }).filter((entry) => entry.score > 0);

  scored.sort((a, b) => b.score - a.score || a.index - b.index);

  for (const entry of scored) {
    if (!usedImages || !usedImages.has(entry.landmark.url)) {
      usedImages?.add(entry.landmark.url);
      return {
        image: entry.landmark.url,
        imageAlt: entry.landmark.alt,
        imageFit: detectJournalImageFit(entry.landmark.url),
      };
    }
  }

  const startIdx = hashSlug(slug || title) % LOCAL_LANDMARK_POOL.length;
  for (let offset = 0; offset < LOCAL_LANDMARK_POOL.length; offset += 1) {
    const candidate = LOCAL_LANDMARK_POOL[(startIdx + offset) % LOCAL_LANDMARK_POOL.length];
    if (!usedImages || !usedImages.has(candidate.url)) {
      usedImages?.add(candidate.url);
      return {
        image: candidate.url,
        imageAlt: candidate.alt,
        imageFit: detectJournalImageFit(candidate.url),
      };
    }
  }

  const fallback = LOCAL_LANDMARK_POOL[startIdx];
  return {
    image: fallback.url,
    imageAlt: fallback.alt,
    imageFit: detectJournalImageFit(fallback.url),
  };
}

const SLUG_TOKEN_TO_ITEM_ID = {
  "everbowl": "everbowl",
  "pb-everbowl": "pb-everbowl",
  "berry-boost": "berry-boost",
  "blue-lagoon": "blue-lagoon",
  "pitayum": "pitayum",
  "mango-majic": "mango-majic",
  "full-moon": "full-moon",
  "nutty-butty": "nutty-butty",
  "perfect-date": "perfect-date",
  "regular-whatever-bowl": "regular-whatever-bowl",
  "whatever-bowl": "regular-whatever-bowl",
  "large-whatever-bowl": "large-whatever-bowl",
  "kids-bowl": "kids-bowl",
  "chia-pudding-whatever-bowl": "chia-pudding-whatever-bowl",
  "oats-whatever-bowl": "oats-whatever-bowl",
  "nanaberry-bliss": "nanaberry-bliss",
  "pb-cacao-dream": "pb-cacao-dream",
  "pitaya-paradise": "pitaya-paradise",
  "glow-up": "glow-up",
  "evergreen": "evergreen",
  "whatever-smoothie": "whatever-smoothie",
  "bacon-egg-cheddar-melt": "bacon-egg-cheddar-melt",
  "pesto-egg-provolone-melt": "pesto-egg-provolone-melt",
  "chicken-pesto-provolone-melt": "chicken-pesto-provolone-melt",
  "chicken-chipotle-cheddar-melt": "chicken-chipotle-cheddar-melt",
  "classic-avocado-toast": "classic-avocado-toast",
  "bruschetta-avocado-toast": "bruschetta-avocado-toast",
  "nutella-banana-toast": "nutella-banana-toast",
  "whatever-toast": "whatever-toast",
  "strawberry-lemonade": "strawberry-lemonade",
  "dragon-fruit-lemonade": "dragon-fruit-lemonade",
  "cinnamon-ice-blended-coffee": "cinnamon-ice-blended-coffee",
  "cacao-ice-blended-coffee": "cacao-ice-blended-coffee",
  "pb-protein-ice-blended-coffee": "pb-protein-ice-blended-coffee",
  "peanut-butter-protein-ice-blended-coffee": "pb-protein-ice-blended-coffee",
  "cold-brew": "cold-brew",
  "cold-brew-cinnamon-foam": "cold-brew-cinnamon-foam",
  "cold-brew-cacao-foam": "cold-brew-cacao-foam",
  "cold-brew-pb-foam": "cold-brew-pb-foam",
  "iced-matcha": "iced-matcha",
  "iced-strawberry-matcha": "iced-strawberry-matcha",
  "ice-blended-matcha": "ice-blended-matcha",
  "ice-blended-strawberry-matcha": "ice-blended-strawberry-matcha",
  "greek-yogurt-bowl": "greek-yogurt-bowl",
  "everfuel-greek-yogurt-nutella": "everfuel-greek-yogurt-nutella",
  "everfuel-protein-smoothie-nutella": "everfuel-protein-smoothie-nutella",
  "everfuel-toast-nutella": "everfuel-toast-nutella",
  "everfuel-cold-brew-nutella": "everfuel-cold-brew-nutella",
  "acai-pint": "acai-pint",
  "acai-base-pint": "acai-pint",
  "pitaya-pint": "pitaya-pint",
  "pitaya-base-pint": "pitaya-pint",
  "cacao-wow-pint": "cacao-wow-pint",
  "cacao-wow-base-pint": "cacao-wow-pint",
  "vanilla-pint": "vanilla-pint",
  "vanilla-base-pint": "vanilla-pint",
  "blue-majic-pint": "blue-majic-pint",
  "blue-majic-base-pint": "blue-majic-pint",
  "coco-love-pint": "coco-love-pint",
  "coco-love-base-pint": "coco-love-pint",
  "mango-pint": "mango-pint",
  "mango-base-pint": "mango-pint",
  "guava-pint": "guava-pint",
  "guava-base-pint": "guava-pint",
  "ube-pint": "ube-pint",
  "ube-base-pint": "ube-pint",
  "pineapple-pint": "pineapple-pint",
  "pineapple-base-pint": "pineapple-pint",
  "vanilla-everwich": "vanilla-everwich",
  "cacao-everwich": "vanilla-everwich",
};

const PHRASE_MATCH_RULES = (() => {
  const rules = [];

  for (const item of MENU_ITEMS) {
    if (item.id === "everbowl" || item.id === "evergreen") continue;
    const norm = normalizeForMatch(item.name);
    if (norm) {
      rules.push({ itemId: item.id, normalizedPhrase: norm });
    }
    if (norm.endsWith(" ft nutella")) {
      rules.push({
        itemId: item.id,
        normalizedPhrase: norm.replace(/ ft nutella$/, "").trim(),
      });
    }
    if (norm.endsWith(" base pint")) {
      rules.push({
        itemId: item.id,
        normalizedPhrase: norm.replace(/ base pint$/, " pint").trim(),
      });
    }
  }

  rules.push(
    { itemId: "regular-whatever-bowl", normalizedPhrase: "whatever bowl" },
    { itemId: "regular-whatever-bowl", normalizedPhrase: "whatever bowls" },
    { itemId: "oats-whatever-bowl", normalizedPhrase: "hot oats" },
    { itemId: "oats-whatever-bowl", normalizedPhrase: "overnight oats" },
    { itemId: "chia-pudding-whatever-bowl", normalizedPhrase: "chia pudding bowl" },
    { itemId: "pb-protein-ice-blended-coffee", normalizedPhrase: "pb protein ice blended coffee" },
    { itemId: "cold-brew-pb-foam", normalizedPhrase: "cold brew with pb cold foam" },
    { itemId: "cold-brew-pb-foam", normalizedPhrase: "cold brew w pb cold foam" },
    { itemId: "cold-brew-pb-foam", normalizedPhrase: "cold brew pb cold foam" },
    { itemId: "cold-brew-cinnamon-foam", normalizedPhrase: "cold brew w cinnamon cold foam" },
    { itemId: "cold-brew-cinnamon-foam", normalizedPhrase: "cold brew cinnamon cold foam" },
    { itemId: "cold-brew-cacao-foam", normalizedPhrase: "cold brew w cacao cold foam" },
    { itemId: "cold-brew-cacao-foam", normalizedPhrase: "cold brew cacao cold foam" },
    { itemId: "everfuel-cold-brew-nutella", normalizedPhrase: "ice blended cold brew" },
    { itemId: "everbowl", normalizedPhrase: "signature everbowl" },
    { itemId: "everbowl", normalizedPhrase: "classic everbowl" },
    { itemId: "everbowl", normalizedPhrase: "everbowl acai bowl" },
    { itemId: "everbowl", normalizedPhrase: "everbowl bowl" },
    { itemId: "evergreen", normalizedPhrase: "evergreen smoothie" },
  );

  rules.sort((a, b) => b.normalizedPhrase.length - a.normalizedPhrase.length);
  return rules;
})();

function extractItemIdsFromRawImageUrl(rawUrl) {
  if (!rawUrl) return [];
  let pathname;
  try {
    pathname = rawUrl.startsWith("/")
      ? rawUrl.toLowerCase()
      : new URL(rawUrl, UPSTREAM_ORIGIN).pathname.toLowerCase();
  } catch {
    return [];
  }

  const filename = pathname.split("/").pop() ?? "";
  if (!filename) return [];

  const stem = filename.replace(/\.[a-z0-9]+$/i, "");
  const segments = stem.startsWith("duo-") ? stem.slice(4).split("--") : [stem];

  const found = [];
  for (const segment of segments) {
    const clean = segment.replace(/-stylized$/, "").trim();
    const mapped = SLUG_TOKEN_TO_ITEM_ID[clean];
    if (mapped && MENU_BY_ID.has(mapped) && !found.includes(mapped)) {
      found.push(mapped);
    }
  }
  return found;
}

function matchItemIdsInText(text) {
  if (!text) return [];
  const norm = ` ${normalizeForMatch(text)} `;
  if (norm.trim().length === 0) return [];

  const found = [];
  let remaining = norm;

  for (const rule of PHRASE_MATCH_RULES) {
    const needle = ` ${rule.normalizedPhrase} `;
    if (remaining.includes(needle)) {
      if (!found.includes(rule.itemId)) {
        found.push(rule.itemId);
      }
      remaining = remaining.split(needle).join("   ");
    }
  }

  return found;
}

export function findMenuItemByLinkText(text) {
  const norm = normalizeForMatch(text);
  if (!norm || norm === "menu" || norm.includes("spokane") || norm.includes("valley")) {
    return null;
  }

  if (
    norm === "everbowl" ||
    norm === "the everbowl" ||
    norm === "everbowl bowl" ||
    norm === "signature everbowl"
  ) {
    const classic = MENU_BY_ID.get("everbowl");
    return classic ? toPairedItem(classic) : null;
  }

  if (norm === "evergreen" || norm === "evergreen smoothie") {
    const item = MENU_BY_ID.get("evergreen");
    return item ? toPairedItem(item) : null;
  }

  const strippedSuffix = norm.replace(/\s+(?:smoothie|bowl|toast|melt|drink|cup)$/i, "").trim();
  for (const item of MENU_ITEMS) {
    if (item.id === "everbowl" || item.id === "evergreen") continue;
    const itemNorm = normalizeForMatch(item.name);
    if (norm === itemNorm || strippedSuffix === itemNorm) {
      return toPairedItem(item);
    }
  }

  const matchedIds = matchItemIdsInText(text);
  if (matchedIds.length > 0) {
    const item = MENU_BY_ID.get(matchedIds[0]);
    return item ? toPairedItem(item) : null;
  }

  return null;
}

function getCategoryFallbackPool(category, text) {
  const norm = normalizeForMatch(`${category} ${text}`);

  if (/\b(?:family|kid|kids|children|school|zoo|aquarium|museum)\b/.test(norm)) {
    return ["kids-bowl", "nanaberry-bliss", "everbowl", "nutella-banana-toast", "pitaya-paradise", "pb-everbowl"];
  }
  if (/\b(?:coffee|morning|breakfast|early|commute|errand|mail|shipping)\b/.test(norm)) {
    return [
      "bacon-egg-cheddar-melt",
      "classic-avocado-toast",
      "cold-brew-cinnamon-foam",
      "oats-whatever-bowl",
      "iced-matcha",
      "pb-everbowl",
    ];
  }
  if (/\b(?:trail|hike|park|lake|outdoors|run|walk|bike|river|falls|refuge)\b/.test(norm)) {
    return [
      "pb-everbowl",
      "berry-boost",
      "cold-brew-pb-foam",
      "bacon-egg-cheddar-melt",
      "blue-lagoon",
      "everfuel-greek-yogurt-nutella",
    ];
  }
  if (/\b(?:holiday|christmas|party|movie|dinner|evening|winter|snow|dessert)\b/.test(norm)) {
    return [
      "acai-pint",
      "vanilla-everwich",
      "nutty-butty",
      "full-moon",
      "iced-strawberry-matcha",
      "cacao-ice-blended-coffee",
    ];
  }
  return [
    "everbowl",
    "pb-everbowl",
    "blue-lagoon",
    "nutty-butty",
    "pitaya-paradise",
    "classic-avocado-toast",
    "bacon-egg-cheddar-melt",
    "iced-strawberry-matcha",
  ];
}

export function extractPairedMenuItems(sources, maxItems = 2) {
  const targetMax = Math.max(2, maxItems);
  const pickedIds = [];

  const pushUnique = (id) => {
    if (pickedIds.length >= targetMax) return;
    if (MENU_BY_ID.has(id) && !pickedIds.includes(id)) {
      pickedIds.push(id);
    }
  };

  for (const id of extractItemIdsFromRawImageUrl(sources.rawImage)) {
    pushUnique(id);
  }

  const sanitizedAlt = (sources.rawImageAlt ?? "").replace(/from\s+everbowl\s+spokane(?:\s+valley)?/gi, "");
  for (const textChunk of [sanitizedAlt, sources.title, sources.excerpt, sources.bodyText ?? ""]) {
    if (pickedIds.length >= targetMax) break;
    for (const id of matchItemIdsInText(textChunk)) {
      pushUnique(id);
    }
  }

  if (pickedIds.length < 2) {
    const pool = getCategoryFallbackPool(sources.category, `${sources.title} ${sources.excerpt}`);
    const startIdx = hashSlug(sources.slug || sources.title) % pool.length;
    for (let offset = 0; offset < pool.length && pickedIds.length < 2; offset += 1) {
      pushUnique(pool[(startIdx + offset) % pool.length]);
    }
  }

  return pickedIds
    .map((id) => MENU_BY_ID.get(id))
    .filter(Boolean)
    .map(toPairedItem);
}

function escapeRegexLiteral(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildInlinePatternFromPhrase(phrase) {
  const escaped = escapeRegexLiteral(phrase)
    .replace(/\s+/g, "\\s+")
    .replace(/&/g, "(?:&|and)")
    .replace(/acai/gi, "a[cç]a[ií]");
  return `\\b${escaped}\\b`;
}

const INLINE_INJECTION_RULES = (() => {
  const rules = [];
  const addRule = (item, pattern, lengthHint) => {
    rules.push({
      item,
      regex: new RegExp(pattern, "i"),
      lengthHint,
    });
  };

  for (const item of MENU_ITEMS) {
    if (item.id === "everbowl" || item.id === "evergreen") continue;

    addRule(item, buildInlinePatternFromPhrase(item.name), item.name.length);

    if (item.name.endsWith(" ft. nutella")) {
      const base = item.name.slice(0, -" ft. nutella".length).trim();
      addRule(item, buildInlinePatternFromPhrase(base), base.length);
    }

    if (item.name.endsWith(" Base Pint")) {
      const short = item.name.replace(/ Base Pint$/, " Pint");
      addRule(item, buildInlinePatternFromPhrase(short), short.length);
    }
  }

  const extraAliases = [
    { id: "regular-whatever-bowl", phrase: "Whatever Bowl" },
    { id: "everfuel-cold-brew-nutella", phrase: "Ice Blended Cold Brew" },
    { id: "pb-protein-ice-blended-coffee", phrase: "PB Protein Ice Blended Coffee" },
    { id: "cold-brew-pb-foam", phrase: "Cold Brew + PB Cold Foam" },
    { id: "cold-brew-cinnamon-foam", phrase: "Cold Brew + Cinnamon Cold Foam" },
    { id: "cold-brew-cacao-foam", phrase: "Cold Brew + Cacao Cold Foam" },
    { id: "everbowl", phrase: "signature Everbowl" },
    { id: "everbowl", phrase: "Everbowl bowl" },
    { id: "everbowl", phrase: "Everbowl acai bowl" },
    { id: "evergreen", phrase: "Evergreen smoothie" },
  ];

  for (const alias of extraAliases) {
    const item = MENU_BY_ID.get(alias.id);
    if (item) {
      addRule(item, buildInlinePatternFromPhrase(alias.phrase), alias.phrase.length);
    }
  }

  rules.sort((a, b) => b.lengthHint - a.lengthHint);
  return rules;
})();

const MAX_INJECTED_INLINE_LINKS = 8;

function injectIntoParts(parts, linkedIds, linkedItems) {
  let nextParts = parts;

  for (const rule of INLINE_INJECTION_RULES) {
    if (linkedItems.length >= MAX_INJECTED_INLINE_LINKS) break;
    if (linkedIds.has(rule.item.id)) continue;

    let matchedThisRule = false;
    const updated = [];

    for (const part of nextParts) {
      if (matchedThisRule || part.type !== "text") {
        updated.push(part);
        continue;
      }

      const match = rule.regex.exec(part.text);
      if (!match || match.index === undefined) {
        updated.push(part);
        continue;
      }

      const start = match.index;
      const matchedText = match[0];
      const end = start + matchedText.length;

      if (start > 0) {
        updated.push({ type: "text", text: part.text.slice(0, start) });
      }
      updated.push({
        type: "link",
        text: matchedText,
        href: rule.item.orderUrl,
        isOrderLink: true,
      });
      if (end < part.text.length) {
        updated.push({ type: "text", text: part.text.slice(end) });
      }

      matchedThisRule = true;
      linkedIds.add(rule.item.id);
      linkedItems.push(toPairedItem(rule.item));
    }

    nextParts = updated;
  }

  return nextParts;
}

export function injectInlineOrderLinks(blocks) {
  const linkedIds = new Set();
  const linkedItems = [];

  const recordExistingOrderLinks = (parts) => {
    for (const part of parts) {
      if (part.type !== "link" || !part.isOrderLink) continue;
      const byUrl = MENU_ITEMS.find((item) => item.orderUrl === part.href);
      const matched = byUrl ? toPairedItem(byUrl) : findMenuItemByLinkText(part.text);
      if (matched && !linkedIds.has(matched.id)) {
        linkedIds.add(matched.id);
        linkedItems.push(matched);
      }
    }
  };

  for (const block of blocks) {
    if (block.type === "paragraph") {
      recordExistingOrderLinks(block.parts);
    } else if (block.type === "list") {
      for (const itemParts of block.items) {
        recordExistingOrderLinks(itemParts);
      }
    }
  }

  const enrichedBlocks = blocks.map((block) => {
    if (block.type === "paragraph") {
      return {
        ...block,
        parts: injectIntoParts(block.parts, linkedIds, linkedItems),
      };
    }
    if (block.type === "list") {
      return {
        ...block,
        items: block.items.map((itemParts) => injectIntoParts(itemParts, linkedIds, linkedItems)),
      };
    }
    return block;
  });

  return {
    blocks: enrichedBlocks,
    linkedItems,
  };
}

// --- HTML-to-Blocks Parser (ported from journal.server.ts) ---

const NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "\u2019",
  lsquo: "\u2018",
  rdquo: "\u201d",
  ldquo: "\u201c",
  mdash: "\u2014",
  ndash: "\u2013",
  hellip: "\u2026",
  copy: "\u00a9",
  reg: "\u00ae",
  trade: "\u2122",
  aacute: "\u00e1",
  ccedil: "\u00e7",
  eacute: "\u00e9",
  iacute: "\u00ed",
  ntilde: "\u00f1",
  oacute: "\u00f3",
  uacute: "\u00fa",
  Aacute: "\u00c1",
  Ccedil: "\u00c7",
  Eacute: "\u00c9",
  Iacute: "\u00cd",
  Ntilde: "\u00d1",
  Oacute: "\u00d3",
  Uacute: "\u00da",
  rarr: "\u2192",
  middot: "\u00b7",
};

export function decodeHtmlEntities(input) {
  return String(input).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (full, entity) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const code = Number.parseInt(entity.slice(2), 16);
      if (Number.isFinite(code) && code >= 0 && code <= 0x10ffff) {
        return String.fromCodePoint(code);
      }
      return full;
    }
    if (entity.startsWith("#")) {
      const code = Number.parseInt(entity.slice(1), 10);
      if (Number.isFinite(code) && code >= 0 && code <= 0x10ffff) {
        return String.fromCodePoint(code);
      }
      return full;
    }
    return NAMED_ENTITIES[entity] ?? full;
  });
}

function stripTags(html) {
  const withoutTags = html.replace(/<[^>]+>/g, " ");
  return decodeHtmlEntities(withoutTags).replace(/\s+/g, " ").trim();
}

function extractAttr(tag, attrName) {
  const regex = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i");
  const match = tag.match(regex);
  if (!match) return null;
  return decodeHtmlEntities((match[1] ?? match[2] ?? "").trim());
}

const UPSTREAM_MENU_HASHES = new Set([
  "#menu",
  "#smoothies",
  "#bowls",
  "#toast",
  "#melts",
  "#sips",
  "#yogurt",
  "#pints",
  "#take-me-homes",
]);

function isUpstreamMenuHashHref(rawHref) {
  if (!rawHref) return false;
  const decoded = decodeHtmlEntities(rawHref).trim();
  if (!decoded || decoded.startsWith("#")) return false;
  try {
    const url = new URL(decoded, UPSTREAM_ORIGIN);
    const host = url.hostname.toLowerCase();
    if (host !== "everbowlspokane.com" && host !== "www.everbowlspokane.com") {
      return false;
    }
    if (url.pathname !== "/" && url.pathname !== "") {
      return false;
    }
    return UPSTREAM_MENU_HASHES.has(url.hash.toLowerCase());
  } catch {
    return false;
  }
}

export function sanitizeArticleHref(rawHref) {
  if (!rawHref) return null;
  const decoded = decodeHtmlEntities(rawHref).trim();
  if (!decoded || decoded.startsWith("#")) return null;

  try {
    const url = new URL(decoded, UPSTREAM_ORIGIN);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    const host = url.hostname.toLowerCase();
    if (host === "everbowlspokane.com" || host === "www.everbowlspokane.com") {
      const path = url.pathname;
      const hash = url.hash.toLowerCase();

      if (path === "/" || path === "") {
        if (hash === "#order") return INCENTIVIO_MENU_URL;
        if (hash === "#location" || hash === "#find-us") return "/#find-us";
        if (hash === "#catering") return "/#catering";
        if (UPSTREAM_MENU_HASHES.has(hash)) {
          return "/#menu";
        }
        return "/";
      }

      if (path === "/blog" || path === "/blog/") {
        return "/journal";
      }

      const blogMatch = path.match(/^\/blog\/([a-z0-9-]+)(?:\.html)?\/?$/i);
      if (blogMatch) {
        const slug = blogMatch[1].toLowerCase();
        if (slug === "index") return "/journal";
        return `/journal/${slug}`;
      }
    }

    return url.toString();
  } catch {
    return null;
  }
}

function parseInlineParts(html) {
  const parts = [];
  const tokenRegex = /(<a\b[^>]*>[\s\S]*?<\/a>|<strong\b[^>]*>[\s\S]*?<\/strong>|<b\b[^>]*>[\s\S]*?<\/b>)/gi;

  let lastIndex = 0;
  for (const match of html.matchAll(tokenRegex)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      const plain = decodeHtmlEntities(html.slice(lastIndex, index).replace(/<[^>]+>/g, ""));
      if (plain.trim().length > 0 || (parts.length > 0 && plain.includes(" "))) {
        parts.push({ type: "text", text: plain.replace(/\s+/g, " ") });
      }
    }

    const token = match[0];
    if (token.toLowerCase().startsWith("<a")) {
      const openTagEnd = token.indexOf(">");
      const openTag = openTagEnd >= 0 ? token.slice(0, openTagEnd + 1) : token;
      const inner = openTagEnd >= 0 ? token.slice(openTagEnd + 1).replace(/<\/a>$/i, "") : "";
      const text = stripTags(inner);
      const rawHref = extractAttr(openTag, "href");
      if (text) {
        const matchedItem = isUpstreamMenuHashHref(rawHref)
          ? findMenuItemByLinkText(text)
          : null;
        if (matchedItem) {
          parts.push({
            type: "link",
            text,
            href: matchedItem.orderUrl,
            isOrderLink: true,
          });
        } else {
          const href = sanitizeArticleHref(rawHref);
          if (href) {
            parts.push({ type: "link", text, href });
          } else {
            parts.push({ type: "text", text });
          }
        }
      }
    } else {
      const inner = token
        .replace(/^<(?:strong|b)\b[^>]*>/i, "")
        .replace(/<\/(?:strong|b)>$/i, "");
      const text = stripTags(inner);
      if (text) {
        parts.push({ type: "strong", text });
      }
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < html.length) {
    const tail = decodeHtmlEntities(html.slice(lastIndex).replace(/<[^>]+>/g, "")).replace(/\s+/g, " ");
    if (tail.trim().length > 0) {
      parts.push({ type: "text", text: tail });
    }
  }

  return parts
    .map((part, idx) => {
      if (part.type !== "text") return part;
      let text = part.text;
      if (idx === 0) text = text.replace(/^\s+/, "");
      if (idx === parts.length - 1) text = text.replace(/\s+$/, "");
      return { ...part, text };
    })
    .filter((part) => part.text.length > 0);
}

function parseArticleBodyBlocks(articleHtml) {
  const blocks = [];
  const blockRegex =
    /<(h2|h3|ul|ol|blockquote)\b[^>]*>([\s\S]*?)<\/\1>|<div\b[^>]*class\s*=\s*(?:"[^"]*\bcallout\b[^"]*"|'[^']*\bcallout\b[^']*')[^>]*>([\s\S]*?)<\/div>|<p\b([^>]*)>([\s\S]*?)<\/p>/gi;

  for (const match of articleHtml.matchAll(blockRegex)) {
    const tag = match[1]?.toLowerCase();
    if (tag === "h2" || tag === "h3") {
      const text = stripTags(match[2] ?? "");
      if (text) {
        blocks.push({ type: "heading", level: tag === "h3" ? 3 : 2, text });
      }
      continue;
    }

    if (tag === "ul" || tag === "ol") {
      const items = [];
      for (const liMatch of (match[2] ?? "").matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
        const parts = parseInlineParts(liMatch[1] ?? "");
        if (parts.length > 0) items.push(parts);
      }
      if (items.length > 0) {
        blocks.push({ type: "list", items });
      }
      continue;
    }

    if (tag === "blockquote") {
      const quoteText = stripTags(match[2] ?? "");
      if (quoteText) {
        blocks.push({ type: "paragraph", parts: [{ type: "strong", text: quoteText }] });
      }
      continue;
    }

    if (match[3] !== undefined) {
      const calloutHtml = match[3];
      const calloutTitleMatch = calloutHtml.match(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/i);
      const calloutBodyMatch = calloutHtml.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
      const calloutLinkMatch = calloutHtml.match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
      const calloutTitle = calloutTitleMatch
        ? stripTags(calloutTitleMatch[1])
        : "Refuel at Everbowl Spokane Valley";
      const calloutBody = calloutBodyMatch ? stripTags(calloutBodyMatch[1]) : "";
      const rawHref = calloutLinkMatch ? extractAttr(`<a ${calloutLinkMatch[1]}>`, "href") : null;
      const ctaHref = sanitizeArticleHref(rawHref) || INCENTIVIO_MENU_URL;
      const ctaLabel =
        (calloutLinkMatch ? stripTags(calloutLinkMatch[2]) : "") || "Order online";
      if (calloutTitle || calloutBody) {
        blocks.push({
          type: "callout",
          title: calloutTitle,
          body: calloutBody,
          ctaLabel: ctaLabel.replace(/\s*\u2192\s*$/, "").trim() || "Order online",
          ctaHref,
        });
      }
      continue;
    }

    const pAttrs = match[4] ?? "";
    const pInner = match[5] ?? "";
    if (/\bclass\s*=\s*(?:"[^"]*\bdisclaimer\b[^"]*"|'[^']*\bdisclaimer\b[^']*')/i.test(pAttrs)) {
      const text = stripTags(pInner);
      if (text) blocks.push({ type: "disclaimer", text });
      continue;
    }

    const trimmedInner = pInner.trim();
    const smallOnlyMatch = trimmedInner.match(/^<small\b[^>]*>([\s\S]*?)<\/small>$/i);
    if (smallOnlyMatch) {
      const parts = parseInlineParts(smallOnlyMatch[1]);
      if (parts.length > 0) blocks.push({ type: "credit", parts });
      continue;
    }

    const parts = parseInlineParts(pInner);
    if (parts.length > 0) {
      blocks.push({ type: "paragraph", parts });
    }
  }

  return blocks;
}

function collectArticleBodyText(blocks) {
  const chunks = [];
  for (const block of blocks) {
    if (block.type === "heading") {
      chunks.push(block.text);
    } else if (block.type === "paragraph") {
      chunks.push(block.parts.map((p) => p.text).join(""));
    } else if (block.type === "list") {
      for (const item of block.items) {
        chunks.push(item.map((p) => p.text).join(""));
      }
    }
  }
  return chunks.join(" ");
}

function mergePairedItems(primary, secondary, maxItems) {
  const merged = new Map();
  for (const item of [...primary, ...secondary]) {
    if (merged.size >= maxItems) break;
    if (!merged.has(item.id)) {
      merged.set(item.id, item);
    }
  }
  return Array.from(merged.values());
}

const fmtDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

const escHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const DEFAULT_DISCLAIMER =
  "This article is general wellness information from Everbowl Spokane and is not medical or dietary advice. Talk to a qualified health professional about your individual needs.";

const DEFAULT_CTA_HTML = `
  <div class="callout">
    <h3>Refuel at Everbowl Spokane Valley</h3>
    <p>Cold-blended açaí, pitaya, and smoothie bowls made to order at 13216 E Sprague Ave. Perfect after the trail, the river, or the gym.</p>
    <a class="btn" href="${INCENTIVIO_MENU_URL}" target="_blank" rel="noopener noreferrer">Order online →</a>
  </div>`;

export function enrichPublishedPosts(sortedPosts, todayIso) {
  const usedImages = new Set();
  const posts = [];
  const articlePayloads = [];

  for (let idx = 0; idx < sortedPosts.length; idx += 1) {
    const p = sortedPosts[idx];
    const dateLabel = fmtDate(p.date);
    const excerpt = (p.description || "").trim();
    const author = p.author ? `By ${p.author}` : "By the Everbowl Spokane kitchen";
    const readTime = `${p.readMins || 4} min read`;

    const fullHtml = `${p.body || ""}\n${DEFAULT_CTA_HTML}\n<p class="disclaimer">${escHtml(
      p.disclaimer || DEFAULT_DISCLAIMER,
    )}</p>`;
    const rawBlocks = parseArticleBodyBlocks(fullHtml);
    const { blocks: enrichedBlocks, linkedItems } = injectInlineOrderLinks(rawBlocks);
    const bodyText = collectArticleBodyText(enrichedBlocks);

    const summaryPairedItems = extractPairedMenuItems(
      {
        rawImage: p.image,
        rawImageAlt: p.imageAlt,
        title: p.title,
        excerpt,
        category: p.category,
        slug: p.slug,
      },
      2,
    );

    const extractedDetailItems = extractPairedMenuItems(
      {
        rawImage: p.image,
        rawImageAlt: p.imageAlt,
        title: p.title,
        excerpt,
        category: p.category,
        slug: p.slug,
        bodyText,
      },
      3,
    );
    const detailPairedItems = mergePairedItems(linkedItems, extractedDetailItems, 3);

    const { image, imageAlt, imageFit } = resolveLocalJournalPhoto(
      p.image,
      p.imageAlt,
      p.title,
      p.slug,
      excerpt,
      p.category,
      usedImages,
    );

    const sourceUrl = `${UPSTREAM_ORIGIN}/journal/${p.slug}`;

    posts.push({
      slug: p.slug,
      title: p.title,
      category: p.category,
      dateLabel,
      isoDate: p.date,
      excerpt,
      image,
      imageAlt: imageAlt || p.title,
      imageFit,
      sourceUrl,
      source: "everbowlspokane",
      pairedItems: summaryPairedItems,
    });

    articlePayloads.push({
      slug: p.slug,
      article: {
        slug: p.slug,
        title: p.title,
        category: p.category,
        author,
        dateLabel,
        isoDate: p.date,
        updatedDate: p.updated || p.date,
        readTime,
        excerpt,
        image,
        imageAlt: imageAlt || p.title,
        imageFit,
        sourceUrl,
        keywords: Array.isArray(p.keywords) ? p.keywords : [],
        blocks: enrichedBlocks,
        pairedItems: detailPairedItems,
      },
    });
  }

  const categories = [...new Set(posts.map((post) => post.category))].sort();

  return {
    indexPayload: {
      posts,
      categories,
      totalCount: posts.length,
      syncedDate: todayIso,
      source: "live",
    },
    articlePayloads,
  };
}
