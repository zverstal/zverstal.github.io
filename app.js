// ==========================================================================
// Apple Design System — Park & Ice Cream ("Парк & Пломбир")
// Pure Vector Illustrations, Fluid Touch Interactions & Haptics
// ==========================================================================

// Pure SVG Vector Asset Generator (100% self-contained & offline-ready)
const SVG_ICONS = {
  // 1. Vanilla Classic Waffle Cone
  vanilla: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="coneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F6D365"/>
          <stop offset="100%" stop-color="#FDA085"/>
        </linearGradient>
        <radialGradient id="vanillaScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="60%" stop-color="#FFF9E6"/>
          <stop offset="100%" stop-color="#F6E7B8"/>
        </radialGradient>
      </defs>
      <!-- Waffle Cone -->
      <polygon points="100,185 62,105 138,105" fill="url(#coneGrad)"/>
      <path d="M 68,115 L 126,170 M 132,115 L 74,170 M 76,128 L 118,170 M 124,128 L 82,170" stroke="#E58E26" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
      <!-- Vanilla Scoops -->
      <circle cx="100" cy="92" r="38" fill="url(#vanillaScoop)"/>
      <circle cx="82" cy="72" r="26" fill="url(#vanillaScoop)"/>
      <circle cx="118" cy="74" r="24" fill="url(#vanillaScoop)"/>
      <!-- Vanilla Specks -->
      <circle cx="95" cy="85" r="1.5" fill="#8D6E63"/>
      <circle cx="110" cy="95" r="1.5" fill="#8D6E63"/>
      <circle cx="85" cy="70" r="1.5" fill="#8D6E63"/>
      <circle cx="102" cy="65" r="1.5" fill="#8D6E63"/>
      <!-- Mint Leaf -->
      <path d="M 115,50 Q 130,42 135,55 Q 122,65 115,50 Z" fill="#48BB78"/>
    </svg>
  `,

  // 2. Wild Strawberry Cream
  strawberry: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="berryScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FFCCD5"/>
          <stop offset="60%" stop-color="#FF758F"/>
          <stop offset="100%" stop-color="#C9184A"/>
        </radialGradient>
        <linearGradient id="strawberryCone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F6D365"/>
          <stop offset="100%" stop-color="#E17055"/>
        </linearGradient>
      </defs>
      <!-- Cone -->
      <polygon points="100,185 64,110 136,110" fill="url(#strawberryCone)"/>
      <path d="M 70,120 L 124,170 M 130,120 L 76,170" stroke="#B33925" stroke-width="1.8" opacity="0.5"/>
      <!-- Berry Scoop -->
      <circle cx="100" cy="90" r="38" fill="url(#berryScoop)"/>
      <circle cx="100" cy="68" r="28" fill="url(#berryScoop)"/>
      <!-- Syrup Drip -->
      <path d="M 78,85 Q 82,106 88,96 Q 95,115 104,96 Q 112,110 120,90" fill="none" stroke="#800F2F" stroke-width="4" stroke-linecap="round"/>
      <!-- Fresh Berry Topping -->
      <path d="M 98,42 C 90,42 86,52 98,64 C 110,52 106,42 98,42 Z" fill="#E63946"/>
      <circle cx="95" cy="50" r="1" fill="#FFF"/>
      <circle cx="101" cy="54" r="1" fill="#FFF"/>
      <path d="M 94,40 L 98,34 L 102,40 Z" fill="#2A9D8F"/>
    </svg>
  `,

  // 3. Belgian Dark Chocolate
  chocolate: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="chocScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#6F4E37"/>
          <stop offset="60%" stop-color="#4A2C11"/>
          <stop offset="100%" stop-color="#2B1704"/>
        </radialGradient>
        <linearGradient id="chocCone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4E342E"/>
          <stop offset="100%" stop-color="#2D1B17"/>
        </linearGradient>
      </defs>
      <!-- Dark Chocolate Cone -->
      <polygon points="100,185 64,110 136,110" fill="url(#chocCone)"/>
      <path d="M 70,122 L 126,170 M 130,122 L 74,170" stroke="#1B0E0B" stroke-width="1.8"/>
      <!-- Chocolate Scoops -->
      <circle cx="100" cy="92" r="38" fill="url(#chocScoop)"/>
      <circle cx="98" cy="68" r="28" fill="url(#chocScoop)"/>
      <!-- Chocolate Ganache Drip -->
      <path d="M 75,88 Q 80,114 87,95 Q 94,118 103,96 Q 112,120 122,90" fill="none" stroke="#1A0C02" stroke-width="5" stroke-linecap="round"/>
      <!-- Chocolate Wafer Roll -->
      <line x1="110" y1="80" x2="140" y2="35" stroke="#795548" stroke-width="7" stroke-linecap="round"/>
      <line x1="114" y1="74" x2="136" y2="41" stroke="#D7CCC8" stroke-width="2"/>
    </svg>
  `,

  // 4. Pistachio & Sea Salt
  pistachio: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="pistaScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#E8F5E9"/>
          <stop offset="60%" stop-color="#A3D9A5"/>
          <stop offset="100%" stop-color="#66BB6A"/>
        </radialGradient>
      </defs>
      <!-- Cone -->
      <polygon points="100,185 64,110 136,110" fill="#E67E22"/>
      <path d="M 70,122 L 126,170 M 130,122 L 74,170" stroke="#BA4A00" stroke-width="1.8" opacity="0.6"/>
      <!-- Pistachio Scoops -->
      <circle cx="100" cy="92" r="38" fill="url(#pistaScoop)"/>
      <circle cx="92" cy="70" r="27" fill="url(#pistaScoop)"/>
      <!-- Crushed Pistachio Bits -->
      <rect x="88" y="60" width="4" height="4" rx="1" fill="#2E7D32"/>
      <rect x="105" y="72" width="5" height="3" rx="1" fill="#1B5E20"/>
      <rect x="80" y="85" width="4" height="4" rx="1" fill="#388E3C"/>
      <rect x="115" y="90" width="5" height="4" rx="1" fill="#2E7D32"/>
      <!-- Sea salt sparkles -->
      <circle cx="95" cy="78" r="1.5" fill="#FFFFFF"/>
      <circle cx="110" cy="84" r="1.5" fill="#FFFFFF"/>
    </svg>
  `,

  // 5. Mango & Maracuja Sorbet
  mango: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="mangoScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FFF3B0"/>
          <stop offset="50%" stop-color="#FFB703"/>
          <stop offset="100%" stop-color="#FB8500"/>
        </radialGradient>
      </defs>
      <!-- Crisp Cone -->
      <polygon points="100,185 64,110 136,110" fill="#F39C12"/>
      <path d="M 70,122 L 126,170 M 130,122 L 74,170" stroke="#D35400" stroke-width="1.8" opacity="0.6"/>
      <!-- Tropical Scoop -->
      <circle cx="100" cy="90" r="38" fill="url(#mangoScoop)"/>
      <circle cx="98" cy="68" r="28" fill="url(#mangoScoop)"/>
      <!-- Maracuja Seeds -->
      <ellipse cx="88" cy="80" rx="3.5" ry="2" fill="#582F0E" transform="rotate(-15 88 80)"/>
      <ellipse cx="110" cy="75" rx="3.5" ry="2" fill="#582F0E" transform="rotate(25 110 75)"/>
      <ellipse cx="102" cy="94" rx="3.5" ry="2" fill="#582F0E"/>
      <!-- Mint Garnish -->
      <path d="M 98,42 Q 112,35 118,48 Q 106,56 98,42 Z" fill="#2EC4B6"/>
    </svg>
  `,

  // 6. Salted Caramel & Pecan
  caramel: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="caramelScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FFF8E7"/>
          <stop offset="55%" stop-color="#E6AF2E"/>
          <stop offset="100%" stop-color="#BC6C25"/>
        </radialGradient>
      </defs>
      <polygon points="100,185 64,110 136,110" fill="#E67E22"/>
      <circle cx="100" cy="92" r="38" fill="url(#caramelScoop)"/>
      <circle cx="100" cy="70" r="28" fill="url(#caramelScoop)"/>
      <!-- Golden Caramel Swirl Drips -->
      <path d="M 76,86 Q 84,116 92,94 Q 102,122 110,95 Q 118,112 124,90" fill="none" stroke="#93441A" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Roasted Pecan Nut -->
      <ellipse cx="100" cy="54" rx="9" ry="6" fill="#6B4423" transform="rotate(-10 100 54)"/>
      <path d="M 94,54 Q 100,52 106,54" stroke="#4A2E17" stroke-width="1.5" fill="none"/>
    </svg>
  `,

  // 7. Mint Stracciatella
  mint: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="mintScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#E0FBFC"/>
          <stop offset="55%" stop-color="#98F5E1"/>
          <stop offset="100%" stop-color="#48CAE4"/>
        </radialGradient>
      </defs>
      <polygon points="100,185 64,110 136,110" fill="#E67E22"/>
      <circle cx="100" cy="92" r="38" fill="url(#mintScoop)"/>
      <circle cx="96" cy="70" r="28" fill="url(#mintScoop)"/>
      <!-- Dark Chocolate Chips (Stracciatella) -->
      <polygon points="85,82 89,80 88,85" fill="#212529"/>
      <polygon points="112,88 117,87 114,93" fill="#212529"/>
      <polygon points="98,72 103,71 101,76" fill="#212529"/>
      <polygon points="82,68 85,65 87,70" fill="#212529"/>
      <polygon points="110,75 114,73 113,78" fill="#212529"/>
    </svg>
  `,

  // 8. Blueberry Cheesecake
  cheesecake: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="cheeseScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="60%" stop-color="#F3E8FF"/>
          <stop offset="100%" stop-color="#D8B4FE"/>
        </radialGradient>
      </defs>
      <polygon points="100,185 64,110 136,110" fill="#E67E22"/>
      <circle cx="100" cy="92" r="38" fill="url(#cheeseScoop)"/>
      <circle cx="100" cy="70" r="28" fill="url(#cheeseScoop)"/>
      <!-- Blueberry Swirl -->
      <path d="M 80,88 Q 90,105 102,88 Q 114,108 122,86" fill="none" stroke="#6B21A8" stroke-width="5" stroke-linecap="round"/>
      <!-- Whole Blueberries -->
      <circle cx="94" cy="56" r="6" fill="#3B0764"/>
      <circle cx="106" cy="58" r="5" fill="#4C1D95"/>
      <circle cx="94" cy="56" r="1.5" fill="#C084FC"/>
    </svg>
  `,

  // 9. Bubble Gum & Marshmallow
  bubblegum: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="blueGum" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#E0F2FE"/>
          <stop offset="55%" stop-color="#38BDF8"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </radialGradient>
        <radialGradient id="pinkGum" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FCE7F3"/>
          <stop offset="55%" stop-color="#F472B6"/>
          <stop offset="100%" stop-color="#DB2777"/>
        </radialGradient>
      </defs>
      <polygon points="100,185 64,110 136,110" fill="#F59E0B"/>
      <!-- Dual Scoops -->
      <circle cx="100" cy="96" r="38" fill="url(#blueGum)"/>
      <circle cx="100" cy="68" r="29" fill="url(#pinkGum)"/>
      <!-- Mini Marshmallows -->
      <rect x="88" y="58" width="8" height="6" rx="2" fill="#FEF08A" transform="rotate(15 92 61)"/>
      <rect x="108" y="70" width="8" height="6" rx="2" fill="#A7F3D0" transform="rotate(-20 112 73)"/>
      <rect x="84" y="90" width="8" height="6" rx="2" fill="#FEE2E2"/>
    </svg>
  `,

  // 10. Strawberry-Basil Chilled Lemonade
  lemonade: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lemonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FF758F"/>
          <stop offset="100%" stop-color="#FFB3C1"/>
        </linearGradient>
      </defs>
      <!-- Glass Cup -->
      <path d="M 68,60 L 76,170 Q 77,178 85,178 L 115,178 Q 123,178 124,170 L 132,60 Z" fill="url(#lemonGrad)" stroke="#E2E8F0" stroke-width="2.5" opacity="0.9"/>
      <!-- Ice Cubes -->
      <rect x="82" y="90" width="16" height="16" rx="3" fill="#FFFFFF" opacity="0.6"/>
      <rect x="100" y="115" width="15" height="15" rx="3" fill="#FFFFFF" opacity="0.6" transform="rotate(15 107 122)"/>
      <!-- Strawberry Slice in Drink -->
      <circle cx="92" cy="140" r="10" fill="#E63946" opacity="0.75"/>
      <!-- Basil Leaf & Straw -->
      <line x1="108" y1="40" x2="96" y2="170" stroke="#0071E3" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 120,52 Q 135,45 138,58 Q 125,66 120,52 Z" fill="#10B981"/>
    </svg>
  `,

  // 11. Citrus Bumble (Espresso & Tonic)
  bumble: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="juiceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#3E2723"/>
          <stop offset="45%" stop-color="#5D4037"/>
          <stop offset="50%" stop-color="#FF9800"/>
          <stop offset="100%" stop-color="#FFA726"/>
        </linearGradient>
      </defs>
      <!-- Chilled Glass -->
      <path d="M 68,60 L 76,170 Q 77,178 85,178 L 115,178 Q 123,178 124,170 L 132,60 Z" fill="url(#juiceGrad)" stroke="#CBD5E1" stroke-width="2.5"/>
      <!-- Ice Floating -->
      <rect x="84" y="75" width="16" height="14" rx="3" fill="#FFFFFF" opacity="0.5"/>
      <rect x="102" y="85" width="14" height="14" rx="3" fill="#FFFFFF" opacity="0.5"/>
      <!-- Orange Slice on Rim -->
      <path d="M 60,55 A 16 16 0 0 1 76,71 Z" fill="#FB8C00"/>
      <!-- Straw -->
      <line x1="112" y1="36" x2="98" y2="170" stroke="#1D1D1F" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,

  // 12. Park Affogato Glace
  glace: `
    <svg viewBox="0 0 200 200" class="card-illustration-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="coffeeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#4E342E"/>
          <stop offset="100%" stop-color="#2D1B17"/>
        </linearGradient>
        <radialGradient id="glaceScoop" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="60%" stop-color="#FFF9E6"/>
          <stop offset="100%" stop-color="#F6E7B8"/>
        </radialGradient>
      </defs>
      <!-- Glass Bowl / Mug -->
      <ellipse cx="100" cy="90" rx="42" ry="14" fill="#D7CCC8" opacity="0.5"/>
      <path d="M 58,90 Q 64,155 100,155 Q 136,155 142,90 Z" fill="url(#coffeeGrad)"/>
      <!-- Mug Foot -->
      <path d="M 90,155 L 90,175 L 80,180 L 120,180 L 110,175 L 110,155 Z" fill="#B0BEC5" opacity="0.8"/>
      <!-- Floating Gelato Scoop -->
      <circle cx="100" cy="85" r="26" fill="url(#glaceScoop)"/>
      <!-- Cocoa Powder -->
      <circle cx="95" cy="75" r="1.5" fill="#3E2723"/>
      <circle cx="105" cy="80" r="1.5" fill="#3E2723"/>
      <circle cx="100" cy="70" r="1.5" fill="#3E2723"/>
    </svg>
};

// High-resolution, juicy food photography from Unsplash (curated & optimized)
const PRODUCT_IMAGES = {
  vanilla: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80",
  strawberry: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80",
  chocolate: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
  pistachio: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=600&q=80",
  mango: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80",
  caramel: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=600&q=80",
  mint: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=600&q=80",
  cheesecake: "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?auto=format&fit=crop&w=600&q=80",
  bubblegum: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
  lemonade: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
  bumble: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
  glace: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
};

function renderProductMedia(key, altText = "Пломбир") {
  const imgSrc = PRODUCT_IMAGES[key];
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="${altText}" class="card-product-photo" loading="lazy" decoding="async">`;
  }
  return SVG_ICONS[key] || SVG_ICONS.vanilla;
}

const PRODUCTS = [
  {
    id: 1,
    name: "Классический Ванильный Пломбир",
    category: "classic",
    price: 180,
    weight: "90 г",
    badge: "Хит",
    badgeType: "hit",
    desc: "Густой сливочный пломбир по ГОСТу из свежих фермерских сливок с бурбонской ванилью.",
    vectorKey: "vanilla"
  },
  {
    id: 2,
    name: "Лесная Земляника со Сливками",
    category: "berry",
    price: 210,
    weight: "95 г",
    badge: "Хит",
    badgeType: "hit",
    desc: "Нежный пломбир с кусочками спелой лесной земляники и натуральным ягодным конфитюром.",
    vectorKey: "strawberry"
  },
  {
    id: 3,
    name: "Бельгийский Трюфельный Шоколад",
    category: "special",
    price: 240,
    weight: "100 г",
    badge: "Премиум",
    badgeType: "hit",
    desc: "Насыщенный шоколадный пломбир с хрустящим бельгийским трюфелем и темными какао-бобами.",
    vectorKey: "chocolate"
  },
  {
    id: 4,
    name: "Фисташка & Морская Соль",
    category: "special",
    price: 260,
    weight: "95 г",
    badge: "Любимое",
    badgeType: "new",
    desc: "100% сицилийская фисташковая паста, обжаренные дробленые орешки и морская соль.",
    vectorKey: "pistachio"
  },
  {
    id: 5,
    name: "Манго-Маракуйя Сорбет (Vegan)",
    category: "berry",
    price: 220,
    weight: "90 г",
    badge: "Без молока",
    badgeType: "fresh",
    desc: "Освежающий тропический сорбет из сочного манго сорта Альфонсо и кисло-сладкой маракуйи.",
    vectorKey: "mango"
  },
  {
    id: 6,
    name: "Соленая Карамель с Пеканом",
    category: "special",
    price: 240,
    weight: "100 г",
    badge: "Хит",
    badgeType: "hit",
    desc: "Сливочный пломбир с тягучей домашней карамелью и обжаренным орехом пекан.",
    vectorKey: "caramel"
  },
  {
    id: 7,
    name: "Мята со Страчателлой",
    category: "classic",
    price: 200,
    weight: "90 г",
    badge: "Свежесть",
    badgeType: "fresh",
    desc: "Освежающая садовая мята и хрустящие пластинки элитного темного шоколада.",
    vectorKey: "mint"
  },
  {
    id: 8,
    name: "Черничный Чизкейк",
    category: "berry",
    price: 230,
    weight: "100 г",
    badge: "Новинка",
    badgeType: "new",
    desc: "Нежный крем-сыр Маскарпоне с цельной лесной черникой и хрустящим песочным сабле.",
    vectorKey: "cheesecake"
  },
  {
    id: 9,
    name: "Бабл Гам & Маршмеллоу",
    category: "special",
    price: 190,
    weight: "90 г",
    badge: "Для детей",
    badgeType: "fresh",
    desc: "Двухслойный небесно-голубой пломбир со вкусом детства и мини-маршмеллоу.",
    vectorKey: "bubblegum"
  },
  {
    id: 10,
    name: "Лимонад Клубника-Базилик",
    category: "drinks",
    price: 190,
    weight: "400 мл",
    badge: "Лед",
    badgeType: "fresh",
    desc: "Освежающий лимонад на родниковой воде с протертой клубникой, лаймом и базиликом.",
    vectorKey: "lemonade"
  },
  {
    id: 11,
    name: "Цитрусовый Шмель (Эспрессо)",
    category: "drinks",
    price: 230,
    weight: "350 мл",
    badge: "Кофе",
    badgeType: "hit",
    desc: "Двухслойный холодный напиток: свежесваренный эспрессо, апельсиновый фреш и лед.",
    vectorKey: "bumble"
  },
  {
    id: 12,
    name: "Парковый Глясе с Пломбиром",
    category: "drinks",
    price: 220,
    weight: "300 мл",
    badge: "Кофе",
    badgeType: "classic",
    desc: "Ароматный эспрессо с шариком нашего пломбира и натуральным тертым какао.",
    vectorKey: "glace"
  }
];

const KIOSKS = [
  {
    id: 1,
    name: "Павильон 1: Главный фонтан",
    shortName: "Главный фонтан",
    spot: "Центральная площадь",
    desc: "Тенистые скамейки у воды",
    wait: "1–2 мин",
    walk: "2 мин от входа",
    status: "10:00–22:00"
  },
  {
    id: 2,
    name: "Павильон 2: Лодочный причал",
    shortName: "Лодочный причал",
    spot: "Пирс на озере",
    desc: "У станции катамаранов и лодок",
    wait: "Без очереди",
    walk: "4 мин от входа",
    status: "10:00–21:30"
  },
  {
    id: 3,
    name: "Павильон 3: Колесо обозрения",
    shortName: "Колесо обозрения",
    spot: "Зона аттракционов",
    desc: "Рядом с семейным городком",
    wait: "2–3 мин",
    walk: "5 мин от входа",
    status: "10:00–22:00"
  },
  {
    id: 4,
    name: "Павильон 4: Центральный вход",
    shortName: "Центральный вход",
    spot: "Главная аллея",
    desc: "Рядом с кассами и велопрокатом",
    wait: "до 1 мин",
    walk: "1 мин от входа",
    status: "10:00–22:00"
  }
];

// APP STATE
let cart = JSON.parse(localStorage.getItem('apple_park_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
let selectedItemForCustom = null;
let currentCustomization = {
  cone: 'Вафельный рожок',
  topping: 'Без добавок'
};

// DOM ELEMENTS
const dynamicPill = document.getElementById('dynamicPill');
const pillMessage = document.getElementById('pillMessage');
const menuGrid = document.getElementById('menuGrid');
const categoryTabs = document.getElementById('categoryTabs');
const searchInput = document.getElementById('searchInput');
const kiosksContainer = document.getElementById('kiosksContainer');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSheet = document.getElementById('cartSheet');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalSum = document.getElementById('cartTotalSum');
const cartFooter = document.getElementById('cartFooter');
const appleOrderForm = document.getElementById('appleOrderForm');
const pickupSelect = document.getElementById('pickupSelect');
const customizerSheet = document.getElementById('customizerSheet');
const closeCustomizerBtn = document.getElementById('closeCustomizerBtn');
const customizerTitle = document.getElementById('customizerTitle');
const customizerContent = document.getElementById('customizerContent');
const orderSuccessSheet = document.getElementById('orderSuccessSheet');
const successOrderNum = document.getElementById('successOrderNum');
const successLocationText = document.getElementById('successLocationText');
const successSumText = document.getElementById('successSumText');
const successDoneBtn = document.getElementById('successDoneBtn');

// INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  renderKiosks();
  updateCart();
  bindAppleInteractions();
});

// INTERACTION HANDLERS & FLUID FEEDBACK
function bindAppleInteractions() {
  // Segmented control tabs
  categoryTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('segment-tab')) {
      triggerHaptic();
      document.querySelectorAll('.segment-tab').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      activeCategory = e.target.dataset.category;
      renderMenu();
    }
  });

  // Search input
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderMenu();
  });

  // Cart Sheet Open/Close
  cartBtn.addEventListener('click', () => {
    triggerHaptic();
    openSheet(cartSheet);
  });

  closeCartBtn.addEventListener('click', () => {
    closeSheet(cartSheet);
  });

  cartSheet.addEventListener('click', (e) => {
    if (e.target === cartSheet) closeSheet(cartSheet);
  });

  // Customizer Sheet Open/Close
  closeCustomizerBtn.addEventListener('click', () => {
    closeSheet(customizerSheet);
  });

  customizerSheet.addEventListener('click', (e) => {
    if (e.target === customizerSheet) closeSheet(customizerSheet);
  });

  // Order Success Sheet Close
  successDoneBtn.addEventListener('click', () => {
    closeSheet(orderSuccessSheet);
  });

  orderSuccessSheet.addEventListener('click', (e) => {
    if (e.target === orderSuccessSheet) closeSheet(orderSuccessSheet);
  });

  // Order Submission
  appleOrderForm.addEventListener('submit', handleCheckoutSubmit);

  // Apple Maps POI Pins Interaction
  document.querySelectorAll('.apple-poi-pin').forEach(pin => {
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerHaptic();
      const pinId = parseInt(pin.getAttribute('data-kiosk-id'));
      selectKiosk(pinId);
    });
  });

  // Segmented Kiosk Quick Switcher
  document.querySelectorAll('.kiosk-segment-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      triggerHaptic();
      const pinId = parseInt(btn.getAttribute('data-kiosk-id'));
      selectKiosk(pinId);
    });
  });

  // Floating Place Card Confirm Button
  const placeConfirmBtn = document.getElementById('placeConfirmBtn');
  if (placeConfirmBtn) {
    placeConfirmBtn.addEventListener('click', () => {
      triggerHaptic();
      const activeKioskId = parseInt(pickupSelect.value) || 1;
      const kiosk = KIOSKS.find(k => k.id === activeKioskId) || KIOSKS[0];
      showDynamicPill(`Точка выбрана: ${kiosk.shortName}`);
    });
  }
}

// RENDER PRODUCTS MENU
function renderMenu() {
  const filtered = PRODUCTS.filter(item => {
    const matchCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery) ||
                        item.desc.toLowerCase().includes(searchQuery);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #86868b;">
        <h3 style="font-size: 18px; color: #1d1d1f; margin-bottom: 6px;">Вкусов не найдено</h3>
        <p style="font-size: 14px;">Попробуйте изменить запрос или переключить категорию.</p>
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = filtered.map(item => `
    <article class="product-card" data-id="${item.id}">
      <div class="card-illustration-wrap">
        ${item.category === 'berry' && item.name.includes('Vegan') ? '<span class="product-chip chip-vegan">Vegan</span>' : ''}
        ${renderProductMedia(item.vectorKey, item.name)}
      </div>
      <div class="card-details">
        <span class="card-weight-tag">${item.weight}</span>
        <h3 class="card-title">${item.name}</h3>
        <p class="card-description">${item.desc}</p>
        <div class="card-action-bar">
          <span class="card-price-value">${item.price} ₽</span>
          <button class="card-add-button" onclick="openCustomizer(${item.id})">
            <span>Выбрать</span>
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// RENDER KIOSKS
function renderKiosks() {
  kiosksContainer.innerHTML = KIOSKS.map((kiosk, idx) => `
    <div class="kiosk-grid-card ${idx === 0 ? 'active' : ''}" data-kiosk-id="${kiosk.id}" onclick="selectKiosk(${kiosk.id})">
      <div class="kiosk-card-top">
        <span class="kiosk-card-num">0${kiosk.id}</span>
        <span class="kiosk-card-wait">${kiosk.wait}</span>
      </div>
      <div class="kiosk-card-body">
        <h4 class="kiosk-card-title">${kiosk.shortName}</h4>
        <p class="kiosk-card-spot">${kiosk.spot} • ${kiosk.walk}</p>
        <p class="kiosk-card-desc">${kiosk.desc}</p>
      </div>
      <div class="kiosk-card-foot">
        <span class="kiosk-card-action">${idx === 0 ? 'Выбран для получения' : 'Выбрать точку'}</span>
      </div>
    </div>
  `).join('');

  selectKiosk(1);
}

// SELECT KIOSK
window.selectKiosk = function(kioskId) {
  const kiosk = KIOSKS.find(k => k.id === kioskId) || KIOSKS[0];

  // 1. Sync Map Pins
  document.querySelectorAll('.apple-poi-pin').forEach(pin => {
    const isTarget = parseInt(pin.getAttribute('data-kiosk-id')) === kioskId;
    pin.classList.toggle('active', isTarget);
  });

  // 2. Sync Kiosk Cards
  document.querySelectorAll('.kiosk-grid-card').forEach(card => {
    const isTarget = parseInt(card.getAttribute('data-kiosk-id')) === kioskId;
    card.classList.toggle('active', isTarget);
    const actionEl = card.querySelector('.kiosk-card-action');
    if (actionEl) {
      actionEl.textContent = isTarget ? 'Выбран для получения' : 'Выбрать точку';
    }
  });

  // 3. Sync Checkout Select
  if (pickupSelect) {
    pickupSelect.value = kioskId;
  }
};

// CUSTOMIZER MODAL
window.openCustomizer = function(productId) {
  triggerHaptic();
  selectedItemForCustom = PRODUCTS.find(p => p.id === productId);
  if (!selectedItemForCustom) return;

  const isDrink = selectedItemForCustom.category === 'drinks';

  currentCustomization = {
    cone: isDrink ? 'Стаканчик с крышкой' : 'Вафельный рожок',
    topping: 'Без добавок'
  };

  customizerTitle.textContent = selectedItemForCustom.name;

  customizerContent.innerHTML = `
    <div style="width: 140px; height: 140px; margin: 0 auto 16px; background: #f5f5f7; border-radius: 20px; overflow: hidden; display: flex; align-items: center; justify-content: center;">
      ${renderProductMedia(selectedItemForCustom.vectorKey, selectedItemForCustom.name)}
    </div>
    <p style="font-size: 14px; color: #6e6e73; text-align: center; margin-bottom: 20px;">${selectedItemForCustom.desc}</p>

    ${!isDrink ? `
      <div class="custom-option-label">Форма подачи:</div>
      <div class="apple-chip-group" id="coneChips">
        <button type="button" class="apple-choice-chip selected" data-value="Вафельный рожок">Вафельный рожок</button>
        <button type="button" class="apple-choice-chip" data-value="Шоколадный рожок (+20 ₽)">Шоколадный рожок (+20 ₽)</button>
        <button type="button" class="apple-choice-chip" data-value="Креманка">Креманка</button>
      </div>

      <div class="custom-option-label">Топпинги:</div>
      <div class="apple-chip-group" id="toppingChips">
        <button type="button" class="apple-choice-chip selected" data-value="Без добавок">Без добавок</button>
        <button type="button" class="apple-choice-chip" data-value="Соленая карамель (+30 ₽)">Карамель (+30 ₽)</button>
        <button type="button" class="apple-choice-chip" data-value="Дробленые орехи (+30 ₽)">Орехи (+30 ₽)</button>
        <button type="button" class="apple-choice-chip" data-value="Маршмеллоу (+30 ₽)">Маршмеллоу (+30 ₽)</button>
      </div>
    ` : `
      <div class="custom-option-label">Охлаждение:</div>
      <div class="apple-chip-group" id="coneChips">
        <button type="button" class="apple-choice-chip selected" data-value="Со льдом">Со льдом</button>
        <button type="button" class="apple-choice-chip" data-value="Мало льда">Мало льда</button>
      </div>
    `}

    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 28px; padding-top: 16px; border-top: 1px solid rgba(0,0,0,0.06);">
      <span id="customFinalCost" style="font-size: 20px; font-weight: 700; color: #1d1d1f;">${selectedItemForCustom.price} ₽</span>
      <button class="apple-btn apple-btn-primary" onclick="confirmCustomAddToCart()">
        Добавить в заказ
      </button>
    </div>
  `;

  bindChipGroup('coneChips', 'cone');
  bindChipGroup('toppingChips', 'topping');

  openSheet(customizerSheet);
};

function bindChipGroup(groupId, stateField) {
  const group = document.getElementById(groupId);
  if (!group) return;

  group.addEventListener('click', (e) => {
    if (e.target.classList.contains('apple-choice-chip')) {
      triggerHaptic();
      group.querySelectorAll('.apple-choice-chip').forEach(c => c.classList.remove('selected'));
      e.target.classList.add('selected');
      currentCustomization[stateField] = e.target.dataset.value;
      recalcCustomPrice();
    }
  });
}

function recalcCustomPrice() {
  if (!selectedItemForCustom) return;
  let price = selectedItemForCustom.price;
  if (currentCustomization.cone.includes('+20')) price += 20;
  if (currentCustomization.topping.includes('+30')) price += 30;

  const costEl = document.getElementById('customFinalCost');
  if (costEl) costEl.textContent = `${price} ₽`;
}

// CONFIRM & ADD TO CART
window.confirmCustomAddToCart = function() {
  if (!selectedItemForCustom) return;
  triggerHaptic();

  let extra = 0;
  if (currentCustomization.cone.includes('+20')) extra += 20;
  if (currentCustomization.topping.includes('+30')) extra += 30;

  const finalCost = selectedItemForCustom.price + extra;
  const itemKey = `${selectedItemForCustom.id}_${currentCustomization.cone}_${currentCustomization.topping}`;

  const existing = cart.find(i => i.key === itemKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key: itemKey,
      id: selectedItemForCustom.id,
      name: selectedItemForCustom.name,
      vectorKey: selectedItemForCustom.vectorKey,
      price: finalCost,
      cone: currentCustomization.cone,
      topping: currentCustomization.topping,
      qty: 1
    });
  }

  saveCart();
  updateCart();
  closeSheet(customizerSheet);
  showDynamicPill(`Добавлено: ${selectedItemForCustom.name}`);
};

// CART LOGIC
function saveCart() {
  localStorage.setItem('apple_park_cart', JSON.stringify(cart));
}

function updateCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  cartCount.textContent = totalCount;
  cartTotalSum.textContent = `${totalSum} ₽`;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart-view">
        <h4 style="font-size: 16px; font-weight: 600; margin-bottom: 6px;">Корзина пуста</h4>
        <p style="font-size: 13.5px; color: #86868b;">Выберите вкус пломбира или напиток в меню.</p>
      </div>
    `;
    if (cartFooter) cartFooter.style.display = 'none';
  } else {
    if (cartFooter) cartFooter.style.display = 'block';
    cartItemsList.innerHTML = cart.map(item => `
      <div class="cart-item-row">
        <div class="cart-item-vector">
          <div style="width: 44px; height: 44px; border-radius: 10px; overflow: hidden;">
            ${renderProductMedia(item.vectorKey, item.name)}
          </div>
        </div>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${item.cone} • ${item.topping}</div>
          <div class="cart-item-cost">${item.price} ₽</div>
        </div>
        <div class="cart-stepper">
          <button class="stepper-btn" onclick="stepCartQty('${item.key}', -1)">-</button>
          <span class="stepper-value">${item.qty}</span>
          <button class="stepper-btn" onclick="stepCartQty('${item.key}', 1)">+</button>
        </div>
      </div>
    `).join('');
  }
}

window.stepCartQty = function(key, delta) {
  triggerHaptic();
  const index = cart.findIndex(i => i.key === key);
  if (index !== -1) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    updateCart();
  }
};

// CHECKOUT SUBMIT
function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (cart.length === 0) return;

  triggerHaptic();
  const kioskId = parseInt(pickupSelect.value);
  const kiosk = KIOSKS.find(k => k.id === kioskId) || KIOSKS[0];
  const totalSum = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const orderNumber = `#PK-${Math.floor(1000 + Math.random() * 9000)}`;

  // Set success data
  successOrderNum.textContent = orderNumber;
  successLocationText.textContent = kiosk.name;
  successSumText.textContent = `${totalSum} ₽`;

  // Clear cart
  cart = [];
  saveCart();
  updateCart();
  closeSheet(cartSheet);

  // Present Success Sheet
  openSheet(orderSuccessSheet);
  showDynamicPill(`Заказ ${orderNumber} успешно оформлен!`);
}

// SHEET CONTROLS (Spring Physics Emulation)
function openSheet(sheetElement) {
  sheetElement.classList.add('open');
  sheetElement.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeSheet(sheetElement) {
  sheetElement.classList.remove('open');
  sheetElement.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// DYNAMIC PILL NOTIFICATION
let pillTimeout = null;
function showDynamicPill(text) {
  pillMessage.textContent = text;
  dynamicPill.classList.add('show');

  if (pillTimeout) clearTimeout(pillTimeout);
  pillTimeout = setTimeout(() => {
    dynamicPill.classList.remove('show');
  }, 2600);
}

// MULTIMODAL HAPTICS (Apple HIG Causality & Feedback)
function triggerHaptic() {
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate(12);
    } catch (e) {
      // Ignore if not supported
    }
  }
}
