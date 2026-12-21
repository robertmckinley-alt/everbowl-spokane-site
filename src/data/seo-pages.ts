import {
  BROADSHEET_CANONICAL_URL,
  MENU_CATEGORIES,
  STORE_INFO,
  type MenuItem,
} from "@/data/everbowl-menu";
import type { JournalArticleDetail } from "@/data/journal-types";

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoHighlightCard {
  label: string;
  title: string;
  detail: string;
}

export interface SeoPageSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoLandingPageData {
  slug: string;
  navLabel: string;
  kicker: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  lead: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageFit: "cover" | "contain";
  featuredItemIds: string[];
  highlights: SeoHighlightCard[];
  sections: SeoPageSection[];
  faqs: SeoFaqItem[];
  relatedSlugs: string[];
  schemaType: "menu" | "catering" | "location" | "guide";
  primaryKeyword: string;
}

export const MENU_ITEM_BY_ID: Record<string, MenuItem> = Object.fromEntries(
  MENU_CATEGORIES.flatMap((category) => category.items.map((item) => [item.id, item])),
);

export function getMenuItemById(id: string): MenuItem | null {
  return MENU_ITEM_BY_ID[id] ?? null;
}

export const SEO_PAGES: SeoLandingPageData[] = [
  {
    slug: "acai-bowls-spokane-valley",
    navLabel: "Acai Bowls",
    kicker: "SPOKANE VALLEY CRAFT ACAI",
    titleTag: "Acai Bowls in Spokane Valley | Fresh Made Daily | Everbowl",
    metaDescription:
      "Craving fresh acai bowls in Spokane Valley? Order Everbowl, PB Everbowl, Berry Boost & more daily 7 AM - 7 PM at 13216 E. Sprague Ave by Trader Joe's.",
    h1: "Fresh Craft Acai Bowls in Spokane Valley",
    lead: "Cold-blended Brazilian acai, gluten-free granola, fresh-cut strawberries, bananas, blueberries, and natural nut butter drizzles made to order from 7:00 AM to 7:00 PM every day at 13216 E. Sprague Ave.",
    heroImage: "/assets/brand/two-parfait-cups.jpg",
    heroImageAlt:
      "Two chilled Everbowl layered acai cups topped with strawberries, blueberries, banana, granola, and peanut butter drizzle",
    heroImageFit: "cover",
    featuredItemIds: [
      "everbowl",
      "pb-everbowl",
      "berry-boost",
      "full-moon",
      "nutty-butty",
      "perfect-date",
      "regular-whatever-bowl",
      "large-whatever-bowl",
    ],
    highlights: [
      {
        label: "OPEN 7 DAYS",
        title: "7:00 AM - 7:00 PM Daily",
        detail:
          "Grab an acai bowl before work, after an early workout, or on Sunday mornings when nearby juice cafes are closed or open late.",
      },
      {
        label: "EASY PARKING",
        title: "Beside Trader Joe's #296",
        detail:
          "Free surface parking right on the west side of the Trader Joe's lot at 13216 E. Sprague Ave, one minute south of I-90 Exit 289 (Pines Rd).",
      },
      {
        label: "CLEAR PRICING",
        title: "Regular $11.99 / Large $14.99",
        detail:
          "All signature bowls and build-your-own Whatever Bowls include unlimited fresh toppings with zero hidden surcharge surprises.",
      },
      {
        label: "DIETARY FRIENDLY",
        title: "Plant-Based Bases & GF Granola",
        detail:
          "Acai, Pitaya, Blue Majic, Cacao Wow, Coco Love, Vanilla, and Mango bases are dairy-free and paired with gluten-free granola.",
      },
    ],
    sections: [
      {
        heading: "Why Spokane Valley Locals Start at 13216 E. Sprague Ave",
        paragraphs: [
          "Getting a thick, cold-blended acai bowl in Spokane Valley should not require walking through Spokane Valley Mall or waiting until 11:00 AM inside a big-box store. Everbowl Spokane Valley sits in a convenient standalone storefront on the west side of the Trader Joe's parking lot at 13216 E. Sprague Ave, right next to 9Round Fitness and Natural 20 Brewing Co.",
          "Drivers coming off I-90 Exit 289 at Pines Road reach our front door in under two minutes. From Opportunity, Veradale, Dishman, Millwood, or Greenacres, you can pull straight into free surface parking, pick up an online order from our counter, and get back onto Sprague Ave without traffic detours.",
        ],
        bullets: [
          "Signature acai favorites include the classic Everbowl, PB Everbowl with creamy peanut butter, and Berry Boost layered with house chia pudding and goji berries.",
          "Richer chocolate and oat pairings like Full Moon, Nutty Butty, and Perfect Date blend Vanilla, Cacao Wow, everoats, cacao nibs, and dates.",
          "Every signature bowl and Whatever Bowl is layered cold to order so granola stays crunchy and fruit stays bright from first spoonful to bottom.",
        ],
      },
      {
        heading: "Build-Your-Own Whatever Bowls vs. Signature Classics",
        paragraphs: [
          "If you love choosing every scoop yourself, our Regular Whatever Bowl ($11.99) and Large Whatever Bowl ($14.99) let you mix bases like Acai, Pitaya, Blue Majic, Coco Love, Cacao Wow, Vanilla, or Mango with unlimited fresh fruit, chia pudding, everoats, nut butters, honey, agave, hemp seeds, and cacao nibs.",
          "Prefer a proven favorite in under two minutes? Order ahead online through our Spokane Valley Incentivio menu for fast counter pickup before shifts at MultiCare Valley Hospital, rides along the Appleway Trail, or grocery runs next door.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where is the best place to get an acai bowl in Spokane Valley?",
        answer:
          "Everbowl Spokane Valley at 13216 E. Sprague Ave (west side of the Trader Joe's parking lot, just south of I-90 Exit 289 Pines Rd) serves made-to-order Brazilian acai bowls daily from 7:00 AM to 7:00 PM with free surface parking.",
      },
      {
        question: "How much are acai bowls at Everbowl Spokane Valley?",
        answer:
          "Every signature bowl and build-your-own Whatever Bowl is $11.99 for a Regular or $14.99 for a Large, and our Kids Bowl is $7.99.",
      },
      {
        question: "Are Everbowl's acai bowls dairy-free and gluten-free?",
        answer:
          "Yes, our acai and superfood fruit bases are dairy-free and plant-based, and our bowls use gluten-free granola. Because we also toast artisan rustic bread for melts and toasts in the same kitchen, guests with celiac disease should let our crew know when ordering.",
      },
      {
        question: "Can I order acai bowls online for pickup on E. Sprague Ave?",
        answer:
          "Yes. Use any Order Now button on this page to open the exact item on our Spokane Valley Incentivio menu and schedule quick counter pickup.",
      },
    ],
    relatedSlugs: [
      "pitaya-blue-majic-bowls-spokane",
      "build-your-own-kids-bowls-spokane-valley",
      "healthy-breakfast-spokane-valley",
      "visit-spokane-valley-i90",
    ],
    schemaType: "menu",
    primaryKeyword: "acai bowls spokane valley",
  },
  {
    slug: "pitaya-blue-majic-bowls-spokane",
    navLabel: "Pitaya & Blue Majic",
    kicker: "DRAGON FRUIT & BLUE SPIRULINA",
    titleTag: "Pitaya & Blue Majic Bowls in Spokane Valley | Everbowl",
    metaDescription:
      "Order vibrant pitaya (dragon fruit) & Blue Majic spirulina bowls in Spokane Valley. Try Blue Lagoon, Pitayum & Mango Majic daily 7 AM - 7 PM on Sprague Ave.",
    h1: "Pitaya (Dragon Fruit) & Blue Majic Spirulina Bowls in Spokane Valley",
    lead: "Spokane Valley's dedicated daily bar for bright magenta pitaya bowls and electric-blue spirulina Blue Majic bowls, minutes from Liberty Lake, Veradale, and I-90 Exit 289.",
    heroImage: "/assets/menu/blue-lagoon.webp",
    heroImageAlt:
      "Blue Lagoon bowl layered with Blue Majic spirulina, pitaya, Coco Love, chia pudding, strawberry, pineapple, and coconut",
    heroImageFit: "contain",
    featuredItemIds: [
      "blue-lagoon",
      "pitayum",
      "mango-majic",
      "pitaya-paradise",
      "pitaya-pint",
      "blue-majic-pint",
    ],
    highlights: [
      {
        label: "NO DOWNTOWN DRIVE",
        title: "Skip the 20-Min Commute",
        detail:
          "Valley, Greenacres, and Liberty Lake locals can grab Blue Majic and dragon fruit bowls right on E. Sprague Ave instead of driving to downtown Spokane.",
      },
      {
        label: "BLUE MAJIC",
        title: "E3Live Blue Spirulina",
        detail:
          "Vibrant natural blue phycocyanin extract blended into a mild, refreshing tropical base with zero artificial dyes.",
      },
      {
        label: "PITAYA BASE",
        title: "Bright Tropical Dragon Fruit",
        detail:
          "Lighter and crisper than earthy acai, with subtle berry-melon sweetness that pairs cleanly with pineapple, kiwi, and coconut.",
      },
      {
        label: "PINTS AVAILABLE",
        title: "Take-Home $9.99 Base Pints",
        detail:
          "Keep Pitaya and Blue Majic Base Pints stocked in your freezer for quick smoothie blends and weekend bowls at home.",
      },
    ],
    sections: [
      {
        heading: "Acai vs. Pitaya vs. Blue Majic vs. Coco Love",
        paragraphs: [
          "Guests walking up to our E. Sprague Ave counter often ask how pitaya and Blue Majic compare to traditional Brazilian acai. While acai delivers deep berry-cocoa richness, pitaya (red-fleshed dragon fruit) has a bright magenta color and a clean, mildly sweet tropical profile similar to kiwi and watermelon.",
          "Blue Majic gets its striking sky-blue hue from spirulina phycocyanin extract, paired in our kitchen with crisp fruit bases and coconut-forward Coco Love. Because all four bases are plant-based and dairy-free, you can layer them side by side in signature bowls or mix your own ratios in a Whatever Bowl.",
        ],
        bullets: [
          "Blue Lagoon ($11.99 Reg / $14.99 Lg): Blue Majic, pitaya, Coco Love, chia pudding, strawberry, pineapple, and shredded coconut.",
          "Pitayum ($11.99 Reg / $14.99 Lg): Acai, pitaya, Coco Love, gluten-free granola, banana, pineapple, kiwi, and coconut.",
          "Mango Majic ($11.99 Reg / $14.99 Lg): Mango, Blue Majic, granola, pineapple, strawberry, kiwi, and coconut.",
        ],
      },
      {
        heading: "Smoothies & Freezer Pints for Spokane Valley & Liberty Lake",
        paragraphs: [
          "Prefer to sip your tropical blend on the drive along I-90? Our Pitaya Paradise smoothie blends pitaya and Coco Love base with strawberries, pineapple, and coconut milk ($9.99 Reg / $10.99 Lg). Or grab frozen Pitaya Base Pints and Blue Majic Base Pints ($9.99 each) next door to Trader Joe's so you always have vibrant superfood bases ready after Dishman Hills hikes or Centennial Trail rides.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does a pitaya (dragon fruit) bowl taste like compared to acai?",
        answer:
          "Pitaya is lighter, brighter, and mildly tropical with subtle kiwi-berry notes, whereas acai is deeper, earthier, and slightly cocoa-berry forward.",
      },
      {
        question: "What is Blue Majic in Everbowl's Blue Lagoon and Mango Majic bowls?",
        answer:
          "Blue Majic is a natural blue spirulina extract (phycocyanin) known for antioxidants and a clean, mild tropical taste without fishy spirulina flavor or artificial food coloring.",
      },
      {
        question: "Are pitaya and Blue Majic bowls vegan and dairy-free?",
        answer:
          "Yes. Our Pitaya, Blue Majic, Coco Love, and Acai bases, along with our coconut chia pudding and fresh fruit toppings, are 100% plant-based and dairy-free.",
      },
      {
        question: "Can I mix pitaya and Blue Majic bases in a custom bowl?",
        answer:
          "Yes. Order a Regular or Large Whatever Bowl (or Kids Bowl) and choose any combination of Pitaya, Blue Majic, Acai, Coco Love, Mango, Vanilla, or Cacao Wow bases.",
      },
    ],
    relatedSlugs: [
      "acai-bowls-spokane-valley",
      "smoothies-spokane-valley",
      "gluten-free-vegan-spokane-valley",
      "acai-pints-take-home-desserts-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "pitaya bowl spokane",
  },
  {
    slug: "smoothies-spokane-valley",
    navLabel: "Superfood Smoothies",
    kicker: "BLENDED THICK WITH REAL FRUIT",
    titleTag: "Superfood Smoothies Spokane Valley | Real Fruit | Everbowl",
    metaDescription:
      "Real-fruit superfood smoothies blended thick in Spokane Valley. Order PB Cacao Dream, Pitaya Paradise, Evergreen or custom smoothies daily 7 AM - 7 PM.",
    h1: "Real-Fruit Superfood Smoothies in Spokane Valley",
    lead: "Whole-fruit smoothies blended to order with almond milk, coconut milk, or apple juice and zero dairy sherbet fillers. Open daily 7:00 AM to 7:00 PM at 13216 E. Sprague Ave.",
    heroImage: "/assets/menu/pitaya-paradise.webp",
    heroImageAlt: "Pitaya Paradise superfood smoothie blended with dragon fruit, coconut, strawberry, and pineapple",
    heroImageFit: "contain",
    featuredItemIds: [
      "nanaberry-bliss",
      "pb-cacao-dream",
      "pitaya-paradise",
      "glow-up",
      "evergreen",
      "whatever-smoothie",
      "everfuel-protein-smoothie-nutella",
    ],
    highlights: [
      {
        label: "ZERO SHERBET FILLERS",
        title: "Real Superfood Bases",
        detail:
          "Blended with Vanilla, Cacao Wow, Pitaya, Mango, Coco Love, and Blue Majic bases plus dairy-free milks or apple juice.",
      },
      {
        label: "CUSTOM BOOSTS",
        title: "Protein & Superfood Add-Ins",
        detail:
          "Customize with whey or plant-based pea protein, PB Fit, spinach, spirulina, collagen, turmeric, maca, or greens powder.",
      },
      {
        label: "OPEN 7 AM DAILY",
        title: "Early Morning & Sunday Access",
        detail:
          "Open four hours earlier than mall or Walmart smoothie counters and open all day Sunday from 7:00 AM to 7:00 PM.",
      },
      {
        label: "CLEAR PRICING",
        title: "Regular $9.99 / Large $10.99",
        detail:
          "Consistent Spokane Valley pricing across signature blends and custom Whatever Smoothies.",
      },
    ],
    sections: [
      {
        heading: "Thick Superfood Blends Without the Mall Detour",
        paragraphs: [
          "When you want a fast, real-fruit smoothie in Spokane Valley, trekking across Spokane Valley Mall or waiting until mid-morning eats up your day. Our E. Sprague Ave counter sits right next to Trader Joe's and 9Round Fitness, two minutes off I-90 Exit 289, and starts blending at 7:00 AM sharp seven days a week.",
          "Every smoothie starts with real superfood bases rather than sugary frozen yogurt or sherbet scoops. Choose Nanaberry Bliss for classic strawberry-banana comfort, PB Cacao Dream for peanut butter and cacao nib richness, Pitaya Paradise for tropical dragon fruit, Glow Up for mango-pineapple brightness, or Evergreen for spinach, Blue Majic, and mango.",
        ],
        bullets: [
          "Plant-based blends: Nanaberry Bliss, PB Cacao Dream, Pitaya Paradise, Glow Up, and Evergreen all use dairy-free bases and almond milk, coconut milk, or apple juice.",
          "High-protein option: everFuel Protein Smoothie ft. nutella blends Cacao Wow, frozen strawberries, almond milk, and whey protein in a Nutella-drizzled cup.",
          "Build-your-own Whatever Smoothie ($9.99 Reg / $10.99 Lg) lets you pick exact bases, fruits, and functional add-ins.",
        ],
      },
      {
        heading: "Post-Workout, Commuter & Afternoon Energy on Sprague Ave",
        paragraphs: [
          "Athletes walking out of 9Round next door or Planet Fitness one block west can add whey protein, plant-based pea protein, or PB Fit right at the counter. Need lunch on the move between MultiCare Valley Hospital and Liberty Lake? Pair any smoothie with a hot Chicken Pesto Provolone Melt or Classic Avocado Toast.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are Everbowl Spokane Valley smoothies made with real fruit and dairy-free milk?",
        answer:
          "Yes. Our signature smoothies use real fruit, plant-based superfood bases, and almond milk, coconut milk, or apple juice with no dairy sherbet or ice cream fillers.",
      },
      {
        question: "Can I add whey or plant-based pea protein to any smoothie?",
        answer:
          "Yes. You can add whey protein, plant-based pea protein, PB Fit, spinach, spirulina, collagen, and other boosts to any signature or Whatever Smoothie.",
      },
      {
        question: "What smoothies are best for green veggies or tropical flavor?",
        answer:
          "Order Evergreen (Blue Majic, Coco Love, mango, pineapple, spinach, and apple juice) for greens, or Pitaya Paradise and Glow Up for bright tropical fruit flavor.",
      },
      {
        question: "Can I order smoothies ahead for fast pickup in Spokane Valley?",
        answer:
          "Yes. Tap Order Now on any smoothie card above to jump straight to that drink on our Spokane Valley Incentivio menu and grab it right at the counter.",
      },
    ],
    relatedSlugs: [
      "high-protein-greek-yogurt-everfuel-spokane",
      "pitaya-blue-majic-bowls-spokane",
      "gluten-free-vegan-spokane-valley",
      "matcha-cold-brew-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "smoothies spokane valley",
  },
  {
    slug: "avocado-toast-spokane-valley",
    navLabel: "Avocado Toast",
    kicker: "TOASTED ARTISAN RUSTIC BREAD",
    titleTag: "Avocado Toast & Artisan Toast in Spokane Valley | Everbowl",
    metaDescription:
      "Fresh house-made avocado toast, bruschetta & Nutella banana toast on toasted artisan rustic bread in Spokane Valley. Open daily 7 AM - 7 PM on Sprague.",
    h1: "House-Made Avocado Toast & Artisan Toast in Spokane Valley",
    lead: "Crisp toasted artisan rustic bread layered with house-made avocado spread, marinated tomatoes and basil, or Nutella and fresh fruit, served all day from 7:00 AM to 7:00 PM on E. Sprague Ave.",
    heroImage: "/assets/menu/classic-avocado-toast.webp",
    heroImageAlt:
      "Classic Avocado Toast on toasted artisan rustic bread with house-made avocado spread, everything seasoning, chili flakes, and honey",
    heroImageFit: "contain",
    featuredItemIds: [
      "classic-avocado-toast",
      "bruschetta-avocado-toast",
      "nutella-banana-toast",
      "everfuel-toast-nutella",
      "whatever-toast",
    ],
    highlights: [
      {
        label: "ALL-DAY $6.99 - $7.99",
        title: "Faster Than Sit-Down Brunch",
        detail:
          "Skip the 40-minute downtown weekend brunch wait and pick up fresh toasted rustic bread in minutes right beside Trader Joe's.",
      },
      {
        label: "HOUSE AVOCADO SPREAD",
        title: "Classic or Bruschetta Style",
        detail:
          "Choose Classic Avocado Toast ($6.99) with everything seasoning, chili flakes, and honey, or Bruschetta ($7.99) with tomatoes, basil, and balsamic glaze.",
      },
      {
        label: "SWEET OPTIONS",
        title: "Nutella & Fruit Artisan Toasts",
        detail:
          "Try Nutella Banana Toast ($6.99) or Strawberry and Banana Toast ft. nutella ($6.99) with GF granola and cacao nibs.",
      },
      {
        label: "CUSTOM BUILD",
        title: "Whatever Toast ($6.99)",
        detail:
          "Start with warm rustic artisan bread and choose your own spreads, fruits, seeds, and drizzles.",
      },
    ],
    sections: [
      {
        heading: "Fresh Avocado Toast in Spokane Valley Starting at 7:00 AM",
        paragraphs: [
          "Most Spokane Valley mornings force a choice between drive-thru pastries and a long sit-down brunch drive toward downtown Spokane. At Everbowl Spokane Valley, our artisan toast menu runs straight from 7:00 AM until 7:00 PM every day of the week, including Sundays.",
          "Our Classic Avocado Toast ($6.99) pairs thick toasted rustic artisan bread with house-made avocado spread, everything seasoning, crushed chili flakes, and a light honey drizzle. If you want savory brightness, Bruschetta Avocado Toast ($7.99) layers marinated tomatoes, fresh basil, and tangy balsamic glaze over avocado spread.",
        ],
        bullets: [
          "Pair Classic or Bruschetta Avocado Toast with Cold Brew ($4.99) or Iced Matcha ($4.99) for a balanced Spokane Valley breakfast under $13.",
          "Looking for a sweet afternoon pick-me-up after shopping at Trader Joe's? Nutella Banana Toast and Strawberry and Banana Toast ft. nutella bring crunch with gluten-free granola and cacao nibs.",
          "Vegan tip: Bruschetta Avocado Toast is plant-based as prepared, and Classic Avocado Toast can easily be ordered without honey.",
        ],
      },
      {
        heading: "Easy Grab-and-Go Off E. Sprague Ave & I-90 Exit 289",
        paragraphs: [
          "On the way to MultiCare Valley Hospital, commuting east to Liberty Lake and Post Falls, or picking up lunch between meetings along Sprague Ave, online ordering lets you walk right in and grab crisp warm toast without waiting for table service.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I get fresh avocado toast in Spokane Valley?",
        answer:
          "Everbowl Spokane Valley at 13216 E. Sprague Ave (west side of the Trader Joe's parking lot) serves Classic Avocado Toast ($6.99), Bruschetta Avocado Toast ($7.99), and custom Whatever Toast ($6.99) daily from 7:00 AM to 7:00 PM.",
      },
      {
        question: "Can I make Everbowl's avocado toast vegan?",
        answer:
          "Yes. Bruschetta Avocado Toast is naturally plant-based, and you can request Classic Avocado Toast without honey.",
      },
      {
        question: "What bread is used for Everbowl's artisan toast?",
        answer:
          "All of our signature and custom toasts are built on thick-cut toasted artisan rustic bread.",
      },
      {
        question: "Is avocado toast served all day until 7:00 PM?",
        answer:
          "Yes. Every toast item is available all day from 7:00 AM opening until 7:00 PM close, seven days a week.",
      },
    ],
    relatedSlugs: [
      "breakfast-sandwiches-melts-spokane-valley",
      "matcha-cold-brew-spokane-valley",
      "healthy-breakfast-spokane-valley",
      "gluten-free-vegan-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "avocado toast spokane valley",
  },
  {
    slug: "breakfast-sandwiches-melts-spokane-valley",
    navLabel: "Hot Melts",
    kicker: "GRIDDLED HOT ALL DAY",
    titleTag: "Hot Melts & Breakfast Sandwiches Spokane Valley | Everbowl",
    metaDescription:
      "Griddled Bacon Egg & Cheddar, Pesto Egg, Chicken Pesto & Chicken Chipotle Melts on rustic bread in Spokane Valley. Served hot daily 7 AM - 7 PM on Sprague.",
    h1: "Griddled Hot Melts & Breakfast Sandwiches in Spokane Valley",
    lead: "Hot off the griddle from 7:00 AM to 7:00 PM every day: two-egg breakfast melts and grilled white-meat chicken melts on toasted artisan rustic bread at 13216 E. Sprague Ave.",
    heroImage: "/assets/menu/bacon-egg-cheddar-melt.jpg",
    heroImageAlt:
      "Bacon Egg and Cheddar Melt with two griddled eggs, crispy bacon, and melted cheddar on toasted artisan rustic bread",
    heroImageFit: "contain",
    featuredItemIds: [
      "bacon-egg-cheddar-melt",
      "pesto-egg-provolone-melt",
      "chicken-pesto-provolone-melt",
      "chicken-chipotle-cheddar-melt",
    ],
    highlights: [
      {
        label: "MORNING EGG MELTS",
        title: "$10.49 Griddled All Day",
        detail:
          "Bacon Egg & Cheddar and vegetarian Pesto Egg & Provolone start with two freshly griddled eggs on toasted rustic bread.",
      },
      {
        label: "CHICKEN LUNCH MELTS",
        title: "$12.99 White-Meat Chicken",
        detail:
          "Chicken Pesto Provolone and Chicken Chipotle Cheddar deliver hot savory protein for Sprague Ave and MultiCare Valley Hospital lunches.",
      },
      {
        label: "WARM INLAND WINTERS",
        title: "Not Just Cold Bowls",
        detail:
          "Pair a steaming hot melt with cold brew or a half-family bowl spread so everyone in your car gets what they crave.",
      },
      {
        label: "7 AM - 7 PM DAILY",
        title: "Breakfast or Dinner Melts",
        detail:
          "No 10:30 AM cutoff: order a hot Bacon Egg & Cheddar Melt at 7:15 AM or 4:30 PM any day of the week.",
      },
    ],
    sections: [
      {
        heading: "Hot Breakfast Sandwiches & Chicken Melts Off I-90 Exit 289",
        paragraphs: [
          "Many Spokane Valley neighbors think of Everbowl strictly for chilled acai bowls, which makes our hot griddle menu one of E. Sprague Ave's best-kept secrets during crisp Inland Northwest mornings and winter afternoons. Every melt is pressed hot on thick artisan rustic bread and ready in minutes.",
          "Start your morning commute off Pines Road with our Bacon Egg & Cheddar Melt ($10.49) or vegetarian Pesto Egg & Provolone Melt ($10.49), each made with two griddled eggs and melted cheese. Later in the day, Chicken Pesto Provolone Melt ($12.99) and Chicken Chipotle Cheddar Melt ($12.99) serve fast, satisfying hot lunches without deep-fried sides.",
        ],
        bullets: [
          "Bacon Egg & Cheddar Melt ($10.49): Two griddled eggs, crispy bacon, and melted cheddar on toasted artisan rustic bread.",
          "Pesto Egg & Provolone Melt ($10.49): Two griddled eggs, provolone, and basil pesto for a savory vegetarian breakfast.",
          "Chicken Pesto Provolone Melt ($12.99) & Chicken Chipotle Cheddar Melt ($12.99): Grilled white meat chicken breast melted with provolone pesto or creamy chipotle cheddar.",
        ],
      },
      {
        heading: "Fast Pairings for MultiCare Staff, Commuters & Families",
        paragraphs: [
          "Because one person in your crew might want a hot savory Chicken Chipotle Cheddar Melt while another wants a Blue Lagoon bowl or Iced Strawberry Matcha, Everbowl solves mixed-craving lunches in one quick stop beside Trader Joe's. Order ahead online so your hot melt comes straight off the griddle as you arrive.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Everbowl Spokane Valley serve hot food and breakfast sandwiches?",
        answer:
          "Yes. We grill four hot melts on toasted artisan rustic bread: Bacon Egg & Cheddar ($10.49), Pesto Egg & Provolone ($10.49), Chicken Pesto Provolone ($12.99), and Chicken Chipotle Cheddar ($12.99).",
      },
      {
        question: "Are breakfast egg melts served all day or only in the morning?",
        answer:
          "All four melts are served all day from 7:00 AM to 7:00 PM, seven days a week, with no morning cutoff.",
      },
      {
        question: "Which Spokane Valley melt is vegetarian?",
        answer:
          "Our Pesto Egg & Provolone Melt ($10.49) is made with two griddled eggs, provolone cheese, and pesto on toasted rustic bread with no meat.",
      },
      {
        question: "Can I pair a hot chicken melt with a smoothie or cold brew for lunch near Pines Rd?",
        answer:
          "Yes. Many guests order a Chicken Pesto Provolone or Chicken Chipotle Cheddar Melt alongside Cold Brew, Iced Matcha, or a Regular smoothie for quick pickup right off Pines Rd and E. Sprague Ave.",
      },
    ],
    relatedSlugs: [
      "avocado-toast-spokane-valley",
      "healthy-breakfast-spokane-valley",
      "matcha-cold-brew-spokane-valley",
      "catering-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "breakfast sandwiches spokane valley",
  },
  {
    slug: "matcha-cold-brew-spokane-valley",
    navLabel: "Matcha & Cold Brew",
    kicker: "DAIRY-FREE MATCHA & COLD FOAM COFFEE",
    titleTag: "Iced Matcha, Cold Brew & Lemonades Spokane Valley | Everbowl",
    metaDescription:
      "Organic Iced & Strawberry Matcha with dairy-free milk, Cold Brew with PB Protein, Cacao or Cinnamon Cold Foam & Dragon Fruit Lemonade. Daily 7 AM - 7 PM.",
    h1: "Organic Iced Matcha, Cold Brew & Craft Lemonades in Spokane Valley",
    lead: "Skip downtown coffee parking and sugary drive-thru syrups. Grab dairy-free Iced Strawberry Matcha, Protein Cold Foam Cold Brew, Ice Blended Coffees, and Dragon Fruit Lemonade from 7:00 AM to 7:00 PM at 13216 E. Sprague Ave.",
    heroImage: "/assets/menu/iced-strawberry-matcha.png",
    heroImageAlt: "Layered Iced Strawberry Matcha made with real strawberry and dairy-free milk",
    heroImageFit: "contain",
    featuredItemIds: [
      "iced-strawberry-matcha",
      "iced-matcha",
      "ice-blended-matcha",
      "ice-blended-strawberry-matcha",
      "cold-brew",
      "cold-brew-cinnamon-foam",
      "cold-brew-cacao-foam",
      "cold-brew-pb-foam",
      "cinnamon-ice-blended-coffee",
      "cacao-ice-blended-coffee",
      "pb-protein-ice-blended-coffee",
      "strawberry-lemonade",
      "dragon-fruit-lemonade",
    ],
    highlights: [
      {
        label: "VIRAL FAVORITE",
        title: "Iced Strawberry Matcha",
        detail:
          "Layered organic matcha with real strawberry and dairy-free milk ($6.99 Reg / $7.99 Lg), iced or ice-blended.",
      },
      {
        label: "PROTEIN COLD FOAM",
        title: "Cinnamon, Cacao & PB Foam",
        detail:
          "Smooth cold brew topped with Cinnamon, Cacao, or Peanut Butter Cold Foam ($6.99 Reg / $7.99 Lg) starting at 7:00 AM.",
      },
      {
        label: "GYM COFFEE",
        title: "PB Protein Ice Blended",
        detail:
          "Ice blended coffee with peanut butter and protein ($6.99 / $7.99), steps from 9Round Fitness and 1 block from Planet Fitness.",
      },
      {
        label: "CAFFEINE-FREE",
        title: "House Fruit Lemonades",
        detail:
          "Chilled Strawberry Lemonade and Dragon Fruit Lemonade ($3.99 Reg / $4.49 Lg) for kids and afternoon refreshers.",
      },
    ],
    sections: [
      {
        heading: "Dairy-Free Matcha & Real-Food Pairings on E. Sprague Ave",
        paragraphs: [
          "Finding crisp, non-chalky iced matcha or layered Iced Strawberry Matcha in Spokane Valley usually meant driving into downtown Spokane or sitting in a drive-thru lane with nothing healthier than a muffin to eat alongside it. Everbowl Spokane Valley pours organic matcha with dairy-free milk all day starting at 7:00 AM, paired steps away from hot egg melts, avocado toast, and acai bowls.",
          "Order Iced Matcha ($4.99 Reg / $5.99 Lg) for clean, steady morning focus, or step up to Iced Strawberry Matcha ($6.99 / $7.99) and Ice Blended Strawberry Matcha ($6.99 / $7.99) swirled with real strawberry.",
        ],
        bullets: [
          "Cold Brew lineup: Classic Cold Brew ($4.99 / $5.99) plus Cold Brew with Cinnamon, Cacao, or Peanut Butter Cold Foam ($6.99 / $7.99).",
          "Ice Blended Coffees: Cinnamon, Cacao, and Peanut Butter Protein Ice Blended Coffee ($6.99 / $7.99) for thicker post-workout or warm-weather coffee.",
          "Caffeine-free sips: Strawberry Lemonade ($3.99 / $4.49) and Dragon Fruit Lemonade ($3.99 / $4.49) keep kids and non-coffee drinkers happy.",
        ],
      },
      {
        heading: "Built for Early Commuters, Students & Sprague Ave Shoppers",
        paragraphs: [
          "Because we share the Trader Joe's parking plaza right off I-90 Exit 289, you can tap Order Now on your phone, walk inside for a zero-wait pickup, and pair a Cold Brew with Peanut Butter Cold Foam with a Classic Avocado Toast or Bacon Egg & Cheddar Melt before work.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I find Iced Strawberry Matcha in Spokane Valley?",
        answer:
          "Everbowl Spokane Valley at 13216 E. Sprague Ave serves both Iced Strawberry Matcha ($6.99 Reg / $7.99 Lg) and Ice Blended Strawberry Matcha daily from 7:00 AM to 7:00 PM.",
      },
      {
        question: "Is Everbowl's iced matcha made with dairy-free milk?",
        answer:
          "Yes. All four of our Iced and Ice Blended Matcha drinks are prepared with dairy-free milk.",
      },
      {
        question: "What cold foam flavors are available on Cold Brew at Everbowl Spokane Valley?",
        answer:
          "Choose from Cinnamon Cold Foam, Cacao Cold Foam, or Peanut Butter Cold Foam over chilled Cold Brew ($6.99 Reg / $7.99 Lg).",
      },
      {
        question: "Do you offer caffeine-free refreshers?",
        answer:
          "Yes. We serve chilled Strawberry Lemonade ($3.99 Reg / $4.49 Lg) and Dragon Fruit Lemonade ($3.99 Reg / $4.49 Lg) all day.",
      },
    ],
    relatedSlugs: [
      "avocado-toast-spokane-valley",
      "high-protein-greek-yogurt-everfuel-spokane",
      "healthy-breakfast-spokane-valley",
      "gluten-free-vegan-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "iced matcha spokane valley",
  },
  {
    slug: "chia-pudding-overnight-oats-spokane",
    navLabel: "Oats & Chia Bowls",
    kicker: "MADE-TO-ORDER GRAINS & SEEDS",
    titleTag: "Overnight Oats & Chia Pudding Bowls in Spokane | Everbowl",
    metaDescription:
      "Made-to-order Overnight Oats (everoats) & Coconut Chia Pudding bowls in Spokane Valley for $7.99. Customize with fruit & nut butters daily 7 AM - 7 PM.",
    h1: "Made-to-Order Overnight Oats & Chia Pudding Bowls in Spokane Valley",
    lead: "No guessing which coffee shop fridge still has a cup left. Customize fresh Oats Whatever Bowls ($7.99) and Chia Pudding Whatever Bowls ($7.99) with real fruit, seeds, and nut butters daily 7:00 AM - 7:00 PM.",
    heroImage: "/assets/menu/oats-whatever-bowl.jpg",
    heroImageAlt:
      "Oats Whatever Bowl topped with sliced bananas, berries, cinnamon, and crunchy granola",
    heroImageFit: "contain",
    featuredItemIds: [
      "oats-whatever-bowl",
      "chia-pudding-whatever-bowl",
      "berry-boost",
      "blue-lagoon",
      "nutty-butty",
    ],
    highlights: [
      {
        label: "EVERYDAY VALUE",
        title: "$7.99 Custom Bowls",
        detail:
          "Both the Oats Whatever Bowl and Chia Pudding Whatever Bowl are $7.99 with your choice of fresh fruit and crunch toppings.",
      },
      {
        label: "COCONUT CHIA",
        title: "Dairy-Free & Omega-Rich",
        detail:
          "House chia pudding made with chia seeds and coconut milk for steady fiber and clean plant-based energy.",
      },
      {
        label: "ALMOND MILK EVEROATS",
        title: "Oats, Agave & Cinnamon",
        detail:
          "Chilled overnight everoats steeped with almond milk, light agave, and cinnamon, never dry or gummy.",
      },
      {
        label: "SIGNATURE HYBRIDS",
        title: "Berry Boost, Blue Lagoon & Nutty Butty",
        detail:
          "Want cold-blended fruit bases too? Those signature bowls layer chia pudding or everoats right alongside acai, Blue Majic, or vanilla.",
      },
    ],
    sections: [
      {
        heading: "Fresh Overnight Oats & Chia Pudding Without Pre-Packaged Plastic",
        paragraphs: [
          "Across Spokane and Spokane Valley, finding fresh overnight oats or chia pudding usually means hoping a random pastry case has a leftover jar from two days ago. At Everbowl Spokane Valley, both our house chia pudding and everoats are prepared fresh and customized right in front of you starting at 7:00 AM every morning.",
          "Our Oats Whatever Bowl ($7.99) starts with chilled everoats steeped in almond milk, agave, and cinnamon, ready for sliced bananas, strawberries, blueberries, peanut butter, almond butter, pumpkin seeds, or cacao nibs. Our Chia Pudding Whatever Bowl ($7.99) starts with thick coconut-milk chia pudding for a naturally dairy-free, gluten-free morning meal.",
        ],
        bullets: [
          "Try Berry Boost ($11.99 / $14.99) if you want house chia pudding layered under Brazilian acai, banana, strawberry, blueberry, and goji berries.",
          "Try Blue Lagoon ($11.99 / $14.99) for chia pudding paired with Blue Majic, pitaya, Coco Love, pineapple, and coconut.",
          "Try Nutty Butty ($11.99 / $14.99) for everoats layered with Vanilla base, peanut butter, almond butter, almonds, and cinnamon.",
        ],
      },
      {
        heading: "Ideal Before Work, Trail Runs & MultiCare Shifts",
        paragraphs: [
          "Located right on E. Sprague Ave next to Trader Joe's and minutes from the Appleway Trail and Dishman Hills, our oats and chia bowls digest lightly before cardio while holding you through lunch. Order ahead on Incentivio and swing in before 8:00 AM without slowing down your commute.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I buy fresh overnight oats in Spokane or Spokane Valley?",
        answer:
          "Everbowl Spokane Valley at 13216 E. Sprague Ave serves made-to-order Oats Whatever Bowls ($7.99) daily from 7:00 AM to 7:00 PM with your choice of fresh fruit and toppings.",
      },
      {
        question: "Is Everbowl's chia pudding dairy-free and vegan?",
        answer:
          "Yes. Our house chia pudding is made with chia seeds and coconut milk, making it naturally dairy-free, gluten-free, and plant-based.",
      },
      {
        question: "What milk is used in the Overnight Oats Whatever Bowl?",
        answer:
          "Our everoats overnight oats are prepared with almond milk, lightly sweetened with agave, and finished with cinnamon.",
      },
      {
        question: "Can I add fresh berries, peanut butter, or hemp seeds to my oats or chia bowl?",
        answer:
          "Yes. Both the Oats Whatever Bowl and Chia Pudding Whatever Bowl include your choice of fresh fruits and counter toppings including peanut butter, almond butter, hemp seeds, chia seeds, and cacao nibs.",
      },
    ],
    relatedSlugs: [
      "gluten-free-vegan-spokane-valley",
      "healthy-breakfast-spokane-valley",
      "acai-bowls-spokane-valley",
      "high-protein-greek-yogurt-everfuel-spokane",
    ],
    schemaType: "menu",
    primaryKeyword: "overnight oats spokane",
  },
  {
    slug: "high-protein-greek-yogurt-everfuel-spokane",
    navLabel: "High-Protein & everFuel",
    kicker: "POST-WORKOUT & MACRO FUEL",
    titleTag: "High-Protein Greek Yogurt & everFuel Bowls Spokane Valley",
    metaDescription:
      "Post-workout fuel in Spokane Valley: high-protein Greek Yogurt Bowls, everFuel ft. Nutella smoothies & protein cold brew near 9Round & Planet Fitness.",
    h1: "High-Protein Greek Yogurt Bowls & everFuel Protein Menu in Spokane Valley",
    lead: "Built for Spokane Valley gym mornings and afternoon recovery: high-protein plain nonfat Greek yogurt bowls, whey protein smoothies and cold brew ft. Nutella, and plant-based protein add-ins steps from 9Round and Planet Fitness.",
    heroImage: "/assets/menu/greek-yogurt-bowl.png",
    heroImageAlt:
      "High-protein Greek Yogurt Bowl topped with strawberries, bananas, blueberries, gluten-free granola, and creamy peanut butter",
    heroImageFit: "contain",
    featuredItemIds: [
      "greek-yogurt-bowl",
      "everfuel-greek-yogurt-nutella",
      "everfuel-protein-smoothie-nutella",
      "everfuel-cold-brew-nutella",
      "everfuel-toast-nutella",
      "pb-protein-ice-blended-coffee",
      "cold-brew-pb-foam",
      "pb-everbowl",
      "nutty-butty",
    ],
    highlights: [
      {
        label: "NEXT DOOR TO GYMS",
        title: "9Round & Planet Fitness",
        detail:
          "Literally next door to 9Round Fitness (13220 E. Sprague Ave), 1 block from Planet Fitness, and 1 mile west of Spokane Fitness Center.",
      },
      {
        label: "GREEK YOGURT BOWLS",
        title: "High-Protein Nonfat Yogurt",
        detail:
          "Plain nonfat Greek yogurt topped with GF granola, strawberries, bananas, blueberries, and peanut butter or Nutella.",
      },
      {
        label: "WHEY OR PLANT PROTEIN",
        title: "Flexible Macro Boosts",
        detail:
          "Order whey protein inside everFuel smoothies and cold brew, or customize bowls with plant-based pea protein, PB Fit, hemp, and nut butters.",
      },
      {
        label: "OPEN 7 AM DAILY",
        title: "Early Training Fuel",
        detail:
          "Open right after 6:00 AM and 7:00 AM classes, seven days a week, including Sunday morning Appleway Trail runs.",
      },
    ],
    sections: [
      {
        heading: "Spokane Valley's Post-Workout Refuel Stop on E. Sprague Ave",
        paragraphs: [
          "Other regional high-protein bowl shops sit up on North Division or out in Post Falls, leaving Spokane Valley athletes with gas-station shakes after early sessions. Everbowl Spokane Valley is right beside 9Round Fitness at 13216 E. Sprague Ave, one block east of Planet Fitness, and minutes from MUV Fitness, Spokane Fitness Center, and the Appleway and Centennial Trails.",
          "Our Greek Yogurt Bowl ($9.99 Reg / $11.49 Lg) layers high-protein plain nonfat Greek yogurt with gluten-free granola, strawberries, bananas, blueberries, and creamy peanut butter. Want a chocolate-hazelnut reward that still packs protein? Explore the everFuel ft. nutella lineup.",
        ],
        bullets: [
          "everFuel Greek Yogurt Bowl ft. nutella ($9.99 Reg / $10.49 Lg): Nonfat Greek yogurt, GF granola, strawberries, bananas, and Nutella.",
          "everFuel Protein Smoothie ft. nutella ($9.99 Reg / $10.99 Lg): Cacao Wow, frozen strawberries, almond milk, and whey protein in a Nutella-drizzled cup.",
          "everFuel Ice Blended Cold Brew ft. nutella ($8.99 Reg / $10.99 Lg): Vanilla base, cold brew, almond milk, whey protein, Nutella, and cacao nibs.",
          "Savory option: Chicken Pesto Provolone Melt or Chicken Chipotle Cheddar Melt ($12.99) with grilled white meat chicken breast.",
        ],
      },
      {
        heading: "Plant-Based Protein & Custom Macro Tweaks",
        paragraphs: [
          "Prefer dairy-free recovery? Build a PB Everbowl ($11.99 / $14.99) or Nutty Butty ($11.99 / $14.99), grab a Peanut Butter Protein Ice Blended Coffee ($6.99 / $7.99), or add plant-based pea protein, PB Fit, hemp seeds, and chia seeds to any smoothie.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are the highest-protein bowls and drinks at Everbowl Spokane Valley?",
        answer:
          "Top protein picks include the Greek Yogurt Bowl, everFuel Greek Yogurt Bowl ft. nutella, everFuel Protein Smoothie ft. nutella, everFuel Ice Blended Cold Brew ft. nutella, Peanut Butter Protein Ice Blended Coffee, and our Chicken Pesto and Chipotle Melts.",
      },
      {
        question: "Can I get plant-based protein instead of whey protein?",
        answer:
          "Yes. We offer plant-based pea protein, PB Fit, hemp seeds, chia seeds, peanut butter, and almond butter to boost dairy-free bowls and smoothies.",
      },
      {
        question: "Is there a healthy post-workout spot near Planet Fitness and 9Round on E. Sprague Ave?",
        answer:
          "Yes. Everbowl Spokane Valley at 13216 E. Sprague Ave is directly next door to 9Round Fitness and one block east of Planet Fitness, open daily at 7:00 AM.",
      },
      {
        question: "Is the Greek Yogurt Bowl made with gluten-free granola?",
        answer:
          "Yes. Both the Greek Yogurt Bowl and the everFuel Greek Yogurt Bowl ft. nutella use gluten-free granola.",
      },
    ],
    relatedSlugs: [
      "smoothies-spokane-valley",
      "breakfast-sandwiches-melts-spokane-valley",
      "matcha-cold-brew-spokane-valley",
      "acai-bowls-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "high protein breakfast spokane valley",
  },
  {
    slug: "acai-pints-take-home-desserts-spokane-valley",
    navLabel: "Take-Home Pints",
    kicker: "DAIRY-FREE FREEZER PINTS & EVERWICH",
    titleTag: "Take-Home Acai, Pitaya & Ube Pints Spokane Valley | Everbowl",
    metaDescription:
      "Stock your freezer with 10 dairy-free Everbowl Base Pints ($9.99): Acai, Pitaya, Blue Majic, Cacao, Ube & Guava, plus Vanilla Everwich by Trader Joe's.",
    h1: "Take-Home Acai, Ube & Superfood Base Pints in Spokane Valley",
    lead: "Right in the Trader Joe's parking lot at 13216 E. Sprague Ave: grab 10 plant-based, dairy-free Take Me Home Base Pints ($9.99) including Acai, Pitaya, Blue Majic, and limited-time Ube, plus the vegan Vanilla Everwich ($5.49).",
    heroImage: "/assets/menu/ube-pint.webp",
    heroImageAlt: "Everbowl Ube Base Pint dairy-free take-home superfood dessert pint",
    heroImageFit: "contain",
    featuredItemIds: [
      "acai-pint",
      "pitaya-pint",
      "blue-majic-pint",
      "cacao-wow-pint",
      "coco-love-pint",
      "vanilla-pint",
      "mango-pint",
      "ube-pint",
      "guava-pint",
      "pineapple-pint",
      "vanilla-everwich",
    ],
    highlights: [
      {
        label: "100% DAIRY-FREE PINTS",
        title: "Plant-Based Freezer Treats",
        detail:
          "Every Take Me Home Base Pint is vegan and dairy-free, delivering thick scoopable fruit and superfood bases without heavy cream.",
      },
      {
        label: "10 FLAVORS AT $9.99",
        title: "Everyday & Limited-Time Pints",
        detail:
          "Seven core bases plus seasonal Ube, Guava, and Pineapple pints while limited-time stock lasts.",
      },
      {
        label: "VEGAN SANDWICH",
        title: "Vanilla Everwich ($5.49)",
        detail:
          "Smooth dairy-free vanilla base tucked between two soft vegan oatmeal cookies for an easy evening treat.",
      },
      {
        label: "BY TRADER JOE'S",
        title: "One Parking Lot Stop",
        detail:
          "Finish your Trader Joe's grocery run on Sprague Ave and swing over to our counter for dairy-free pints before heading home.",
      },
    ],
    sections: [
      {
        heading: "Dairy-Free Ube, Acai & Tropical Pints Next Door to Trader Joe's",
        paragraphs: [
          "Spokane Valley shoppers routinely hunt freezer aisles for ube desserts and acai tubs, only to find dairy ice cream bases or watery smoothie packs. Everbowl's Take Me Homes lineup gives you ten full 16-ounce superfood pints ($9.99 each) packed straight from the exact dairy-free bases we scoop on our counter line.",
          "Pick up Acai, Pitaya, Blue Majic, Cacao Wow, Coco Love, Vanilla, or Mango any day of the week, plus limited-time tropical favorites Guava, Ube, and Pineapple. Want an instant handheld dessert for the drive home? Grab a Vanilla Everwich ($5.49) made with vanilla base between two vegan oatmeal cookies.",
        ],
        bullets: [
          "All-week flavors ($9.99): Acai, Pitaya, Blue Majic, Cacao Wow, Coco Love, Vanilla, and Mango Base Pints.",
          "Limited-time flavors ($9.99): Ube Base Pint, Guava Base Pint, and Pineapple Base Pint.",
          "How to serve at home: Let a pint rest on your kitchen counter for 10 to 15 minutes until scoopable, then top with sliced banana, berries, granola, or peanut butter.",
        ],
      },
      {
        heading: "Stock Up for Family Movie Nights & Healthy Hosting",
        paragraphs: [
          "Keep two or three pints in your Spokane Valley freezer for fast morning bowls before school, post-run recovery, or dairy-free dessert bars when friends visit from Liberty Lake or Coeur d'Alene. Order pints online ahead of your grocery trip and pick them up cold in seconds.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I buy acai or dairy-free ube pints in Spokane Valley?",
        answer:
          "Everbowl Spokane Valley at 13216 E. Sprague Ave (west side of the Trader Joe's parking lot) carries 10 Take Me Home Base Pints for $9.99 each, including Acai, Pitaya, Blue Majic, and limited-time Ube, Guava, and Pineapple.",
      },
      {
        question: "Are Everbowl Take Me Home base pints vegan and dairy-free?",
        answer:
          "Yes. All ten Take Me Home Base Pints are made with plant-based, dairy-free superfood bases.",
      },
      {
        question: "How do I thaw and scoop an Everbowl pint at home?",
        answer:
          "Set the pint on the counter for 10 to 15 minutes (or run the outside briefly under warm water) until it softens to a thick, spoonable sorbet texture, then add your favorite fruit and granola.",
      },
      {
        question: "What is a Vanilla Everwich and is it vegan?",
        answer:
          "The Vanilla Everwich ($5.49) sandwiches our dairy-free Vanilla superfood base between two vegan oatmeal cookies.",
      },
    ],
    relatedSlugs: [
      "gluten-free-vegan-spokane-valley",
      "pitaya-blue-majic-bowls-spokane",
      "catering-spokane-valley",
      "visit-spokane-valley-i90",
    ],
    schemaType: "menu",
    primaryKeyword: "acai pints spokane",
  },
  {
    slug: "healthy-breakfast-spokane-valley",
    navLabel: "7 AM Healthy Breakfast",
    kicker: "OPEN AT 7:00 AM DAILY",
    titleTag: "Healthy Breakfast Open 7 AM Daily Spokane Valley | Everbowl",
    metaDescription:
      "Start early with healthy breakfast in Spokane Valley, open daily at 7:00 AM including Sundays. Acai bowls, hot egg melts, avocado toast, oats & cold brew.",
    h1: "Healthy Breakfast Open at 7:00 AM Daily in Spokane Valley",
    lead: "Nearly every specialty juice and bowl shop in Spokane Valley opens at 8:00 AM to 11:00 AM or closes on Sundays. Everbowl opens at 7:00 AM sharp all 7 days a week at 13216 E. Sprague Ave.",
    heroImage: "/assets/brand/topping-bar-build.jpg",
    heroImageAlt:
      "Everbowl Spokane Valley prep line stocked with fresh strawberries, blueberries, kiwi, and gluten-free granola for 7 AM breakfast",
    heroImageFit: "cover",
    featuredItemIds: [
      "bacon-egg-cheddar-melt",
      "pesto-egg-provolone-melt",
      "classic-avocado-toast",
      "oats-whatever-bowl",
      "chia-pudding-whatever-bowl",
      "greek-yogurt-bowl",
      "everbowl",
      "cold-brew-cinnamon-foam",
      "iced-matcha",
    ],
    highlights: [
      {
        label: "EARLIEST HEALTHY STOP",
        title: "7:00 AM Every Morning",
        detail:
          "Beats 8 AM weekday cafes, 10 AM mall shops, and 11 AM strip-center lunch spots along E. Sprague Ave.",
      },
      {
        label: "OPEN SUNDAYS 7 AM",
        title: "Never Closed on Weekends",
        detail:
          "Both Beans & Berries and Liberty Lake Juice Company close Sundays; we stay open 7:00 AM to 7:00 PM seven days a week.",
      },
      {
        label: "HOT OR COLD",
        title: "Eggs, Toast, Oats & Bowls",
        detail:
          "Choose hot griddled egg melts, house avocado toast, warm-spiced overnight oats, Greek yogurt, or cold-blended acai bowls.",
      },
      {
        label: "I-90 EXIT 289",
        title: "Fast Commuter Pickup",
        detail:
          "Order ahead on Incentivio and grab breakfast plus Cold Brew or Matcha one minute south of I-90 Pines Rd.",
      },
    ],
    sections: [
      {
        heading: "Choose Your 7:00 AM Morning Fuel on E. Sprague Ave",
        paragraphs: [
          "Early risers in Spokane Valley know how frustrating 7:00 AM options can be: heavy drive-thru biscuits on one hand, or closed signs at local smoothie cafes until 8:00 AM, 10:00 AM, or 11:00 AM. Everbowl Spokane Valley opens at 7:00 AM Monday through Sunday so early commuters, MultiCare Valley Hospital shift teams, and morning gym members never have to settle.",
          "Because we pair hot griddle melts and artisan toast right alongside cold superfood bowls, chia pudding, and overnight oats, you can match breakfast to the weather and your schedule in one stop.",
        ],
        bullets: [
          "Hot Savory Morning: Bacon Egg & Cheddar Melt ($10.49) or vegetarian Pesto Egg & Provolone Melt ($10.49) with Classic Cold Brew ($4.99).",
          "Under-5-Minute Grab & Go: Classic Avocado Toast ($6.99) or Oats Whatever Bowl ($7.99) paired with Iced Matcha ($4.99).",
          "High-Protein Post-Gym: Greek Yogurt Bowl ($9.99) or everFuel Protein Smoothie ft. nutella ($9.99).",
          "Classic Superfood Start: Regular Everbowl ($11.99) or Chia Pudding Whatever Bowl ($7.99) loaded with fresh berries and GF granola.",
        ],
      },
      {
        heading: "Sunday Morning & I-90 Regional Breakfast Hub",
        paragraphs: [
          "Heading west toward downtown Spokane or east toward Liberty Lake, Post Falls, and Coeur d'Alene on a Sunday morning? Pull off I-90 Exit 289 into the Trader Joe's parking lot for hot coffee, toasted avocado bread, and fresh bowls while the rest of the Valley is still opening.",
        ],
      },
    ],
    faqs: [
      {
        question: "What healthy breakfast places in Spokane Valley open at 7:00 AM?",
        answer:
          "Everbowl Spokane Valley at 13216 E. Sprague Ave opens daily at 7:00 AM (seven days a week) serving acai bowls, hot egg breakfast melts, avocado toast, overnight oats, chia pudding, Greek yogurt, matcha, and cold brew.",
      },
      {
        question: "Is Everbowl Spokane Valley open for breakfast on Sundays?",
        answer:
          "Yes. We are open every single Sunday from 7:00 AM to 7:00 PM.",
      },
      {
        question: "Can I order breakfast ahead online to skip the morning line on Sprague Ave?",
        answer:
          "Yes. Tap Order Now on any breakfast item above to order directly on our Spokane Valley Incentivio menu before leaving home.",
      },
      {
        question: "What are the quickest grab-and-go breakfast pairings under $15?",
        answer:
          "Pair Classic Avocado Toast ($6.99) or an Oats or Chia Pudding Whatever Bowl ($7.99) with Iced Matcha or Cold Brew ($4.99) for under $13 before tax.",
      },
    ],
    relatedSlugs: [
      "breakfast-sandwiches-melts-spokane-valley",
      "avocado-toast-spokane-valley",
      "chia-pudding-overnight-oats-spokane",
      "visit-spokane-valley-i90",
    ],
    schemaType: "guide",
    primaryKeyword: "healthy breakfast spokane valley",
  },
  {
    slug: "gluten-free-vegan-spokane-valley",
    navLabel: "Gluten-Free & Vegan",
    kicker: "TRANSPARENT DIETARY GUIDE",
    titleTag: "Gluten-Free, Vegan & Dairy-Free Spokane Valley | Everbowl",
    metaDescription:
      "Everbowl Spokane Valley's gluten-free, vegan & dairy-free menu: plant-based acai & pitaya bases, GF granola, chia pudding, almond-milk matcha & more.",
    h1: "Gluten-Free, Vegan & Dairy-Free Dining Guide at Everbowl Spokane Valley",
    lead: "Clear, honest dietary guidance for Spokane Valley guests: plant-based superfood bases, gluten-free granola, dairy-free matcha and smoothies, and transparent kitchen cross-contact details.",
    heroImage: "/assets/brand/building-a-bowl.jpg",
    heroImageAlt:
      "Everbowl Spokane Valley crew member building a fresh gluten-free and dairy-free superfood bowl to order",
    heroImageFit: "cover",
    featuredItemIds: [
      "berry-boost",
      "blue-lagoon",
      "chia-pudding-whatever-bowl",
      "oats-whatever-bowl",
      "pitaya-paradise",
      "evergreen",
      "bruschetta-avocado-toast",
      "iced-strawberry-matcha",
      "vanilla-everwich",
      "acai-pint",
    ],
    highlights: [
      {
        label: "PLANT-BASED BASES",
        title: "100% Dairy-Free Scoops",
        detail:
          "Acai, Pitaya, Blue Majic, Cacao Wow, Coco Love, Vanilla, and Mango bases are vegan and free of dairy milk or yogurt.",
      },
      {
        label: "GLUTEN-FREE GRANOLA",
        title: "No Wheat in Bowl Crunch",
        detail:
          "All signature bowls, Whatever Bowls, and Take Me Home pints are built without wheat ingredients when you skip rustic bread.",
      },
      {
        label: "DAIRY-FREE DRINKS",
        title: "Matcha & Almond Milk Blends",
        detail:
          "All four Matchas and five Signature Smoothies are made with almond milk, coconut milk, or apple juice.",
      },
      {
        label: "HONEST CROSS-CONTACT",
        title: "Alert Our Crew for Celiac",
        detail:
          "Artisan rustic bread for melts and toasts is prepared in the same kitchen, so guests with celiac disease should notify staff first.",
      },
    ],
    sections: [
      {
        heading: "Spokane Valley's Cleanest Dairy-Free, Vegan & Gluten-Friendly Menu",
        paragraphs: [
          "Guests with gluten sensitivities or dairy-free diets in Spokane Valley often end up driving twenty minutes into downtown Spokane or north side bakeries for safe options, especially on Sundays. Everbowl Spokane Valley keeps plant-based superfood bowls, chia pudding, overnight oats, smoothies, dairy-free matcha, and take-home pints available every single day from 7:00 AM to 7:00 PM.",
          "To make ordering effortless and completely transparent, here is exactly how our menu breaks down by dietary preference:",
        ],
        bullets: [
          "Vegan & Dairy-Free (as ordered): All superfood bases (Acai, Pitaya, Blue Majic, Cacao Wow, Coco Love, Vanilla, Mango), Berry Boost, Blue Lagoon, Pitayum, Mango Majic, Full Moon, Nutty Butty, Perfect Date, Chia Pudding Bowl, Oats Whatever Bowl, all 5 Signature Smoothies, Bruschetta Avocado Toast, Classic Avocado Toast (ask for no honey), all 4 Matchas, Cold Brews, Lemonades, Take Me Home Pints, and Vanilla Everwich.",
          "Naturally Gluten-Free Ingredients: All superfood bases, fresh fruits, coconut chia pudding, gluten-free granola, Greek Yogurt Bowl, smoothies, matchas, cold brews, lemonades, and all 10 Take Me Home pints.",
          "Contains Gluten, Dairy, Egg, or Hazelnuts (Clearly Flagged): Hot Melts and Toasts use toasted artisan rustic bread; Melts contain egg and cheese; Greek Yogurt and everFuel whey items contain dairy; Nutella contains milk and hazelnuts.",
        ],
      },
      {
        heading: "Cross-Contact Transparency & Custom Allergen Care",
        paragraphs: [
          "We never guess or overpromise when it comes to food allergies. While our bowl bases, fruits, and granola are gluten-free, we toast artisan bread and handle peanuts, almonds, hazelnuts (Nutella), and dairy in the same counter kitchen. If you have celiac disease or a severe nut allergy, order at the counter and let our Spokane Valley team know so they can use fresh gloves and clean utensils.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are Everbowl's bowls and granola gluten-free?",
        answer:
          "Yes. All of our superfood bases, fresh fruits, chia pudding, and granola are gluten-free. Because we also toast artisan rustic bread for melts and toasts in the same kitchen, guests with celiac disease should alert our crew before ordering.",
      },
      {
        question: "Which items at Everbowl Spokane Valley are 100% vegan and dairy-free?",
        answer:
          "All 7 core superfood bases, all 10 Take Me Home pints, Vanilla Everwich, Chia Pudding Bowl, Oats Whatever Bowl, all 5 Signature Smoothies, Bruschetta Avocado Toast, Classic Avocado Toast without honey, and all Matcha and Lemonade drinks are vegan and dairy-free (verify granola/honey preferences at the counter).",
      },
      {
        question: "Does Everbowl Spokane Valley have dairy-free milk for iced matcha and coffee?",
        answer:
          "Yes. Every Iced and Ice Blended Matcha and our dairy-free smoothies use almond milk or coconut milk.",
      },
      {
        question: "Is Everbowl safe for severe celiac or nut allergies?",
        answer:
          "We clearly disclose that rustic bread, dairy, peanuts, almonds, and Nutella are handled in our kitchen. Tell our crew about any allergy so they can follow fresh-glove and clean-utensil prep steps, or check individual base ingredients before ordering.",
      },
    ],
    relatedSlugs: [
      "chia-pudding-overnight-oats-spokane",
      "acai-pints-take-home-desserts-spokane-valley",
      "pitaya-blue-majic-bowls-spokane",
      "acai-bowls-spokane-valley",
    ],
    schemaType: "guide",
    primaryKeyword: "gluten free breakfast spokane valley",
  },
  {
    slug: "build-your-own-kids-bowls-spokane-valley",
    navLabel: "Build-Your-Own & Kids",
    kicker: "WHATEVER BOWLS & $7.99 KIDS BOWL",
    titleTag: "Build-Your-Own Bowls & Kids Menu Spokane Valley | Everbowl",
    metaDescription:
      "Build a custom Whatever Bowl ($11.99+) or $7.99 Kids Bowl (2 bases, bonus base & 2 fruits) at Everbowl Spokane Valley. Open daily 7 AM - 7 PM on Sprague.",
    h1: "Build-Your-Own Whatever Bowls & Healthy Kids Bowls in Spokane Valley",
    lead: "Zero guesswork for picky eaters and creative eaters alike: stack custom Whatever Bowls ($11.99 Reg / $14.99 Lg) or build a $7.99 Kids Bowl after school, weekend games, or Trader Joe's errands on E. Sprague Ave.",
    heroImage: "/assets/brand/pb-drizzle-pour.jpg",
    heroImageAlt: "Natural peanut butter drizzled over a custom build-your-own Everbowl topped with fresh fruit",
    heroImageFit: "cover",
    featuredItemIds: [
      "regular-whatever-bowl",
      "large-whatever-bowl",
      "kids-bowl",
      "whatever-smoothie",
      "whatever-toast",
      "strawberry-lemonade",
      "vanilla-everwich",
      "nutella-banana-toast",
    ],
    highlights: [
      {
        label: "KIDS BOWL $7.99",
        title: "2 Bases, Bonus Base & 2 Fruits",
        detail:
          "Sized for kids with fun base options like Vanilla, Mango, Cacao Wow, Pitaya, or Acai plus fresh strawberries and bananas.",
      },
      {
        label: "UNLIMITED TOPPINGS",
        title: "Whatever Bowl ($11.99 / $14.99)",
        detail:
          "Mix your favorite bases and load fresh fruit, GF granola, chia seeds, cacao nibs, coconut, and nut butter drizzles.",
      },
      {
        label: "FAMILY TREATS",
        title: "Everwich & Strawberry Lemonade",
        detail:
          "Pair kids bowls with Strawberry Lemonade ($3.99), Nutella Banana Toast ($6.99), or a vegan Vanilla Everwich ($5.49).",
      },
      {
        label: "NEAR SPORTS HUBS",
        title: "Fast Team & School Stops",
        detail:
          "Quick access for Central Valley families, Hub Sports Center tournaments, Balfour Park, and Mirabeau Point weekends.",
      },
    ],
    sections: [
      {
        heading: "How the Build-Your-Own Whatever Bowl Works",
        paragraphs: [
          "Parents and kids love watching their bowl layered cold right at our counter on E. Sprague Ave. Build a mild, creamy chocolate-vanilla combo or a tangy dragon-fruit and berry stack with our four-step Whatever Bowl setup:",
        ],
        bullets: [
          "Step 1 - Pick Your Bases: Choose Acai, Pitaya, Blue Majic, Coco Love, Cacao Wow, Vanilla, Mango, or Chia Pudding / Everoats.",
          "Step 2 - Add Crunch & Layering: Load gluten-free granola, everoats, or coconut chia pudding.",
          "Step 3 - Pile on Fresh Fruit: Pick strawberries, bananas, blueberries, pineapple, or kiwi.",
          "Step 4 - Finish with Superfoods & Drizzles: Top with peanut butter, almond butter, Nutella, honey, agave, cacao nibs, coconut, hemp seeds, or cinnamon.",
        ],
      },
      {
        heading: "Healthy After-School & Youth Sports Fuel in Spokane Valley",
        paragraphs: [
          "Skip greasy fast-food drive-thrus after Central Valley practices, Hub Sports Center games, or Balfour Park afternoons. A $7.99 Kids Bowl with Vanilla and Mango bases topped with strawberries and bananas feels like ice cream to kids while giving parents real whole fruit, with zero synthetic food dyes.",
        ],
      },
    ],
    faqs: [
      {
        question: "How does the Build-Your-Own Whatever Bowl work at Everbowl Spokane Valley?",
        answer:
          "Pick a Regular ($11.99) or Large ($14.99) Whatever Bowl, select your superfood bases, add gluten-free granola, load fresh fruit, and finish with drizzles and seeds.",
      },
      {
        question: "What comes in the $7.99 Kids Bowl?",
        answer:
          "Our $7.99 Kids Bowl lets kids choose 2 bases, 1 bonus base, and 2 fresh fruit toppings.",
      },
      {
        question: "What are the most kid-friendly bases if my child has never tried acai?",
        answer:
          "Vanilla, Mango, Cacao Wow (rich chocolate flavor), Coco Love, and Pitaya are huge hits with first-time kids who love sweet, creamy fruit or chocolate profiles.",
      },
      {
        question: "Can we build a nut-free bowl for kids with peanut allergies?",
        answer:
          "Yes, you can choose fruit-and-granola bowls without peanut or almond butter. Because peanuts, almonds, and Nutella are served on our line, please tell our crew about allergies so they can use clean gloves and scoops.",
      },
    ],
    relatedSlugs: [
      "acai-bowls-spokane-valley",
      "acai-pints-take-home-desserts-spokane-valley",
      "gluten-free-vegan-spokane-valley",
      "catering-spokane-valley",
    ],
    schemaType: "menu",
    primaryKeyword: "build your own acai bowl spokane",
  },
  {
    slug: "catering-spokane-valley",
    navLabel: "Spokane Valley Catering",
    kicker: "GROUP ORDERS & DIY BOWL BARS",
    titleTag: "Acai Bowl & Healthy Catering Spokane Valley | Everbowl",
    metaDescription:
      "Book DIY acai bowl bars, pre-packed superfood bowls, hot melts & cold brew catering in Spokane Valley, Spokane & Liberty Lake. Call (509) 239-0412.",
    h1: "Acai Bowl Bars & Healthy Group Catering in Spokane Valley & Greater Spokane",
    lead: "Fuel offices, MultiCare Valley Hospital teams, Liberty Lake tech parks, school athletics, and weekend celebrations directly through our local Spokane Valley store at (509) 239-0412.",
    heroImage: "/assets/brand/bowls-together.webp",
    heroImageAlt:
      "Friends sharing freshly topped Everbowl acai and superfood bowls around a table for group catering",
    heroImageFit: "cover",
    featuredItemIds: [
      "acai-pint",
      "pitaya-pint",
      "blue-majic-pint",
      "cacao-wow-pint",
      "everbowl",
      "pb-everbowl",
      "bacon-egg-cheddar-melt",
      "chicken-pesto-provolone-melt",
      "cold-brew",
    ],
    highlights: [
      {
        label: "DIY BOWL BARS",
        title: "Chilled Bases & Fresh Toppings",
        detail:
          "Acai, Pitaya, Blue Majic, and Vanilla bases packed cold alongside GF granola, fresh berries, bananas, and nut butter drizzles.",
      },
      {
        label: "PRE-PACKED BOWLS",
        title: "Labeled Individual Lids",
        detail:
          "Fast handoffs for MultiCare nurse stations, office training days, and team buses with custom dietary labels.",
      },
      {
        label: "HOT MELTS & COFFEE",
        title: "Breakfast & Lunch Add-Ons",
        detail:
          "Pair cold superfood bowls with Bacon Egg & Cheddar Melts, Chicken Pesto Melts, and Cold Brew for all-hands meetings.",
      },
      {
        label: "REGIONAL COVERAGE",
        title: "Valley, Spokane & Idaho Line",
        detail:
          "Serving Spokane Valley, Liberty Lake, Millwood, Veradale, Downtown Spokane, Post Falls, and Coeur d'Alene events.",
      },
    ],
    sections: [
      {
        heading: "Cold-Chain Catering Built by Our Local E. Sprague Ave Crew",
        paragraphs: [
          "Great superfood catering comes down to temperature and timing. Instead of submitting a request into an out-of-state call center, coordinate directly with our Spokane Valley store team at 13216 E. Sprague Ave. We pack bases cold in insulated containers or individual sealed bowls so acai stays thick and granola stays crisp until serving time.",
          "From an early 7:30 AM breakfast spread for MultiCare Valley Hospital staff to a Central Valley or Ridgeline athletics bus or a Liberty Lake MeadowWood office breakfast, we tailor portions to your exact headcount and dietary mix.",
        ],
        bullets: [
          "Healthcare & Corporate Offices: MultiCare Valley Hospital, Liberty Lake Business Park, Spokane Valley Industrial Park, and downtown Spokane teams.",
          "Schools & Youth Sports: Central Valley, University, West Valley, and Ridgeline teams, Hub Sports Center tournaments, Gonzaga and EWU groups.",
          "Social & Wellness Gatherings: Bridal and baby showers, gym member appreciation days with 9Round or Planet Fitness, and birthday brunches.",
        ],
      },
      {
        heading: "Book Directly by Phone or Order Group Picks Online",
        paragraphs: [
          "Call (509) 239-0412 to plan a custom DIY Acai Bowl Bar or recurring office drop-off, or tap any menu card below to place an immediate small-group pickup order of Take Me Home Pints, Signature Bowls, Hot Melts, and Cold Brews through our Spokane Valley Incentivio menu.",
        ],
      },
    ],
    faqs: [
      {
        question: "How does Everbowl Spokane Valley keep acai bowls frozen and fresh for catered events?",
        answer:
          "We pack bases cold right before pickup or delivery in insulated carriers, and pack granola separately for DIY bowl bars so bases remain scoopable and toppings stay crunchy.",
      },
      {
        question: "Do you cater to Downtown Spokane, Liberty Lake, Millwood, Post Falls, and Coeur d'Alene?",
        answer:
          "Yes. Our 13216 E. Sprague Ave store serves Spokane Valley, Veradale, Millwood, Greenacres, Liberty Lake, Downtown Spokane, and I-90 corridor events toward Post Falls and Coeur d'Alene.",
      },
      {
        question: "How much advance notice is needed for a DIY acai bowl bar or office breakfast order?",
        answer:
          "We recommend calling (509) 239-0412 at least 24 to 48 hours ahead for large DIY bowl bars or multi-dozen melt orders, though smaller pint and bowl pickup orders can often be placed the same day.",
      },
      {
        question: "Can Everbowl accommodate gluten-free, vegan, and nut-free guests in the same catering order?",
        answer:
          "Yes. Plant-based fruit bases and gluten-free granola naturally support vegan and gluten-free guests, and individual bowls or separated nut-butter containers keep selections simple for mixed groups.",
      },
    ],
    relatedSlugs: [
      "acai-pints-take-home-desserts-spokane-valley",
      "breakfast-sandwiches-melts-spokane-valley",
      "gluten-free-vegan-spokane-valley",
      "visit-spokane-valley-i90",
    ],
    schemaType: "catering",
    primaryKeyword: "acai bowl catering spokane",
  },
  {
    slug: "visit-spokane-valley-i90",
    navLabel: "Hours, Parking & I-90",
    kicker: "13216 E. SPRAGUE AVE · EXIT 289",
    titleTag: "Visit Everbowl Spokane Valley | Hours, I-90 Exit 289 & Map",
    metaDescription:
      "Visit Everbowl at 13216 E. Sprague Ave, Spokane Valley (by Trader Joe's, Exit 289). Open daily 7 AM - 7 PM. Fast drive from Veradale & Liberty Lake.",
    h1: "Visit Everbowl Spokane Valley: Hours, Parking & I-90 Regional Guide",
    lead: "Everything you need for a fast stop at 13216 E. Sprague Ave, Spokane Valley, WA 99216: exact Trader Joe's parking lot location, I-90 Exit 289 directions, 7:00 AM - 7:00 PM daily hours, and drive times from Liberty Lake, Millwood, Veradale, and Post Falls.",
    heroImage: "/assets/brand/two-parfait-cups.jpg",
    heroImageAlt: "Two chilled Everbowl superfood cups ready for counter pickup on E. Sprague Ave in Spokane Valley",
    heroImageFit: "cover",
    featuredItemIds: [
      "everbowl",
      "blue-lagoon",
      "regular-whatever-bowl",
      "bacon-egg-cheddar-melt",
      "classic-avocado-toast",
      "iced-strawberry-matcha",
      "acai-pint",
    ],
    highlights: [
      {
        label: "STORE HOURS",
        title: "Daily 7:00 AM - 7:00 PM",
        detail:
          "Open every Monday through Sunday with consistent 7:00 AM opening and 7:00 PM closing hours.",
      },
      {
        label: "EXACT PARKING",
        title: "West Side of Trader Joe's Lot",
        detail:
          "Free surface parking right out front at 13216 E. Sprague Ave, beside 9Round Fitness and Natural 20 Brewing Co.",
      },
      {
        label: "FREEWAY ACCESS",
        title: "I-90 Exit 289 (Pines Rd)",
        detail:
          "Head south on Pines Rd to E. Sprague Ave and turn right into the plaza in under two minutes.",
      },
      {
        label: "CALL OR ORDER",
        title: "(509) 239-0412",
        detail:
          "Call the Spokane Valley counter directly or order ahead on Incentivio for zero-wait pickup.",
      },
    ],
    sections: [
      {
        heading: "How to Find & Park at 13216 E. Sprague Ave",
        paragraphs: [
          "Everbowl Spokane Valley sits on the west side of the Trader Joe's #296 retail plaza (13414 E. Sprague Ave) in Spokane Valley, WA 99216, right next to 9Round Fitness (13220 E. Sprague Ave) and Natural 20 Brewing Co. Unlike mall locations that force a long walk across crowded decks, you can park a few steps from our door and walk straight up to the pickup counter.",
          "Coming from I-90, take Exit 289 (Pines Rd / WA-27), head south toward E. Sprague Ave, and turn west onto Sprague for one block. Our storefront is also an easy stop one block east of Planet Fitness and minutes from MultiCare Valley Hospital, Mirabeau Point Park, CenterPlace, and the Appleway Trail.",
        ],
      },
      {
        heading: "Honest Drive Times Across Spokane Valley & the I-90 Corridor",
        paragraphs: [
          "Because we open at 7:00 AM seven days a week including Sundays, guests across eastern Spokane County and North Idaho regularly swing through on commutes and weekend outings:",
        ],
        bullets: [
          "Opportunity & Veradale (3 to 6 min): Head north on Pines Rd straight to E. Sprague Ave.",
          "Dishman & Millwood (5 to 8 min): Quick drive east on E. Sprague Ave or south from Trent Ave and Argonne Rd.",
          "Greenacres & Liberty Lake (8 to 12 min): Head west on I-90 to Exit 289 (Pines Rd), open 7 AM daily and all day Sunday when Liberty Lake Juice Co. is closed.",
          "Downtown Spokane & South Hill (14 to 16 min): Head east on I-90 straight to Exit 289.",
          "Post Falls & Coeur d'Alene I-90 Corridor (18 to 28 min): Easy off-and-on freeway breakfast or afternoon smoothie stop without detouring downtown.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are Everbowl Spokane Valley's current daily hours?",
        answer:
          "Everbowl Spokane Valley is open every day, Monday through Sunday, from 7:00 AM to 7:00 PM.",
      },
      {
        question: "Which I-90 exit is closest to Everbowl Spokane Valley?",
        answer:
          "Exit 289 (Pines Rd) is the closest I-90 exit, less than two minutes north of our storefront on E. Sprague Ave.",
      },
      {
        question: "Is Everbowl in the same parking lot as Trader Joe's in Spokane Valley?",
        answer:
          "Yes. We are located on the west side of the Trader Joe's parking lot at 13216 E. Sprague Ave, right next to 9Round Fitness.",
      },
      {
        question: "How far is Everbowl Spokane Valley from Liberty Lake, Millwood, and Post Falls?",
        answer:
          "We are roughly 5 to 8 minutes from Millwood and Veradale, 8 to 12 minutes from Liberty Lake and Greenacres, and 18 to 28 minutes from Post Falls and Coeur d'Alene via I-90 Exit 289.",
      },
    ],
    relatedSlugs: [
      "healthy-breakfast-spokane-valley",
      "acai-bowls-spokane-valley",
      "catering-spokane-valley",
      "acai-pints-take-home-desserts-spokane-valley",
    ],
    schemaType: "location",
    primaryKeyword: "everbowl spokane valley hours directions",
  },
];

export const SEO_PAGE_BY_SLUG: Record<string, SeoLandingPageData> = Object.fromEntries(
  SEO_PAGES.map((page) => [page.slug, page]),
);

export function getSeoPageBySlug(slug: string): SeoLandingPageData | null {
  return SEO_PAGE_BY_SLUG[slug] ?? null;
}

function parseOfferPrice(priceLabel: string): string {
  const match = priceLabel.match(/(\d+\.\d{2})/);
  return match ? match[1] : "9.99";
}

export function buildRestaurantSchemaNode() {
  return {
    "@type": "Restaurant",
    "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant`,
    name: STORE_INFO.storeName,
    url: `${BROADSHEET_CANONICAL_URL}/`,
    image: `${BROADSHEET_CANONICAL_URL}/assets/brand/two-parfait-cups.jpg`,
    logo: `${BROADSHEET_CANONICAL_URL}/assets/brand/logo-black-horizontal.png`,
    telephone: "+1-509-239-0412",
    description:
      "Ancestral superfood bowls, pitaya and Blue Majic bowls, smoothies, hot griddle melts, avocado toast, matcha, cold brew, and dairy-free take-home pints on E. Sprague Ave in Spokane Valley.",
    servesCuisine: [
      "Acai Bowls",
      "Pitaya Bowls",
      "Smoothie Bowls",
      "Smoothies",
      "Avocado Toast",
      "Breakfast Sandwiches",
      "Hot Melts",
      "Matcha",
      "Cold Brew Coffee",
      "Overnight Oats",
      "Chia Pudding",
      "Healthy Breakfast",
      "Gluten-Free Options",
      "Vegan Options",
    ],
    priceRange: "$$",
    hasMenu: STORE_INFO.orderUrl,
    hasMap: STORE_INFO.mapsUrl,
    acceptsReservations: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: STORE_INFO.addressLine,
      addressLocality: "Spokane Valley",
      addressRegion: "WA",
      postalCode: "99216",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.65763,
      longitude: -117.23584,
    },
    areaServed: [
      "Spokane Valley, WA",
      "Spokane, WA",
      "Liberty Lake, WA",
      "Veradale, WA",
      "Opportunity, WA",
      "Millwood, WA",
      "Greenacres, WA",
      "Post Falls, ID",
      "Coeur d'Alene, ID",
    ],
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
    sameAs: [STORE_INFO.instagramUrl],
  };
}

export function buildWebsiteSchemaNode() {
  return {
    "@type": "WebSite",
    "@id": `${BROADSHEET_CANONICAL_URL}/#website`,
    name: STORE_INFO.storeName,
    url: `${BROADSHEET_CANONICAL_URL}/`,
  };
}

export function buildRootJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildRestaurantSchemaNode(), buildWebsiteSchemaNode()],
  };
}

export function buildSimplePageJsonLd(options: {
  pathname: string;
  name: string;
  description: string;
  breadcrumbLabel: string;
}) {
  const cleanPath = options.pathname === "/" ? "/" : options.pathname.replace(/\/+$/, "");
  const pageUrl = `${BROADSHEET_CANONICAL_URL}${cleanPath}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildRestaurantSchemaNode(),
      buildWebsiteSchemaNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: options.name,
        description: options.description,
        isPartOf: { "@id": `${BROADSHEET_CANONICAL_URL}/#website` },
        about: { "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BROADSHEET_CANONICAL_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: options.breadcrumbLabel,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildSeoPageJsonLd(page: SeoLandingPageData) {
  const pageUrl = `${BROADSHEET_CANONICAL_URL}/${page.slug}`;
  const items = page.featuredItemIds
    .map((id) => getMenuItemById(id))
    .filter((item): item is MenuItem => Boolean(item));

  const graph: Record<string, unknown>[] = [
    buildRestaurantSchemaNode(),
    buildWebsiteSchemaNode(),
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.titleTag,
      description: page.metaDescription,
      isPartOf: { "@id": `${BROADSHEET_CANONICAL_URL}/#website` },
      about: { "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BROADSHEET_CANONICAL_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.navLabel,
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Menu",
      "@id": `${pageUrl}#menu`,
      name: `${page.navLabel} Menu - ${STORE_INFO.storeName}`,
      url: pageUrl,
      hasMenuSection: [
        {
          "@type": "MenuSection",
          name: page.navLabel,
          hasMenuItem: items.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            description: item.ingredients,
            image: `${BROADSHEET_CANONICAL_URL}${item.image}`,
            offers: {
              "@type": "Offer",
              priceCurrency: "USD",
              price: parseOfferPrice(item.price),
              availability: "https://schema.org/InStock",
              url: item.orderUrl,
            },
          })),
        },
      ],
    },
  ];

  if (page.schemaType === "catering") {
    graph.push({
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Everbowl Spokane Valley Acai Bowl & Healthy Group Catering",
      serviceType: "Catering",
      provider: { "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant` },
      areaServed: [
        "Spokane Valley, WA",
        "Spokane, WA",
        "Liberty Lake, WA",
        "Millwood, WA",
        "Veradale, WA",
        "Greenacres, WA",
        "Post Falls, ID",
        "Coeur d'Alene, ID",
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildJournalArchiveJsonLd(options: {
  totalCount: number;
  latestIsoDate: string;
}) {
  const journalUrl = `${BROADSHEET_CANONICAL_URL}/journal`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildRestaurantSchemaNode(),
      buildWebsiteSchemaNode(),
      {
        "@type": "Blog",
        "@id": `${journalUrl}#blog`,
        url: journalUrl,
        name: "The Spokane Journal | Everbowl Spokane Valley",
        description: `Daily local outings, Inland Northwest events, and Everbowl Spokane Valley menu pairings (${options.totalCount} dispatches, updated ${options.latestIsoDate}).`,
        publisher: { "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant` },
        isPartOf: { "@id": `${BROADSHEET_CANONICAL_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BROADSHEET_CANONICAL_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "The Spokane Journal",
            item: journalUrl,
          },
        ],
      },
    ],
  };
}

export function buildJournalArticleJsonLd(article: JournalArticleDetail) {
  const articleUrl = `${BROADSHEET_CANONICAL_URL}/journal/${article.slug}`;
  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `${BROADSHEET_CANONICAL_URL}${article.image.startsWith("/") ? "" : "/"}${article.image}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildRestaurantSchemaNode(),
      buildWebsiteSchemaNode(),
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        url: articleUrl,
        headline: article.title,
        description: article.excerpt,
        image: imageUrl,
        datePublished: article.isoDate,
        dateModified: article.updatedDate || article.isoDate,
        author: {
          "@type": "Organization",
          name: "Everbowl Spokane Valley",
          url: `${BROADSHEET_CANONICAL_URL}/`,
        },
        publisher: { "@id": `${BROADSHEET_CANONICAL_URL}/#restaurant` },
        articleSection: article.category,
        ...(article.keywords && article.keywords.length > 0
          ? { keywords: article.keywords.join(", ") }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BROADSHEET_CANONICAL_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "The Spokane Journal",
            item: `${BROADSHEET_CANONICAL_URL}/journal`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };
}
