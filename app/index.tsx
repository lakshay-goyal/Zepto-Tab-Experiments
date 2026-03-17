import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ZeptoTabBar, { ZeptoTab } from "../components/ZeptoTabBar";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

// ── Tab definitions ───────────────────────────────────────────────────────────

const MAIN_TABS: ZeptoTab[] = [
  { id: "zepto",     label: "zepto",       brandColor: "#7C3AED" },
  { id: "offzone",   label: "50%",         sublabel: "OFF ZONE", brandColor: "#15803D" },
  { id: "supermall", label: "Super Mall.", brandColor: "#1F2937" },
  {
    id: "fresh",
    label: "Fresh",
    icon: <Text style={{ fontSize: 12, lineHeight: 14 }}>🌿</Text>,
    brandColor: "#15803D",
  },
];

// ── SuperMall data ────────────────────────────────────────────────────────────

const SUB_TABS = [
  { id: "mall",        label: "Mall",        icon: "🛍️", color: "#F3F0FF" },
  { id: "beauty",      label: "Beauty",      icon: "💄", color: "#FFF0F3" },
  { id: "dealstore",   label: "Deal Store",  icon: "🏷️", color: "#FFFBE0" },
  { id: "electronics", label: "Electronics", icon: "🎧", color: "#EFF6FF" },
  { id: "fashion",     label: "Fashion",     icon: "👕", color: "#F0FDF4" },
];

const MALL_DATA: Record<string, {
  heading: string;
  subheading: string;
  categories: string[];
  products: { name: string; price: number; mrp: number; options: number; color: string; emoji: string }[];
}> = {
  mall: {
    heading: "Blockbuster Deals", subheading: "for you",
    categories: ["Men's Topwear", "Earphones", "Women's Topwear", "Home", "Mobiles"],
    products: [
      { name: "Men's Oversized Tee",   price: 240,  mrp: 999,  options: 4, color: "#E8F5E9", emoji: "👕" },
      { name: "French Terry Joggers",  price: 290,  mrp: 999,  options: 5, color: "#FFF3E0", emoji: "👖" },
      { name: "Casual Sneakers",       price: 499,  mrp: 1499, options: 3, color: "#F3E5F5", emoji: "👟" },
      { name: "Sling Bag",             price: 349,  mrp: 899,  options: 2, color: "#E3F2FD", emoji: "👜" },
      { name: "Sunglasses",            price: 199,  mrp: 799,  options: 6, color: "#FCE4EC", emoji: "🕶️" },
      { name: "Cap - Pack of 1",       price: 149,  mrp: 499,  options: 3, color: "#E0F2F1", emoji: "🧢" },
    ],
  },
  beauty: {
    heading: "Beauty Picks", subheading: "trending now",
    categories: ["Skincare", "Haircare", "Makeup", "Fragrance", "Combos"],
    products: [
      { name: "Vitamin C Serum",      price: 349, mrp: 699, options: 2, color: "#FFF9C4", emoji: "🧴" },
      { name: "Hydrating Face Wash",  price: 199, mrp: 399, options: 3, color: "#FCE4EC", emoji: "🫧" },
      { name: "SPF 50 Sunscreen",     price: 299, mrp: 599, options: 2, color: "#FFF3E0", emoji: "☀️" },
      { name: "Lip Gloss Set",        price: 249, mrp: 599, options: 5, color: "#F8BBD9", emoji: "💋" },
      { name: "Hair Oil - 200ml",     price: 179, mrp: 350, options: 1, color: "#DCEDC8", emoji: "💆" },
      { name: "Sheet Mask Pack",      price: 399, mrp: 799, options: 4, color: "#B3E5FC", emoji: "🧖" },
    ],
  },
  dealstore: {
    heading: "🔥 Hot Deals", subheading: "up to 80% off",
    categories: ["Under ₹99", "Under ₹199", "Combos", "Flash Sale", "Clearance"],
    products: [
      { name: "Wireless Earbuds",       price: 499, mrp: 2499, options: 2, color: "#EDE7F6", emoji: "🎧" },
      { name: "Stainless Steel Bottle", price: 99,  mrp: 499,  options: 3, color: "#E0F7FA", emoji: "🍶" },
      { name: "Yoga Mat",               price: 299, mrp: 999,  options: 2, color: "#F1F8E9", emoji: "🧘" },
      { name: "Power Bank 10000mAh",    price: 699, mrp: 1999, options: 1, color: "#FFF8E1", emoji: "🔋" },
      { name: "Phone Case Bundle",      price: 149, mrp: 599,  options: 6, color: "#FCE4EC", emoji: "📱" },
      { name: "Smart Watch Strap",      price: 199, mrp: 799,  options: 5, color: "#E8EAF6", emoji: "⌚" },
    ],
  },
  electronics: {
    heading: "Top Electronics", subheading: "best sellers",
    categories: ["Mobiles", "Laptops", "Audio", "Accessories", "Smart Home"],
    products: [
      { name: "Noise Cancelling Buds", price: 1299, mrp: 3499, options: 3, color: "#E8EAF6", emoji: "🎧" },
      { name: "USB-C Hub 7-in-1",      price: 799,  mrp: 1999, options: 2, color: "#E0F2F1", emoji: "🔌" },
      { name: "Mechanical Keyboard",   price: 1499, mrp: 3999, options: 4, color: "#FFF3E0", emoji: "⌨️" },
      { name: "LED Desk Lamp",         price: 449,  mrp: 1199, options: 3, color: "#FFFDE7", emoji: "💡" },
      { name: "Bluetooth Speaker",     price: 899,  mrp: 2499, options: 2, color: "#F3E5F5", emoji: "🔊" },
      { name: "Webcam 1080p",          price: 1099, mrp: 2799, options: 1, color: "#E3F2FD", emoji: "📷" },
    ],
  },
  fashion: {
    heading: "Fashion Finds", subheading: "new arrivals",
    categories: ["Men", "Women", "Kids", "Footwear", "Accessories"],
    products: [
      { name: "Linen Kurta",    price: 499, mrp: 1299, options: 5, color: "#FBE9E7", emoji: "👘" },
      { name: "Slim Fit Jeans", price: 699, mrp: 1999, options: 6, color: "#E3F2FD", emoji: "👖" },
      { name: "Floral Dress",   price: 599, mrp: 1499, options: 4, color: "#FCE4EC", emoji: "👗" },
      { name: "Sports Shorts",  price: 299, mrp: 799,  options: 3, color: "#E8F5E9", emoji: "🩳" },
      { name: "Formal Shirt",   price: 449, mrp: 1199, options: 5, color: "#E8EAF6", emoji: "👔" },
      { name: "Puffer Jacket",  price: 999, mrp: 2999, options: 3, color: "#FFF3E0", emoji: "🧥" },
    ],
  },
};

// ── Root component ────────────────────────────────────────────────────────────

export default function Index() {
  const [activeMain, setActiveMain] = useState("zepto");
  const [activeSub,  setActiveSub]  = useState("mall");

  const searchPlaceholder = {
    zepto:     'Search "milk, bread, eggs…"',
    offzone:   'Search deals up to 50% off…',
    supermall: 'Search fashion, electronics…',
    fresh:     'Search fresh vegetables, fruits…',
  }[activeMain] ?? "Search…";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1A0E5E" }} edges={["top"]}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={{ backgroundColor: "#1A0E5E", paddingTop: 8 }}>

        {/* Delivery row */}
        <View style={s.deliveryRow}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Text style={{ fontSize: 18 }}>⚡</Text>
              <Text style={{ color: "white", fontSize: 20, fontWeight: "900" }}>10 minutes</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 }}>
              <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, flex: 1 }} numberOfLines={1}>
                Ejipura - 7th Cross Road, Ejipura, Bangalore, ...
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }}>▾</Text>
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            {/* Wallet */}
            <View style={s.walletBadge}>
              <View style={s.walletIcon}>
                <Text style={{ color: "white", fontSize: 9, fontWeight: "900" }}>Z</Text>
              </View>
              <Text style={{ color: "white", fontWeight: "700", fontSize: 12 }}>₹0</Text>
            </View>
            {/* Avatar */}
            <View style={s.avatar}>
              <Text style={{ fontSize: 16 }}>👤</Text>
            </View>
          </View>
        </View>

        {/* Tab bar */}
        <ZeptoTabBar
          tabs={MAIN_TABS}
          activeTab={activeMain}
          onTabChange={setActiveMain}
        />
      </View>

      {/* ── White content area ────────────────────────────────────────────── */}
      <View style={{ flex: 1, backgroundColor: "white" }}>

        {/* Search row — always visible */}
        <View style={s.searchRow}>
          <View style={s.searchInput}>
            <Text style={{ fontSize: 15 }}>🔍</Text>
            <TextInput
              placeholder={searchPlaceholder}
              placeholderTextColor="#9CA3AF"
              style={{ flex: 1, fontSize: 13, color: "#111827" }}
            />
          </View>
          <View style={s.festivalBadge}>
            <Text style={{ color: "#EA580C", fontSize: 10, fontWeight: "700", lineHeight: 14 }}>
              Celebrate{"\n"}Every Festival 🌸
            </Text>
          </View>
        </View>

        {/* Per-tab content */}
        {activeMain === "zepto"     && <ZeptoContent />}
        {activeMain === "offzone"   && <OffZoneContent />}
        {activeMain === "supermall" && (
          <SuperMallContent
            activeSub={activeSub}
            onSubChange={setActiveSub}
            data={MALL_DATA[activeSub]}
          />
        )}
        {activeMain === "fresh"     && <FreshContent />}
      </View>
    </SafeAreaView>
  );
}

// ── Tab content: Zepto ────────────────────────────────────────────────────────

const ZEPTO_CATS = [
  { emoji: "🥦", label: "Vegetables" },
  { emoji: "🥛", label: "Dairy" },
  { emoji: "🍎", label: "Fruits" },
  { emoji: "🧴", label: "Personal\nCare" },
  { emoji: "🧹", label: "Household" },
];

function ZeptoContent() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} showsVerticalScrollIndicator={false}>
      {/* Delivery banner */}
      <View style={s.greenBanner}>
        <Text style={{ fontSize: 20 }}>🚀</Text>
        <View>
          <Text style={{ color: "#14532D", fontWeight: "800", fontSize: 15 }}>
            Delivering in 10 minutes
          </Text>
          <Text style={{ color: "#166534", fontSize: 12, marginTop: 1 }}>
            Order now — we're lightning fast ⚡
          </Text>
        </View>
      </View>

      {/* Categories */}
      <View style={{ paddingTop: 18, paddingBottom: 8, paddingHorizontal: 4 }}>
        <Text style={s.sectionTitle}>Shop by Category</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 16, paddingBottom: 20 }}
      >
        {ZEPTO_CATS.map((cat) => (
          <TouchableOpacity key={cat.label} style={{ alignItems: "center", width: 72 }} activeOpacity={0.7}>
            <View style={[s.catCircle, { backgroundColor: "#ECFDF5" }]}>
              <Text style={{ fontSize: 26 }}>{cat.emoji}</Text>
            </View>
            <Text style={s.catLabel} numberOfLines={2}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Quick picks heading */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
        <Text style={s.sectionTitle}>Quick Picks</Text>
      </View>
      <View style={s.productGrid}>
        {[
          { name: "Full Cream Milk 1L",  price: 68,  mrp: 72,  color: "#EFF6FF", emoji: "🥛" },
          { name: "Fresh Spinach 200g",  price: 25,  mrp: 35,  color: "#F0FDF4", emoji: "🥬" },
          { name: "Eggs - 6 pack",       price: 79,  mrp: 90,  color: "#FFF7ED", emoji: "🥚" },
          { name: "Whole Wheat Bread",   price: 45,  mrp: 55,  color: "#FFFBE8", emoji: "🍞" },
        ].map((item, i) => (
          <ProductCard key={i} item={{ ...item, options: 1 }} width={CARD_WIDTH} />
        ))}
      </View>
    </ScrollView>
  );
}

// ── Tab content: 50% Off Zone ─────────────────────────────────────────────────

const OFFZONE_PRODUCTS = [
  { emoji: "👟", name: "Trendy Sneakers",    price: 299, bg: "#F0FDF4" },
  { emoji: "👗", name: "Floral Summer Dress", price: 399, bg: "#FFF0F6" },
  { emoji: "🎧", name: "Wireless Headphones", price: 499, bg: "#EEF2FF" },
];

function OffZoneContent() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={s.offzoneBanner}>
        <Text style={{ fontSize: 28, fontWeight: "900", color: "#DC2626" }}>50%</Text>
        <View>
          <Text style={{ color: "#111827", fontWeight: "800", fontSize: 16 }}>OFF ZONE</Text>
          <Text style={{ color: "#6B7280", fontSize: 12 }}>Limited time flash deals</Text>
        </View>
        <View style={s.flashBadge}>
          <Text style={{ fontSize: 18 }}>⚡</Text>
        </View>
      </View>

      {/* Product cards row */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <Text style={s.sectionTitle}>Today's Hot Picks</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12, paddingBottom: 20 }}
      >
        {OFFZONE_PRODUCTS.map((item) => (
          <OffZoneCard key={item.name} item={item} />
        ))}
      </ScrollView>

      {/* More deals grid */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
        <Text style={s.sectionTitle}>More Deals</Text>
      </View>
      <View style={s.productGrid}>
        {[
          { name: "Denim Jacket",     price: 599, mrp: 1199, color: "#EEF2FF", emoji: "🧥" },
          { name: "Running Shoes",    price: 449, mrp: 899,  color: "#F0FDF4", emoji: "👟" },
          { name: "Crossbody Bag",    price: 349, mrp: 699,  color: "#FFF7ED", emoji: "👜" },
          { name: "Sunglasses",       price: 199, mrp: 399,  color: "#FFF0F6", emoji: "🕶️" },
        ].map((item, i) => (
          <ProductCard key={i} item={{ ...item, options: 3 }} width={CARD_WIDTH} />
        ))}
      </View>
    </ScrollView>
  );
}

function OffZoneCard({ item }: { item: typeof OFFZONE_PRODUCTS[0] }) {
  return (
    <View style={[s.offzoneCard, { backgroundColor: item.bg }]}>
      {/* 50% OFF badge */}
      <View style={s.offBadge}>
        <Text style={{ color: "white", fontSize: 10, fontWeight: "800" }}>50% OFF</Text>
      </View>
      <Text style={{ fontSize: 52, marginTop: 20 }}>{item.emoji}</Text>
      <Text style={{ fontSize: 13, fontWeight: "700", color: "#111827", marginTop: 8 }} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={{ fontSize: 16, fontWeight: "900", color: "#111827", marginTop: 4 }}>
        ₹{item.price}
      </Text>
      <TouchableOpacity style={s.addBtn} activeOpacity={0.8}>
        <Text style={{ color: "#F43F5E", fontWeight: "800", fontSize: 13 }}>ADD</Text>
      </TouchableOpacity>
    </View>
  );
}

// ── Tab content: Super Mall ───────────────────────────────────────────────────

const MALL_CATS = [
  { emoji: "👔", label: "Fashion",     bg: "#EEF2FF" },
  { emoji: "💻", label: "Electronics", bg: "#F0FDF4" },
  { emoji: "💄", label: "Beauty",      bg: "#FFF0F6" },
  { emoji: "🏠", label: "Home",        bg: "#FFF7ED" },
  { emoji: "🧸", label: "Toys",        bg: "#FFFBE8" },
  { emoji: "⚽", label: "Sports",      bg: "#F0FDF4" },
];

function SuperMallContent({
  activeSub,
  onSubChange,
  data,
}: {
  activeSub: string;
  onSubChange: (id: string) => void;
  data: typeof MALL_DATA["mall"];
}) {
  return (
    <>
      {/* 2-column category grid */}
      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
        <Text style={s.sectionTitle}>Browse Categories</Text>
      </View>
      <View style={s.mallGrid}>
        {MALL_CATS.map((cat) => (
          <TouchableOpacity key={cat.label} style={[s.mallTile, { backgroundColor: cat.bg }]} activeOpacity={0.75}>
            <Text style={{ fontSize: 28 }}>{cat.emoji}</Text>
            <Text style={{ fontSize: 12, fontWeight: "600", color: "#374151", marginTop: 6 }}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Sub-navigation */}
      <View style={{ borderBottomWidth: 1, borderBottomColor: "#F3F4F6", marginTop: 8 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 8 }}>
          {SUB_TABS.map((tab) => {
            const isActive = activeSub === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => onSubChange(tab.id)}
                activeOpacity={0.75}
                style={{ alignItems: "center", paddingHorizontal: 14, paddingTop: 10, paddingBottom: 0 }}
              >
                <View style={[s.subTabCircle, { backgroundColor: tab.color }]}>
                  <Text style={{ fontSize: 22 }}>{tab.icon}</Text>
                </View>
                <Text style={{ fontSize: 11, fontWeight: isActive ? "700" : "500", color: isActive ? "#111827" : "#6B7280", marginBottom: 6 }}>
                  {tab.label}
                </Text>
                <View style={{ height: 2.5, width: "100%", borderRadius: 2, backgroundColor: isActive ? "#111827" : "transparent" }} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Product grid */}
      <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingTop: 16, paddingBottom: 8, alignItems: "center" }}>
          <Text style={{ fontSize: 20, fontWeight: "800", color: "#111827" }}>{data.heading}</Text>
          <Text style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>{data.subheading}</Text>
        </View>
        <View style={s.productGrid}>
          {data.products.map((item, i) => (
            <ProductCard key={i} item={{ ...item }} width={CARD_WIDTH} />
          ))}
        </View>
      </ScrollView>
    </>
  );
}

// ── Tab content: Fresh ────────────────────────────────────────────────────────

const FRESH_CARDS = [
  { emoji: "🥕", name: "Fresh Carrots",    price: 29, weight: "500g", bg: "#FFF7ED" },
  { emoji: "🍅", name: "Ripe Tomatoes",    price: 39, weight: "500g", bg: "#FFF0F0" },
  { emoji: "🥬", name: "Baby Spinach",     price: 25, weight: "200g", bg: "#F0FDF4" },
  { emoji: "🌽", name: "Sweet Corn",       price: 49, weight: "2 pcs", bg: "#FFFBE8" },
  { emoji: "🥒", name: "Cucumber",         price: 19, weight: "300g", bg: "#ECFDF5" },
  { emoji: "🧅", name: "Red Onion",        price: 35, weight: "500g", bg: "#FFF7ED" },
];

function FreshContent() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F9FAFB" }} showsVerticalScrollIndicator={false}>
      {/* Banner */}
      <View style={s.freshBanner}>
        <Text style={{ fontSize: 22 }}>🌾</Text>
        <View>
          <Text style={{ color: "#14532D", fontWeight: "800", fontSize: 15 }}>Farm Fresh Picks</Text>
          <Text style={{ color: "#166534", fontSize: 12, marginTop: 1 }}>
            Sourced fresh daily from local farms
          </Text>
        </View>
      </View>

      {/* Horizontal fresh cards */}
      <View style={{ paddingHorizontal: 16, paddingTop: 18, paddingBottom: 10 }}>
        <Text style={s.sectionTitle}>Today's Harvest 🌱</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12, paddingBottom: 4 }}
      >
        {FRESH_CARDS.map((item) => (
          <FreshCard key={item.name} item={item} />
        ))}
      </ScrollView>

      {/* More fresh items grid */}
      <View style={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 12 }}>
        <Text style={s.sectionTitle}>Bundles & Kits</Text>
      </View>
      <View style={s.productGrid}>
        {[
          { name: "Salad Bundle",       price: 99,  mrp: 149, color: "#F0FDF4", emoji: "🥗" },
          { name: "Soup Veggie Kit",    price: 129, mrp: 199, color: "#FFF7ED", emoji: "🍲" },
          { name: "Smoothie Pack",      price: 149, mrp: 220, color: "#FFF0F6", emoji: "🥤" },
          { name: "Breakfast Box",      price: 179, mrp: 250, color: "#FFFBE8", emoji: "🧺" },
        ].map((item, i) => (
          <ProductCard key={i} item={{ ...item, options: 1 }} width={CARD_WIDTH} />
        ))}
      </View>
    </ScrollView>
  );
}

function FreshCard({ item }: { item: typeof FRESH_CARDS[0] }) {
  return (
    <View style={[s.freshCard, { backgroundColor: item.bg }]}>
      <Text style={{ fontSize: 44 }}>{item.emoji}</Text>
      <Text style={{ fontSize: 13, fontWeight: "700", color: "#14532D", marginTop: 8 }} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{item.weight}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 8, width: "100%" }}>
        <Text style={{ fontSize: 15, fontWeight: "800", color: "#14532D" }}>₹{item.price}</Text>
        <TouchableOpacity style={s.freshAddBtn} activeOpacity={0.8}>
          <Text style={{ color: "#15803D", fontWeight: "800", fontSize: 12 }}>ADD</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Product Card (shared) ─────────────────────────────────────────────────────

function ProductCard({
  item,
  width,
}: {
  item: { name: string; price: number; mrp: number; options: number; color: string; emoji: string };
  width: number;
}) {
  const discount = Math.round(((item.mrp - item.price) / item.mrp) * 100);
  return (
    <View style={[s.productCard, { width }]}>
      <View style={[s.productImgArea, { backgroundColor: item.color }]}>
        <Text style={{ fontSize: 56 }}>{item.emoji}</Text>
        <View style={s.discountBadge}>
          <Text style={{ fontSize: 10, fontWeight: "700", color: "#D97706" }}>{discount}% OFF</Text>
        </View>
        <TouchableOpacity style={s.heartBtn} activeOpacity={0.7}>
          <View style={s.heartCircle}>
            <Text style={{ fontSize: 13 }}>🤍</Text>
          </View>
        </TouchableOpacity>
        <View style={s.addBtnWrap}>
          <TouchableOpacity style={s.addBtnCard} activeOpacity={0.8}>
            <Text style={{ color: "#F43F5E", fontWeight: "800", fontSize: 13 }}>ADD</Text>
          </TouchableOpacity>
          {item.options > 1 && (
            <Text style={{ fontSize: 9, color: "#6B7280", marginTop: 2 }}>{item.options} options</Text>
          )}
        </View>
      </View>
      <View style={{ padding: 10 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: "#111827" }}>₹{item.price}</Text>
          <Text style={{ fontSize: 12, color: "#9CA3AF", textDecorationLine: "line-through" }}>₹{item.mrp}</Text>
        </View>
        <Text style={{ fontSize: 12, color: "#374151", marginTop: 2, fontWeight: "500" }} numberOfLines={2}>
          {item.name}
        </Text>
      </View>
    </View>
  );
}

// ── Shared styles ─────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  // Header
  deliveryRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, marginBottom: 12 },
  walletBadge: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderColor: "#8B5CF6", borderRadius: 100, paddingHorizontal: 10, paddingVertical: 5, gap: 5 },
  walletIcon:  { width: 18, height: 18, borderRadius: 4, backgroundColor: "#7C3AED", alignItems: "center", justifyContent: "center" },
  avatar:      { width: 34, height: 34, borderRadius: 17, backgroundColor: "#4B5563", alignItems: "center", justifyContent: "center" },

  // Search
  searchRow:   { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 10, gap: 8, backgroundColor: "white" },
  searchInput: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#F3F4F6", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  festivalBadge: { backgroundColor: "#FFF7ED", borderWidth: 1, borderColor: "#FED7AA", borderRadius: 12, paddingHorizontal: 10, paddingVertical: 8 },

  // Zepto tab
  greenBanner: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#DCFCE7", margin: 16, borderRadius: 14, padding: 14 },

  // Offzone tab
  offzoneBanner: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#FEF2F2", margin: 16, borderRadius: 14, padding: 14 },
  flashBadge:    { marginLeft: "auto" as any, backgroundColor: "#FEF9C3", borderRadius: 20, padding: 8 },
  offzoneCard:   { width: 140, borderRadius: 16, padding: 14, alignItems: "center", overflow: "hidden" },
  offBadge:      { position: "absolute", top: 10, left: 10, backgroundColor: "#DC2626", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  addBtn:        { marginTop: 10, borderWidth: 1.5, borderColor: "#F43F5E", borderRadius: 8, paddingHorizontal: 20, paddingVertical: 6, backgroundColor: "white" },

  // SuperMall tab
  mallGrid:    { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 10, marginBottom: 4 },
  mallTile:    { width: (width - 52) / 2, borderRadius: 14, padding: 16, alignItems: "center", justifyContent: "center" },
  subTabCircle:{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", marginBottom: 5 },

  // Fresh tab
  freshBanner: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#DCFCE7", margin: 16, borderRadius: 14, padding: 14 },
  freshCard:   { width: 130, borderRadius: 16, padding: 14, alignItems: "center" },
  freshAddBtn: { borderWidth: 1.5, borderColor: "#15803D", borderRadius: 8, paddingHorizontal: 14, paddingVertical: 4, backgroundColor: "white" },

  // Shared
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#111827" },
  catCircle:    { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", marginBottom: 6 },
  catLabel:     { fontSize: 11, color: "#374151", fontWeight: "600", textAlign: "center", lineHeight: 14 },
  productGrid:  { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 12, gap: 12, paddingBottom: 32 },

  // Product Card
  productCard:    { backgroundColor: "white", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  productImgArea: { height: 150, alignItems: "center", justifyContent: "center", position: "relative" },
  discountBadge:  { position: "absolute", top: 8, left: 8, backgroundColor: "#FEF3C7", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  heartBtn:       { position: "absolute", top: 8, right: 8 },
  heartCircle:    { width: 28, height: 28, borderRadius: 14, backgroundColor: "white", alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 1 },
  addBtnWrap:     { position: "absolute", bottom: 8, right: 8, alignItems: "center" },
  addBtnCard:     { borderWidth: 1.5, borderColor: "#F43F5E", borderRadius: 8, paddingHorizontal: 18, paddingVertical: 6, backgroundColor: "white" },
});
