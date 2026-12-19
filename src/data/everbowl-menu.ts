import type { JournalPairedItem, JournalPostSummary } from "@/data/journal-types";

export const BROADSHEET_THEME_COLOR = "#F4F5F2";
export const BROADSHEET_CANONICAL_URL = "https://everbowlspokane.com";

export const STORE_INFO = {
  brand: "Everbowl",
  storeName: "Everbowl Spokane Valley",
  cityLabel: "SPOKANE VALLEY",
  addressLine: "13216 E. Sprague Ave",
  cityStateZip: "Spokane Valley, WA 99216",
  fullAddress: "13216 E. Sprague Ave, Spokane Valley, WA 99216",
  landmark: "West side of Trader Joe's parking lot",
  hoursShort: "Daily 7:00 AM - 7:00 PM",
  hoursDetail: "Open 7 days a week, 7:00 AM to 7:00 PM",
  hoursNote: "Open daily 7:00 AM - 7:00 PM (7 days a week).",
  phoneDisplay: "(509) 239-0412",
  phoneHref: "tel:+15092390412",
  careersEmail: "everbowl1209@ebfranchise.com",
  orderUrl: "https://order.incentivio.com/c/everbowl/locations/spokanewa/menu",
  cateringUrl: "https://www.everbowl.com/acai-bowl-catering-near-me",
  journalUrl: "https://everbowlspokane.com/blog/",
  instagramUrl: "https://www.instagram.com/everbowlspokane/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Everbowl+13216+E+Sprague+Ave+Spokane+Valley+WA+99216",
} as const;

export const OFFICIAL_ASSETS = {
  logoBlack: "/assets/brand/logo-black-horizontal.png",
  logoWhite: "/assets/brand/logo-white-horizontal.png",
  heroBowls: "/assets/brand/two-parfait-cups.jpg",
  toppingBarBuild: "/assets/brand/topping-bar-build.jpg",
  buildingABowl: "/assets/brand/building-a-bowl.jpg",
  pbDrizzlePour: "/assets/brand/pb-drizzle-pour.jpg",
  bowlsTogether: "/assets/brand/bowls-together.webp",
  journalGarland: "/assets/brand/garland-theater-spokane-2016.jpg",
  journalPostStreet: "/assets/brand/spokane-post-street-river-park-square-2021.webp",
  journalPalouseFalls: "/assets/brand/palouse-falls-david-lee-2010.jpg",
} as const;

export interface CraftFrame {
  id: string;
  tag: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const CRAFT_FRAMES: CraftFrame[] = [
  {
    id: "fresh-cut-toppings",
    tag: "PREP LINE",
    title: "Fresh-Cut Toppings",
    caption: "Strawberries, bananas, kiwi, and blueberries scooped fresh over every base.",
    image: OFFICIAL_ASSETS.toppingBarBuild,
    imageAlt: "Everbowl topping bar stocked with sliced strawberries, blueberries, kiwi, and granola",
  },
  {
    id: "made-to-order",
    tag: "COUNTER",
    title: "Made to Order",
    caption: "Every signature bowl and Whatever Bowl is layered cold when you order.",
    image: OFFICIAL_ASSETS.buildingABowl,
    imageAlt: "Team member assembling a fresh superfood bowl at the Everbowl counter",
  },
  {
    id: "real-finishes",
    tag: "FINISH",
    title: "Real Finishes",
    caption: "Peanut butter, almond butter, honey, granola, chia, and cacao nibs built your way.",
    image: OFFICIAL_ASSETS.pbDrizzlePour,
    imageAlt: "Natural peanut butter drizzled cleanly over a chilled Everbowl acai bowl",
  },
];

const incentivioItemUrl = (mik: string): string => `${STORE_INFO.orderUrl}?mik=${mik}`;

export interface MenuItem {
  id: string;
  name: string;
  badge?: string;
  price: string;
  ingredients: string;
  image: string;
  imageAlt: string;
  orderUrl: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  priceNote: string;
  summary: string;
  items: MenuItem[];
}

export const MENU_PRICE_DISCLAIMER =
  "Spokane online menu base prices, checked December 18, 2026. Add-ons, tax, and availability may vary; confirm your total when ordering.";

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-bowls",
    label: "Signature Bowls",
    priceNote: "Regular $11.99 · Large $14.99",
    summary: "Every signature bowl comes Regular $11.99 or Large $14.99. Made to order, every time.",
    items: [
      {
        id: "everbowl",
        name: "Everbowl",
        badge: "House Classic",
        price: "$11.99 / $14.99",
        ingredients: "Acai, granola, banana, strawberry, blueberry.",
        image: "/assets/menu/everbowl.webp",
        imageAlt: "Everbowl acai bowl topped with granola, banana, strawberry, and blueberry",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650603"),
      },
      {
        id: "pb-everbowl",
        name: "PB Everbowl",
        price: "$11.99 / $14.99",
        ingredients: "Acai, granola, peanut butter, banana, strawberry, blueberry.",
        image: "/assets/menu/pb-everbowl.webp",
        imageAlt: "PB Everbowl with acai, granola, peanut butter, banana, strawberry, and blueberry",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650607"),
      },
      {
        id: "berry-boost",
        name: "Berry Boost",
        price: "$11.99 / $14.99",
        ingredients: "Acai, chia pudding, banana, strawberry, blueberry, goji berry.",
        image: "/assets/menu/berry-boost.webp",
        imageAlt: "Berry Boost bowl with acai, chia pudding, banana, strawberry, blueberry, and goji berry",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650601"),
      },
      {
        id: "blue-lagoon",
        name: "Blue Lagoon",
        badge: "Fan Favorite",
        price: "$11.99 / $14.99",
        ingredients: "Blue Majic, pitaya, Coco Love, chia pudding, strawberry, pineapple, coconut.",
        image: "/assets/menu/blue-lagoon.webp",
        imageAlt: "Blue Lagoon bowl layered with Blue Majic, pitaya, Coco Love, chia pudding, strawberry, pineapple, and coconut",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f65060f"),
      },
      {
        id: "pitayum",
        name: "Pitayum",
        price: "$11.99 / $14.99",
        ingredients: "Acai, pitaya, Coco Love, granola, banana, pineapple, kiwi, coconut.",
        image: "/assets/menu/pitayum.webp",
        imageAlt: "Pitayum bowl with acai, pitaya, Coco Love, granola, banana, pineapple, kiwi, and coconut",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f65060d"),
      },
      {
        id: "mango-majic",
        name: "Mango Majic",
        price: "$11.99 / $14.99",
        ingredients: "Mango, Blue Majic, granola, pineapple, strawberry, kiwi, coconut.",
        image: "/assets/menu/mango-majic.webp",
        imageAlt: "Mango Majic bowl with mango, Blue Majic, granola, pineapple, strawberry, kiwi, and coconut",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f65060b"),
      },
      {
        id: "full-moon",
        name: "Full Moon",
        price: "$11.99 / $14.99",
        ingredients: "Vanilla, Cacao Wow, granola, banana, strawberry, peanut butter, cacao nibs.",
        image: "/assets/menu/full-moon.webp",
        imageAlt: "Full Moon bowl with vanilla, Cacao Wow, granola, banana, strawberry, peanut butter, and cacao nibs",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650605"),
      },
      {
        id: "nutty-butty",
        name: "Nutty Butty",
        price: "$11.99 / $14.99",
        ingredients: "Vanilla, everoats, banana, strawberry, peanut butter, almond butter, almonds, cinnamon.",
        image: "/assets/menu/nutty-butty.webp",
        imageAlt: "Nutty Butty bowl with vanilla, everoats, banana, strawberry, peanut butter, almond butter, almonds, and cinnamon",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f650609"),
      },
      {
        id: "perfect-date",
        name: "Perfect Date",
        price: "$11.99 / $14.99",
        ingredients: "Cacao Wow, Coco Love, granola, peanut butter, banana, blueberry, date.",
        image: "/assets/menu/perfect-date.webp",
        imageAlt: "Perfect Date bowl with Cacao Wow, Coco Love, granola, peanut butter, banana, blueberry, and date",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650611.6b217ae3a20762848f650610.6b217ae3a20762848f6505ff"),
      },
    ],
  },
  {
    id: "build-your-own",
    label: "Build Your Own",
    priceNote: "$7.99 to $14.99",
    summary: "Pick your bases, load your fruit, stack your superfoods. Plus kids, chia pudding, and overnight oats bowls.",
    items: [
      {
        id: "regular-whatever-bowl",
        name: "Regular Whatever Bowl",
        badge: "Build Your Own",
        price: "$11.99",
        ingredients: "Choose your own bases, toppings, and more.",
        image: "/assets/menu/whatever-bowl.webp",
        imageAlt: "Regular Whatever Bowl custom-built with bases, granola, and fresh fruit",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65056c"),
      },
      {
        id: "large-whatever-bowl",
        name: "Large Whatever Bowl",
        price: "$14.99",
        ingredients: "Large build-your-own bowl with your choice of bases and toppings.",
        image: "/assets/menu/large-whatever-bowl.webp",
        imageAlt: "Large Whatever Bowl custom-built with superfood bases and fresh toppings",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058d"),
      },
      {
        id: "kids-bowl",
        name: "Kids Bowl",
        price: "$7.99",
        ingredients: "Kid-sized custom bowl with your choice of base and fresh toppings.",
        image: "/assets/menu/kids-bowl.webp",
        imageAlt: "Everbowl Kids Bowl topped with fresh fruit",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058a"),
      },
      {
        id: "chia-pudding-whatever-bowl",
        name: "Chia Pudding Whatever Bowl",
        price: "$7.99",
        ingredients: "House chia pudding layered with your choice of fruit and toppings.",
        image: "/assets/menu/chia-pudding-whatever-bowl.jpg",
        imageAlt: "Chia Pudding Whatever Bowl topped with fresh fruit",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058e"),
      },
      {
        id: "oats-whatever-bowl",
        name: "Oats Whatever Bowl",
        price: "$7.99",
        ingredients: "Everoats overnight oats layered with your choice of fruit and toppings.",
        image: "/assets/menu/oats-whatever-bowl.jpg",
        imageAlt: "Oats Whatever Bowl topped with fruit and crunch",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f650590.6b217ae3a20762848f65058f.6b217ae3a20762848f65058b"),
      },
    ],
  },
  {
    id: "smoothies",
    label: "Smoothies",
    priceNote: "Regular $9.99 · Large $10.99",
    summary: "Blended thick with real fruit and superfood boosts. Regular $9.99 / Large $10.99, or build your own Whatever Smoothie.",
    items: [
      {
        id: "nanaberry-bliss",
        name: "Nanaberry Bliss",
        price: "$9.99 / $10.99",
        ingredients: "Vanilla base, bananas, strawberries, and almond milk.",
        image: "/assets/menu/nanaberry-bliss.webp",
        imageAlt: "Nanaberry Bliss smoothie cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650625"),
      },
      {
        id: "pb-cacao-dream",
        name: "PB Cacao Dream",
        price: "$9.99 / $10.99",
        ingredients: "Cacao Wow base, bananas, cacao nibs, peanut butter, and almond milk.",
        image: "/assets/menu/pb-cacao-dream.webp",
        imageAlt: "PB Cacao Dream smoothie cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650629"),
      },
      {
        id: "pitaya-paradise",
        name: "Pitaya Paradise",
        price: "$9.99 / $10.99",
        ingredients: "Pitaya and Coco Love base, strawberries, pineapple, and coconut milk.",
        image: "/assets/menu/pitaya-paradise.webp",
        imageAlt: "Pitaya Paradise smoothie cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f65062b"),
      },
      {
        id: "glow-up",
        name: "Glow Up",
        price: "$9.99 / $10.99",
        ingredients: "Mango base, mango, pineapple, and apple juice.",
        image: "/assets/menu/glow-up.webp",
        imageAlt: "Glow Up mango smoothie cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650627"),
      },
      {
        id: "evergreen",
        name: "Evergreen",
        price: "$9.99 / $10.99",
        ingredients: "Blue Majic and Coco Love base, mango, pineapple, spinach, and apple juice.",
        image: "/assets/menu/evergreen.webp",
        imageAlt: "Evergreen superfood smoothie cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f65065f.6b217ae3a20762848f65065e.6b217ae3a20762848f650623"),
      },
      {
        id: "whatever-smoothie",
        name: "Whatever Smoothie",
        badge: "Build Your Own",
        price: "$9.99 / $10.99",
        ingredients: "Choose your own bases, fruits, and more to blend together.",
        image: "/assets/menu/whatever-smoothie.jpg",
        imageAlt: "Custom Whatever Smoothie cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505b0.6b217ae3a20762848f6505af.6b217ae3a20762848f6505ae"),
      },
    ],
  },
  {
    id: "hot-melts",
    label: "Hot Melts",
    priceNote: "$10.49 to $12.99",
    summary: "Hot off the griddle. Egg or chicken, melted cheese, and toasted artisan rustic bread.",
    items: [
      {
        id: "bacon-egg-cheddar-melt",
        name: "Bacon Egg & Cheddar Melt",
        price: "$10.49",
        ingredients: "Two griddled eggs, crispy bacon, and melty cheddar on toasted artisan rustic bread.",
        image: "/assets/menu/bacon-egg-cheddar-melt.jpg",
        imageAlt: "Bacon Egg and Cheddar Melt on toasted artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f650694"),
      },
      {
        id: "pesto-egg-provolone-melt",
        name: "Pesto Egg & Provolone Melt",
        price: "$10.49",
        ingredients: "Two griddled eggs, melty provolone, and pesto on toasted artisan rustic bread.",
        image: "/assets/menu/pesto-egg-provolone-melt.jpg",
        imageAlt: "Pesto Egg and Provolone Melt on toasted artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f650698"),
      },
      {
        id: "chicken-pesto-provolone-melt",
        name: "Chicken Pesto Provolone Melt",
        price: "$12.99",
        ingredients: "Grilled white meat chicken breast, melty provolone, and pesto on toasted artisan rustic bread.",
        image: "/assets/menu/chicken-pesto-provolone-melt.jpg",
        imageAlt: "Chicken Pesto Provolone Melt on toasted artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f65069e"),
      },
      {
        id: "chicken-chipotle-cheddar-melt",
        name: "Chicken Chipotle Cheddar Melt",
        price: "$12.99",
        ingredients: "Grilled white meat chicken breast, melty cheddar, and creamy chipotle sauce on toasted artisan rustic bread.",
        image: "/assets/menu/chicken-chipotle-cheddar-melt.jpg",
        imageAlt: "Chicken Chipotle Cheddar Melt on toasted artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506a0.6b217ae3a20762848f65069f.6b217ae3a20762848f65069c"),
      },
    ],
  },
  {
    id: "artisan-toast",
    label: "Artisan Toast",
    priceNote: "$6.99 to $7.99",
    summary: "On artisan rustic bread. Avocado, Nutella, fruit, and your own creations.",
    items: [
      {
        id: "classic-avocado-toast",
        name: "Classic Avocado Toast",
        price: "$6.99",
        ingredients: "Toasted artisan rustic bread, house-made avocado spread, everything seasoning, chili flakes, and honey.",
        image: "/assets/menu/classic-avocado-toast.webp",
        imageAlt: "Classic Avocado Toast on artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505fa.6b217ae3a20762848f6505f9.6b217ae3a20762848f6505f2"),
      },
      {
        id: "bruschetta-avocado-toast",
        name: "Bruschetta Avocado Toast",
        price: "$7.99",
        ingredients: "Toasted artisan rustic bread, house-made avocado spread, marinated tomatoes, basil, and balsamic glaze.",
        image: "/assets/menu/bruschetta-avocado-toast.webp",
        imageAlt: "Bruschetta Avocado Toast topped with marinated tomatoes and basil",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505fa.6b217ae3a20762848f6505f9.6b217ae3a20762848f6505f8"),
      },
      {
        id: "nutella-banana-toast",
        name: "Nutella Banana Toast",
        price: "$6.99",
        ingredients: "Toasted artisan rustic bread topped with creamy Nutella and sliced banana.",
        image: "/assets/menu/nutella-banana-toast.webp",
        imageAlt: "Nutella Banana Toast on artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505fa.6b217ae3a20762848f6505f9.6b217ae3a20762848f6505f5"),
      },
      {
        id: "whatever-toast",
        name: "Whatever Toast",
        price: "$6.99",
        ingredients: "Choose your own base, fruits, and more on toasted artisan rustic bread.",
        image: "/assets/menu/whatever-toast.jpg",
        imageAlt: "Custom Whatever Toast on artisan rustic bread",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506d3.6b217ae3a20762848f6506d2.6b217ae3a20762848f650615"),
      },
    ],
  },
  {
    id: "sips-matcha",
    label: "Sips & Matcha",
    priceNote: "$3.99 to $7.99",
    summary: "Lemonades, cold brew with cold foam, ice blended coffee, and iced or blended matcha.",
    items: [
      {
        id: "strawberry-lemonade",
        name: "Strawberry Lemonade",
        price: "$3.99 / $4.49",
        ingredients: "Chilled house strawberry lemonade, Regular or Large.",
        image: "/assets/menu/strawberry-lemonade.webp",
        imageAlt: "Strawberry Lemonade cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505ca"),
      },
      {
        id: "dragon-fruit-lemonade",
        name: "Dragon Fruit Lemonade",
        price: "$3.99 / $4.49",
        ingredients: "Chilled house dragon fruit lemonade, Regular or Large.",
        image: "/assets/menu/dragon-fruit-lemonade.webp",
        imageAlt: "Dragon Fruit Lemonade cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505c2"),
      },
      {
        id: "cinnamon-ice-blended-coffee",
        name: "Cinnamon Ice Blended Coffee",
        price: "$6.99 / $7.99",
        ingredients: "Ice blended coffee with warm cinnamon, Regular or Large.",
        image: "/assets/menu/cinnamon-ice-blended-coffee.jpg",
        imageAlt: "Cinnamon Ice Blended Coffee cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505c6"),
      },
      {
        id: "cacao-ice-blended-coffee",
        name: "Cacao Ice Blended Coffee",
        price: "$6.99 / $7.99",
        ingredients: "Ice blended coffee with rich cacao, Regular or Large.",
        image: "/assets/menu/cacao-ice-blended-coffee.jpg",
        imageAlt: "Cacao Ice Blended Coffee cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505ce"),
      },
      {
        id: "pb-protein-ice-blended-coffee",
        name: "Peanut Butter Protein Ice Blended Coffee",
        price: "$6.99 / $7.99",
        ingredients: "Ice blended coffee with peanut butter and protein, Regular or Large.",
        image: "/assets/menu/pb-protein-ice-blended-coffee.jpg",
        imageAlt: "Peanut Butter Protein Ice Blended Coffee cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505e0"),
      },
      {
        id: "cold-brew",
        name: "Cold Brew",
        price: "$4.99 / $5.99",
        ingredients: "Smooth chilled cold brew coffee over ice, Regular or Large.",
        image: "/assets/menu/cold-brew.png",
        imageAlt: "Iced Cold Brew coffee cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505ba"),
      },
      {
        id: "cold-brew-cinnamon-foam",
        name: "Cold Brew with Cinnamon Cold Foam",
        price: "$6.99 / $7.99",
        ingredients: "Chilled cold brew topped with cinnamon cold foam, Regular or Large.",
        image: "/assets/menu/cold-brew-cinnamon-foam.png",
        imageAlt: "Cold Brew with Cinnamon Cold Foam cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505e8"),
      },
      {
        id: "cold-brew-cacao-foam",
        name: "Cold Brew with Cacao Cold Foam",
        price: "$6.99 / $7.99",
        ingredients: "Chilled cold brew topped with cacao cold foam, Regular or Large.",
        image: "/assets/menu/cold-brew-cacao-foam.png",
        imageAlt: "Cold Brew with Cacao Cold Foam cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505d4"),
      },
      {
        id: "cold-brew-pb-foam",
        name: "Cold Brew with Peanut Butter Cold Foam",
        price: "$6.99 / $7.99",
        ingredients: "Chilled cold brew topped with peanut butter cold foam, Regular or Large.",
        image: "/assets/menu/cold-brew-pb-foam.png",
        imageAlt: "Cold Brew with Peanut Butter Cold Foam cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505d8"),
      },
      {
        id: "iced-matcha",
        name: "Iced Matcha",
        price: "$4.99 / $5.99",
        ingredients: "Chilled matcha poured over ice, Regular or Large.",
        image: "/assets/menu/iced-matcha.png",
        imageAlt: "Iced Matcha cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505be"),
      },
      {
        id: "iced-strawberry-matcha",
        name: "Iced Strawberry Matcha",
        price: "$6.99 / $7.99",
        ingredients: "Layered iced matcha with real strawberry, Regular or Large.",
        image: "/assets/menu/iced-strawberry-matcha.png",
        imageAlt: "Iced Strawberry Matcha cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505dc"),
      },
      {
        id: "ice-blended-matcha",
        name: "Ice Blended Matcha",
        price: "$6.99 / $7.99",
        ingredients: "Creamy ice blended matcha, Regular or Large.",
        image: "/assets/menu/ice-blended-matcha.png",
        imageAlt: "Ice Blended Matcha cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505e4"),
      },
      {
        id: "ice-blended-strawberry-matcha",
        name: "Ice Blended Strawberry Matcha",
        price: "$6.99 / $7.99",
        ingredients: "Ice blended matcha swirled with real strawberry, Regular or Large.",
        image: "/assets/menu/ice-blended-strawberry-matcha.png",
        imageAlt: "Ice Blended Strawberry Matcha cup",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6505ea.6b217ae3a20762848f6505e9.6b217ae3a20762848f6505b4"),
      },
    ],
  },
  {
    id: "yogurt-everfuel",
    label: "Yogurt & everFuel",
    priceNote: "$6.99 to $11.49",
    summary: "High-protein Greek yogurt bowls and the everFuel lineup featuring Greek yogurt, whey protein, and Nutella.",
    items: [
      {
        id: "greek-yogurt-bowl",
        name: "Greek Yogurt Bowl",
        price: "$9.99 / $11.49",
        ingredients: "High protein plain nonfat Greek yogurt, gluten free granola, strawberries, bananas, blueberries, and creamy peanut butter.",
        image: "/assets/menu/greek-yogurt-bowl.png",
        imageAlt: "Greek Yogurt Bowl topped with berries, banana, granola, and peanut butter",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506d1.6b217ae3a20762848f6506d0.6b217ae3a20762848f6506cf"),
      },
      {
        id: "everfuel-greek-yogurt-nutella",
        name: "everFuel Greek Yogurt Bowl ft. nutella",
        badge: "What's New",
        price: "$9.99 / $10.49",
        ingredients: "High protein plain nonfat Greek yogurt, gluten free granola, strawberries, bananas, and Nutella.",
        image: "/assets/menu/everfuel-greek-yogurt-nutella.png",
        imageAlt: "everFuel Greek Yogurt Bowl featuring Nutella, berries, banana, and granola",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506b0"),
      },
      {
        id: "everfuel-protein-smoothie-nutella",
        name: "everFuel Protein Smoothie ft. nutella",
        badge: "What's New",
        price: "$9.99 / $10.99",
        ingredients: "Cacao Wow, frozen strawberries, almond milk, and whey protein, served in a Nutella-drizzled cup.",
        image: "/assets/menu/everfuel-protein-smoothie-nutella.png",
        imageAlt: "everFuel Protein Smoothie featuring Nutella",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506b5"),
      },
      {
        id: "everfuel-toast-nutella",
        name: "Strawberry and Banana Toast ft. nutella",
        badge: "What's New",
        price: "$6.99",
        ingredients: "Toasted artisan rustic bread, Nutella, gluten free granola, banana, strawberries, and cacao nibs.",
        image: "/assets/menu/everfuel-toast-nutella.png",
        imageAlt: "Strawberry and Banana Toast featuring Nutella and cacao nibs",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506bd"),
      },
      {
        id: "everfuel-cold-brew-nutella",
        name: "everFuel Ice Blended Cold Brew ft. nutella",
        badge: "What's New",
        price: "$8.99 / $10.99",
        ingredients: "Vanilla base, cold brew, almond milk, ice, Nutella, whey protein, and cacao nibs.",
        image: "/assets/menu/everfuel-cold-brew-nutella.png",
        imageAlt: "everFuel Ice Blended Cold Brew featuring Nutella",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506bf.6b217ae3a20762848f6506be.6b217ae3a20762848f6506bb"),
      },
    ],
  },
  {
    id: "take-me-homes",
    label: "Take Me Homes",
    priceNote: "Pints $9.99 · Everwich $5.49",
    summary: "Your favorite bases ready for the freezer, plus the Vanilla Everwich.",
    items: [
      {
        id: "acai-pint",
        name: "Acai Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/acai-pint.png",
        imageAlt: "Everbowl Acai Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650634"),
      },
      {
        id: "pitaya-pint",
        name: "Pitaya Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/pitaya-pint.png",
        imageAlt: "Everbowl Pitaya Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f65062d"),
      },
      {
        id: "cacao-wow-pint",
        name: "Cacao Wow Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/cacao-wow-pint.jpg",
        imageAlt: "Everbowl Cacao Wow Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650633"),
      },
      {
        id: "vanilla-pint",
        name: "Vanilla Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/vanilla-pint.jpg",
        imageAlt: "Everbowl Vanilla Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f65062f"),
      },
      {
        id: "blue-majic-pint",
        name: "Blue Majic Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/blue-majic-pint.jpg",
        imageAlt: "Everbowl Blue Majic Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650630"),
      },
      {
        id: "coco-love-pint",
        name: "Coco Love Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/coco-love-pint.jpg",
        imageAlt: "Everbowl Coco Love Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650632"),
      },
      {
        id: "mango-pint",
        name: "Mango Base Pint",
        price: "$9.99",
        ingredients: "Take home your favorite base.",
        image: "/assets/menu/mango-pint.jpg",
        imageAlt: "Everbowl Mango Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f65062e"),
      },
      {
        id: "guava-pint",
        name: "Guava Base Pint",
        badge: "Limited Time",
        price: "$9.99",
        ingredients: "Take home your favorite base. Available for a limited time.",
        image: "/assets/menu/guava-pint.webp",
        imageAlt: "Everbowl Guava Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f6506a9"),
      },
      {
        id: "ube-pint",
        name: "Ube Base Pint",
        badge: "Limited Time",
        price: "$9.99",
        ingredients: "Take home your favorite base. Available for a limited time.",
        image: "/assets/menu/ube-pint.webp",
        imageAlt: "Everbowl Ube Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f6506a7"),
      },
      {
        id: "pineapple-pint",
        name: "Pineapple Base Pint",
        badge: "Limited Time",
        price: "$9.99",
        ingredients: "Take home your favorite base. Available for a limited time.",
        image: "/assets/menu/pineapple-pint.webp",
        imageAlt: "Everbowl Pineapple Base Pint",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f6506a6"),
      },
      {
        id: "vanilla-everwich",
        name: "Vanilla Everwich",
        price: "$5.49",
        ingredients: "Vanilla base sandwiched between two vegan oatmeal cookies.",
        image: "/assets/menu/vanilla-everwich.webp",
        imageAlt: "Vanilla Everwich oatmeal cookie sandwich",
        orderUrl: incentivioItemUrl("6b217ae3a20762848f6506ab.6b217ae3a20762848f6506aa.6b217ae3a20762848f650631"),
      },
    ],
  },
];

export interface JournalEntry {
  id: string;
  issue: string;
  title: string;
  excerpt: string;
  pairing: string;
  url: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "garland-theater-classics",
    issue: "DISPATCH 01 · NORTH MONROE",
    title: "Garland Theater Holiday Classics & Freezer Pints Back at Home",
    excerpt:
      "Planning an evening screening under the historic Garland marquee? Swing past Spokane Valley beforehand for Take Me Homes in Acai, Pitaya, or limited-time Ube.",
    pairing: "Order pairing: Acai Base Pint ($9.99) + Vanilla Everwich ($5.49)",
    url: STORE_INFO.journalUrl,
    image: OFFICIAL_ASSETS.journalGarland,
    imageAlt: "Historic Garland Theater marquee and neon facade in Spokane, Washington",
    featured: true,
  },
  {
    id: "post-street-river-park-square",
    issue: "DISPATCH 02 · DOWNTOWN SPOKANE",
    title: "Post Street Errands & River Park Square Midday Cold Brew Runs",
    excerpt:
      "From Riverfront crossings and Post Street stops back out to E. Sprague Ave, cold-blended bowls and iced strawberry matcha keep afternoon energy steady.",
    pairing: "Order pairing: PB Everbowl ($11.99) + Iced Strawberry Matcha ($6.99)",
    url: STORE_INFO.journalUrl,
    image: OFFICIAL_ASSETS.journalPostStreet,
    imageAlt: "Downtown Spokane Post Street corridor and River Park Square brick skywalk",
  },
  {
    id: "palouse-falls-road-trip",
    issue: "DISPATCH 03 · INLAND NORTHWEST",
    title: "Palouse Falls Day Trips: Early Hot Melts Before the Drive South",
    excerpt:
      "Heading out across the Palouse scablands at sunrise calls for hot Bacon Egg & Cheddar Melts paired with smoothies packed cold for the highway.",
    pairing: "Order pairing: Bacon Egg & Cheddar Melt ($10.49) + Nanaberry Bliss ($9.99)",
    url: STORE_INFO.journalUrl,
    image: OFFICIAL_ASSETS.journalPalouseFalls,
    imageAlt: "Palouse Falls cascading into the basalt canyon in eastern Washington",
  },
];

const ALL_MENU_ITEMS = MENU_CATEGORIES.flatMap((category) => category.items);

function pairedPick(itemId: string): JournalPairedItem {
  const found = ALL_MENU_ITEMS.find((item) => item.id === itemId) ?? ALL_MENU_ITEMS[0];
  const shortPrice = found.price.split("/")[0]?.trim() || found.price;
  return {
    id: found.id,
    name: found.name,
    shortPrice,
    price: found.price,
    ingredients: found.ingredients,
    image: found.image,
    orderUrl: found.orderUrl,
  };
}

export const JOURNAL_FALLBACK_ENTRIES: JournalPostSummary[] = [
  {
    slug: "richland-reach-museum-columbia-river-fish",
    title: "Watch Columbia River Fish at Richland’s REACH Museum",
    category: "Inland Northwest",
    dateLabel: "December 18, 2026",
    isoDate: "2026-12-18",
    excerpt:
      "Start at the live fish exhibit, look for clues about life in the Columbia River, and save two Everbowl picks for a future Spokane Valley stop.",
    image: "https://everbowlspokane.com/blog-img/hanford-reach-dj-cane-2019.webp",
    imageAlt:
      "The Columbia River curves through the dry landscape below the White Bluffs at the Hanford Reach",
    sourceUrl: "https://everbowlspokane.com/blog/richland-reach-museum-columbia-river-fish.html",
    source: "fallback",
    pairedItems: [pairedPick("blue-lagoon"), pairedPick("glow-up")],
  },
  {
    slug: "garland-theater-holiday-classics-family-movie-night-spokane",
    title: "Garland Theater's Holiday Classics: Fueling a Family Movie Night Out in Spokane",
    category: "Local Events",
    dateLabel: "December 18, 2026",
    isoDate: "2026-12-18",
    excerpt:
      "The historic Garland Theater runs holiday classics every December. Here's how to fuel a low-key family movie night without a rushed dinner or a tub of popcorn as the main course.",
    image: OFFICIAL_ASSETS.journalGarland,
    imageAlt: "Historic Garland Theater marquee and neon facade in Spokane, Washington",
    sourceUrl:
      "https://everbowlspokane.com/blog/garland-theater-holiday-classics-family-movie-night-spokane.html",
    source: "fallback",
    pairedItems: [pairedPick("nutty-butty"), pairedPick("nanaberry-bliss")],
  },
  {
    slug: "ugly-sweater-party-season-spokane-valley",
    title: "Ugly Sweater Party Season: Eating Real Food Before the Punch Bowl Takes Over",
    category: "Local Events",
    dateLabel: "December 18, 2026",
    isoDate: "2026-12-18",
    excerpt:
      "Ugly sweater parties are everywhere in Spokane Valley this week. Here's how to show up fed and fueled instead of running on eggnog, chips, and sugar cookies alone.",
    image: OFFICIAL_ASSETS.journalPostStreet,
    imageAlt: "Downtown Spokane Post Street corridor and River Park Square brick skywalk",
    sourceUrl: "https://everbowlspokane.com/blog/ugly-sweater-party-season-spokane-valley.html",
    source: "fallback",
    pairedItems: [pairedPick("regular-whatever-bowl"), pairedPick("iced-strawberry-matcha")],
  },
  {
    slug: "spokane-campbell-house-holidays-kitchen",
    title: "Meet the Cook at Spokane’s Campbell House Holidays",
    category: "Spokane Area",
    dateLabel: "December 17, 2026",
    isoDate: "2026-12-17",
    excerpt:
      "See December holiday preparations through the eyes of the Campbell household cook, make a calling card, and save two Everbowl picks for Spokane Valley.",
    image: "https://everbowlspokane.com/blog-img/campbell-house-kitchen-antony-22-2018.webp",
    imageAlt:
      "A white worktable and a dark stove beneath a broad hood in the Campbell House kitchen",
    sourceUrl: "https://everbowlspokane.com/blog/spokane-campbell-house-holidays-kitchen.html",
    source: "fallback",
    pairedItems: [pairedPick("full-moon"), pairedPick("acai-pint")],
  },
  {
    slug: "beat-the-shipping-deadline-spokane-valley",
    title: "Beat the Shipping Deadline: Fueling Spokane Valley's Last Rush to Mail Christmas Packages",
    category: "Family",
    dateLabel: "December 17, 2026",
    isoDate: "2026-12-17",
    excerpt:
      "Ground shipping cutoffs for Christmas delivery land right about now. A practical plan for a Spokane Valley mailing errand day, plus two Everbowl picks that keep you moving.",
    image: "https://everbowlspokane.com/blog-img/spokane-valley-city-hall-howpper-2018.webp",
    imageAlt: "Spokane Valley City Hall along East Sprague Avenue in Spokane Valley, Washington",
    sourceUrl: "https://everbowlspokane.com/blog/beat-the-shipping-deadline-spokane-valley.html",
    source: "fallback",
    pairedItems: [pairedPick("classic-avocado-toast"), pairedPick("cold-brew-cinnamon-foam")],
  },
  {
    slug: "hosting-christmas-dinner-cook-fuel-spokane-valley",
    title: "Hosting Christmas Dinner? Fuel the Cook, Not Just the Feast",
    category: "Health",
    dateLabel: "December 17, 2026",
    isoDate: "2026-12-17",
    excerpt:
      "If you're cooking the big meal this Christmas, it's easy to feed everyone else and skip your own plate. A realistic plan for the host in Spokane Valley.",
    image: OFFICIAL_ASSETS.journalPalouseFalls,
    imageAlt: "Palouse Falls cascading into the basalt canyon in eastern Washington",
    sourceUrl:
      "https://everbowlspokane.com/blog/hosting-christmas-dinner-cook-fuel-spokane-valley.html",
    source: "fallback",
    pairedItems: [
      pairedPick("bruschetta-avocado-toast"),
      pairedPick("chia-pudding-whatever-bowl"),
    ],
  },
];

export const LOCAL_BUSINESS_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant`,
      name: STORE_INFO.storeName,
      url: BROADSHEET_CANONICAL_URL,
      image: `${BROADSHEET_CANONICAL_URL}${OFFICIAL_ASSETS.heroBowls}`,
      telephone: "+1-509-239-0412",
      servesCuisine: ["Acai Bowls", "Smoothies", "Superfood", "Hot Melts"],
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: STORE_INFO.addressLine,
        addressLocality: "Spokane Valley",
        addressRegion: "WA",
        postalCode: "99216",
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "07:00",
          closes: "19:00",
        },
      ],
      sameAs: [STORE_INFO.instagramUrl, STORE_INFO.journalUrl],
      hasMenu: STORE_INFO.orderUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${BROADSHEET_CANONICAL_URL}/#website`,
      name: STORE_INFO.storeName,
      url: BROADSHEET_CANONICAL_URL,
    },
  ],
});
