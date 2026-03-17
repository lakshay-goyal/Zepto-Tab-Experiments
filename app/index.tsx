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
import ZeptoTabBar, { ZeptoTab, ZeptoTheme, THEMES } from "../components/ZeptoTabBar";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

// ── Tab definitions ───────────────────────────────────────────────────────────

const TABS: ZeptoTab[] = [
  {
    id:    "restaurants",
    label: "Restaurants",
    icon:  <Text style={{ fontSize: 16 }}>🍽️</Text>,
  },
  {
    id:    "grocery",
    label: "Grocery",
    icon:  <Text style={{ fontSize: 16 }}>🛒</Text>,
  },
];

// ── Root ─────────────────────────────────────────────────────────────────────

export default function Index() {
  const [activeTab, setActiveTab] = useState<"restaurants" | "grocery">("restaurants");

  const theme: ZeptoTheme = THEMES[activeTab];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.headerBg }} edges={["top"]}>

      {/* ── Themed header ── */}
      <View style={{ backgroundColor: theme.headerBg, paddingTop: 8 }}>

        {/* Delivery row */}
        <View style={s.deliveryRow}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Text style={{ fontSize: 18 }}>
                {activeTab === "restaurants" ? "🍽️" : "⚡"}
              </Text>
              <Text style={{ color: "white", fontSize: 19, fontWeight: "900" }}>
                {activeTab === "restaurants" ? "25 minutes" : "10 minutes"}
              </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 }}>
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, flex: 1 }} numberOfLines={1}>
                Ejipura - 7th Cross Road, Ejipura, Bangalore, ...
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>▾</Text>
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            {/* Wallet */}
            <View style={[s.walletBadge, { borderColor: "rgba(255,255,255,0.4)" }]}>
              <View style={[s.walletIcon, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
                <Text style={{ color: "white", fontSize: 9, fontWeight: "900" }}>
                  {activeTab === "restaurants" ? "R" : "G"}
                </Text>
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
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={(id) => setActiveTab(id as "restaurants" | "grocery")}
          theme={theme}
        />
      </View>

      {/* ── Content area ── */}
      <View style={{ flex: 1, backgroundColor: "#F8F9FA" }}>

        {/* Search bar */}
        <View style={[s.searchRow, { backgroundColor: theme.headerBg + "12" }]}>
          <View style={s.searchBox}>
            <Text style={{ fontSize: 15 }}>🔍</Text>
            <TextInput
              placeholder={
                activeTab === "restaurants"
                  ? 'Search restaurants, cuisines…'
                  : 'Search "milk, bread, eggs…"'
              }
              placeholderTextColor="#9CA3AF"
              style={{ flex: 1, fontSize: 13, color: "#111827" }}
            />
          </View>
        </View>

        {/* Tab-specific content */}
        {activeTab === "restaurants"
          ? <RestaurantContent theme={theme} />
          : <GroceryContent theme={theme} />
        }
      </View>
    </SafeAreaView>
  );
}

// ── Restaurant content ────────────────────────────────────────────────────────

const REST_CATS = [
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍔", label: "Burgers" },
  { emoji: "🍜", label: "Noodles" },
  { emoji: "🌮", label: "Tacos" },
  { emoji: "🥗", label: "Healthy" },
];

const RESTAURANTS = [
  { emoji: "🍔", name: "The Burger Lab",  rating: 4.5, time: "25 min", price: "₹150 for two",  bg: "#E8F5EE" },
  { emoji: "🍕", name: "Pizza Palace",    rating: 4.3, time: "30 min", price: "₹200 for two",  bg: "#FFF0F0" },
  { emoji: "🍜", name: "Wok & Roll",      rating: 4.6, time: "20 min", price: "₹120 for two",  bg: "#FFF8E1" },
  { emoji: "🥗", name: "Green Bowl",      rating: 4.7, time: "15 min", price: "₹180 for two",  bg: "#E8F5EE" },
];

function RestaurantContent({ theme }: { theme: ZeptoTheme }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>

      {/* Delivery banner */}
      <View style={[s.banner, { backgroundColor: theme.primaryLight }]}>
        <Text style={{ fontSize: 22 }}>🚀</Text>
        <View>
          <Text style={{ color: theme.primary, fontWeight: "800", fontSize: 15 }}>
            Delivers in 25 minutes
          </Text>
          <Text style={{ color: theme.accent, fontSize: 12, marginTop: 1 }}>
            Fresh food at your doorstep
          </Text>
        </View>
      </View>

      {/* Category row */}
      <View style={s.sectionHeader}>
        <Text style={[s.sectionTitle, { color: theme.primary }]}>What's on your mind?</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.catRow}
      >
        {REST_CATS.map((cat) => (
          <TouchableOpacity key={cat.label} style={s.catItem} activeOpacity={0.75}>
            <View style={[s.catCircle, { backgroundColor: theme.primaryLight }]}>
              <Text style={{ fontSize: 26 }}>{cat.emoji}</Text>
            </View>
            <Text style={[s.catLabel, { color: theme.primary }]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Restaurant grid */}
      <View style={s.sectionHeader}>
        <Text style={[s.sectionTitle, { color: theme.primary }]}>Top Restaurants</Text>
        <Text style={{ fontSize: 12, color: theme.accent, fontWeight: "600" }}>See all →</Text>
      </View>
      <View style={s.grid}>
        {RESTAURANTS.map((r) => (
          <RestaurantCard key={r.name} restaurant={r} theme={theme} />
        ))}
      </View>
    </ScrollView>
  );
}

function RestaurantCard({
  restaurant,
  theme,
}: {
  restaurant: typeof RESTAURANTS[0];
  theme: ZeptoTheme;
}) {
  return (
    <View style={[s.restCard, { width: CARD_WIDTH }]}>
      {/* Image placeholder */}
      <View style={[s.restImg, { backgroundColor: restaurant.bg }]}>
        <Text style={{ fontSize: 52 }}>{restaurant.emoji}</Text>
        {/* Rating badge */}
        <View style={[s.ratingBadge, { backgroundColor: theme.primary }]}>
          <Text style={{ color: "white", fontSize: 10, fontWeight: "800" }}>
            ⭐ {restaurant.rating}
          </Text>
        </View>
      </View>
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 13, fontWeight: "700", color: "#111827" }} numberOfLines={1}>
          {restaurant.name}
        </Text>
        <View style={s.restMeta}>
          <Text style={{ fontSize: 11, color: "#6B7280" }}>🕐 {restaurant.time}</Text>
          <Text style={{ fontSize: 11, color: "#6B7280" }}>·</Text>
          <Text style={{ fontSize: 11, color: "#6B7280" }}>{restaurant.price}</Text>
        </View>
        <TouchableOpacity
          style={[s.orderBtn, { borderColor: theme.primary }]}
          activeOpacity={0.8}
        >
          <Text style={{ color: theme.primary, fontWeight: "800", fontSize: 12 }}>ORDER</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Grocery content ───────────────────────────────────────────────────────────

const GROCERY_CATS = [
  { emoji: "🥦", label: "Vegetables" },
  { emoji: "🥛", label: "Dairy" },
  { emoji: "🍎", label: "Fruits" },
  { emoji: "🧴", label: "Personal\nCare" },
  { emoji: "🧹", label: "Household" },
];

const GROCERIES = [
  { emoji: "🥛", name: "Fresh Milk 1L",   price: 68,  mrp: 72,  color: "#EEF2FF" },
  { emoji: "🥚", name: "Farm Eggs 12pc",  price: 89,  mrp: 105, color: "#FFF8E1" },
  { emoji: "🍅", name: "Tomatoes 500g",   price: 35,  mrp: 45,  color: "#FFF0F0" },
  { emoji: "🧀", name: "Cheese Slice",    price: 120, mrp: 145, color: "#FFFDE7" },
];

function GroceryContent({ theme }: { theme: ZeptoTheme }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>

      {/* Delivery banner */}
      <View style={[s.banner, { backgroundColor: theme.primaryLight }]}>
        <Text style={{ fontSize: 22 }}>⚡</Text>
        <View>
          <Text style={{ color: theme.primary, fontWeight: "800", fontSize: 15 }}>
            Delivered in 10 minutes
          </Text>
          <Text style={{ color: theme.accent, fontSize: 12, marginTop: 1 }}>
            Essentials at lightning speed
          </Text>
        </View>
      </View>

      {/* Category row */}
      <View style={s.sectionHeader}>
        <Text style={[s.sectionTitle, { color: theme.primary }]}>Shop by Category</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.catRow}
      >
        {GROCERY_CATS.map((cat) => (
          <TouchableOpacity key={cat.label} style={s.catItem} activeOpacity={0.75}>
            <View style={[s.catCircle, { backgroundColor: theme.primaryLight }]}>
              <Text style={{ fontSize: 26 }}>{cat.emoji}</Text>
            </View>
            <Text style={[s.catLabel, { color: theme.primary }]} numberOfLines={2}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Product grid */}
      <View style={s.sectionHeader}>
        <Text style={[s.sectionTitle, { color: theme.primary }]}>Daily Essentials</Text>
        <Text style={{ fontSize: 12, color: theme.accent, fontWeight: "600" }}>See all →</Text>
      </View>
      <View style={s.grid}>
        {GROCERIES.map((item) => (
          <GroceryCard key={item.name} item={item} theme={theme} />
        ))}
      </View>
    </ScrollView>
  );
}

function GroceryCard({
  item,
  theme,
}: {
  item: typeof GROCERIES[0];
  theme: ZeptoTheme;
}) {
  const discount = Math.round(((item.mrp - item.price) / item.mrp) * 100);
  return (
    <View style={[s.grocCard, { width: CARD_WIDTH }]}>
      {/* Image area */}
      <View style={[s.grocImg, { backgroundColor: item.color }]}>
        <Text style={{ fontSize: 52 }}>{item.emoji}</Text>
        <View style={[s.discBadge, { backgroundColor: theme.badgeColor }]}>
          <Text style={{ color: "white", fontSize: 9, fontWeight: "800" }}>{discount}% OFF</Text>
        </View>
      </View>
      {/* Info */}
      <View style={{ padding: 10 }}>
        <Text style={{ fontSize: 12, fontWeight: "600", color: "#374151", marginBottom: 4 }} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: "#111827" }}>₹{item.price}</Text>
          <Text style={{ fontSize: 11, color: "#9CA3AF", textDecorationLine: "line-through" }}>₹{item.mrp}</Text>
        </View>
        <TouchableOpacity
          style={[s.addBtn, { borderColor: theme.primary }]}
          activeOpacity={0.8}
        >
          <Text style={{ color: theme.primary, fontWeight: "800", fontSize: 13 }}>ADD</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Shared styles ─────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  // Header
  deliveryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  walletBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  walletIcon: {
    width: 18,
    height: 18,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Search
  searchRow: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  // Sections
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    margin: 14,
    borderRadius: 14,
    padding: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  // Categories
  catRow: {
    paddingHorizontal: 16,
    gap: 16,
    paddingBottom: 4,
  },
  catItem: {
    alignItems: "center",
    width: 64,
  },
  catCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  catLabel: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 14,
  },

  // Grid
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 12,
    paddingBottom: 32,
  },

  // Restaurant card
  restCard: {
    backgroundColor: "white",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  restImg: {
    height: 130,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  ratingBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  restMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
    marginBottom: 8,
  },
  orderBtn: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: "center",
    backgroundColor: "white",
  },

  // Grocery card
  grocCard: {
    backgroundColor: "white",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  grocImg: {
    height: 130,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  discBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  addBtn: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: "center",
    backgroundColor: "white",
  },
});
