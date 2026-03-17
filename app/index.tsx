import { useState } from "react";
import {
  Dimensions,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ZeptoTabBar, { THEMES, ZeptoTab, ZeptoTheme } from "../components/ZeptoTabBar";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

// ── Tab definitions ───────────────────────────────────────────────────────────

const TABS: ZeptoTab[] = [
  {
    id: "restaurants",
    label: "Restaurants",
    icon: <Text className="text-base">🍽️</Text>,
  },
  {
    id: "grocery",
    label: "Grocery",
    icon: <Text className="text-base">🛒</Text>,
  },
];

// ── Root ─────────────────────────────────────────────────────────────────────

export default function Index() {
  const [activeTab, setActiveTab] = useState<"restaurants" | "grocery">("restaurants");

  const theme: ZeptoTheme = THEMES[activeTab];

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: theme.headerBg }} edges={["top"]}>

      {/* ── Themed header ── */}
      <View className="pt-2" style={{ backgroundColor: theme.headerBg }}>

        {/* Delivery row */}
        <View className="flex-row items-center justify-between px-4 mb-6">
          <View className="flex-1 mr-3">
            <View className="flex-row items-center gap-1">
              <Text className="text-[18px]">
                {activeTab === "restaurants" ? "🍽️" : "⚡"}
              </Text>
              <Text className="text-white text-[19px] font-black">
                {activeTab === "restaurants" ? "25 minutes" : "10 minutes"}
              </Text>
            </View>
            <View className="flex-row items-center gap-1 mt-0.5">
              <Text className="text-white/70 text-xs flex-1" numberOfLines={1}>
                Ejipura - 7th Cross Road, Ejipura, Bangalore, ...
              </Text>
              <Text className="text-white/70 text-xs">▾</Text>
            </View>
          </View>

          <View className="flex-row items-center gap-2">
            {/* Wallet */}
            <View
              className="flex-row items-center border-[1.5px] rounded-full px-2.5 py-[5px] gap-[5px]"
              style={{ borderColor: "rgba(255,255,255,0.4)" }}
            >
              <View
                className="w-[18px] h-[18px] rounded items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.25)" }}
              >
                <Text className="text-white text-[9px] font-black">
                  {activeTab === "restaurants" ? "R" : "G"}
                </Text>
              </View>
              <Text className="text-white font-bold text-xs">₹0</Text>
            </View>
            {/* Avatar */}
            <View className="w-[34px] h-[34px] rounded-full bg-white/20 items-center justify-center">
              <Text className="text-base">👤</Text>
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
      <View className="flex-1 bg-[#F8F9FA]">

        {/* Search bar */}
        <View className="px-3.5 py-2.5" style={{ backgroundColor: "white" }}>
          <View
            className="flex-row items-center bg-white rounded-xl px-3 py-2.5 gap-2"
            style={{
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: 2 },
              elevation: 2,
            }}
          >
            <Text className="text-[15px]">🔍</Text>
            <TextInput
              placeholder={
                activeTab === "restaurants"
                  ? 'Search restaurants, cuisines…'
                  : 'Search "milk, bread, eggs…"'
              }
              placeholderTextColor="#9CA3AF"
              className="flex-1 text-[13px] text-[#111827]"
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
  { emoji: "🍔", name: "The Burger Lab", rating: 4.5, time: "25 min", price: "₹150 for two", bg: "#E8F5EE" },
  { emoji: "🍕", name: "Pizza Palace", rating: 4.3, time: "30 min", price: "₹200 for two", bg: "#FFF0F0" },
  { emoji: "🍜", name: "Wok & Roll", rating: 4.6, time: "20 min", price: "₹120 for two", bg: "#FFF8E1" },
  { emoji: "🥗", name: "Green Bowl", rating: 4.7, time: "15 min", price: "₹180 for two", bg: "#E8F5EE" },
];

function RestaurantContent({ theme }: { theme: ZeptoTheme }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-white">

      {/* Delivery banner */}
      <View className="flex-row items-center gap-3 m-3.5 rounded-2xl p-3.5" style={{ backgroundColor: theme.primaryLight }}>
        <Text className="text-[22px]">🚀</Text>
        <View>
          <Text className="font-extrabold text-[15px]" style={{ color: theme.primary }}>
            Delivers in 25 minutes
          </Text>
          <Text className="text-xs mt-[1px]" style={{ color: theme.accent }}>
            Fresh food at your doorstep
          </Text>
        </View>
      </View>

      {/* Category row */}
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2.5">
        <Text className="text-base font-bold" style={{ color: theme.primary }}>What's on your mind?</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="px-4 gap-4 pb-1"
      >
        {REST_CATS.map((cat) => (
          <TouchableOpacity key={cat.label} className="items-center w-16" activeOpacity={0.75}>
            <View className="w-14 h-14 rounded-full items-center justify-center mb-1.5" style={{ backgroundColor: theme.primaryLight }}>
              <Text className="text-[26px]">{cat.emoji}</Text>
            </View>
            <Text className="text-[11px] font-semibold text-center leading-[14px]" style={{ color: theme.primary }}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Restaurant grid */}
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2.5">
        <Text className="text-base font-bold" style={{ color: theme.primary }}>Top Restaurants</Text>
        <Text className="text-xs font-semibold" style={{ color: theme.accent }}>See all →</Text>
      </View>
      <View className="flex-row flex-wrap px-3 gap-3 pb-8">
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
    <View
      className="bg-white rounded-2xl overflow-hidden"
      style={{
        width: CARD_WIDTH,
        shadowColor: "#000",
        shadowOpacity: 0.07,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      }}
    >
      {/* Image placeholder */}
      <View className="h-[130px] items-center justify-center relative" style={{ backgroundColor: restaurant.bg }}>
        <Text className="text-[52px]">{restaurant.emoji}</Text>
        {/* Rating badge */}
        <View className="absolute top-2 left-2 rounded-lg px-1.5 py-[3px]" style={{ backgroundColor: theme.primary }}>
          <Text className="text-white text-[10px] font-extrabold">
            ⭐ {restaurant.rating}
          </Text>
        </View>
      </View>
      <View className="p-2.5">
        <Text className="text-[13px] font-bold text-[#111827]" numberOfLines={1}>
          {restaurant.name}
        </Text>
        <View className="flex-row items-center gap-1 mt-1 mb-2">
          <Text className="text-[11px] text-[#6B7280]">🕐 {restaurant.time}</Text>
          <Text className="text-[11px] text-[#6B7280]">·</Text>
          <Text className="text-[11px] text-[#6B7280]">{restaurant.price}</Text>
        </View>
        <TouchableOpacity
          className="border-[1.5px] rounded-lg py-1.5 items-center bg-white"
          style={{ borderColor: theme.primary }}
          activeOpacity={0.8}
        >
          <Text className="font-extrabold text-xs" style={{ color: theme.primary }}>ORDER</Text>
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
  { emoji: "🥛", name: "Fresh Milk 1L", price: 68, mrp: 72, color: "#EEF2FF" },
  { emoji: "🥚", name: "Farm Eggs 12pc", price: 89, mrp: 105, color: "#FFF8E1" },
  { emoji: "🍅", name: "Tomatoes 500g", price: 35, mrp: 45, color: "#FFF0F0" },
  { emoji: "🧀", name: "Cheese Slice", price: 120, mrp: 145, color: "#FFFDE7" },
];

function GroceryContent({ theme }: { theme: ZeptoTheme }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-white">

      {/* Delivery banner */}
      <View className="flex-row items-center gap-3 m-3.5 rounded-2xl p-3.5" style={{ backgroundColor: theme.primaryLight }}>
        <Text className="text-[22px]">⚡</Text>
        <View>
          <Text className="font-extrabold text-[15px]" style={{ color: theme.primary }}>
            Delivered in 10 minutes
          </Text>
          <Text className="text-xs mt-[1px]" style={{ color: theme.accent }}>
            Essentials at lightning speed
          </Text>
        </View>
      </View>

      {/* Category row */}
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2.5">
        <Text className="text-base font-bold" style={{ color: theme.primary }}>Shop by Category</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="px-4 gap-4 pb-1"
      >
        {GROCERY_CATS.map((cat) => (
          <TouchableOpacity key={cat.label} className="items-center w-16" activeOpacity={0.75}>
            <View className="w-14 h-14 rounded-full items-center justify-center mb-1.5" style={{ backgroundColor: theme.primaryLight }}>
              <Text className="text-[26px]">{cat.emoji}</Text>
            </View>
            <Text className="text-[11px] font-semibold text-center leading-[14px]" style={{ color: theme.primary }} numberOfLines={2}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Product grid */}
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2.5">
        <Text className="text-base font-bold" style={{ color: theme.primary }}>Daily Essentials</Text>
        <Text className="text-xs font-semibold" style={{ color: theme.accent }}>See all →</Text>
      </View>
      <View className="flex-row flex-wrap px-3 gap-3 pb-8">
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
    <View
      className="bg-white rounded-2xl overflow-hidden"
      style={{
        width: CARD_WIDTH,
        shadowColor: "#000",
        shadowOpacity: 0.07,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      }}
    >
      {/* Image area */}
      <View className="h-[130px] items-center justify-center relative" style={{ backgroundColor: item.color }}>
        <Text className="text-[52px]">{item.emoji}</Text>
        <View className="absolute top-2 left-2 rounded-md px-1.5 py-[3px]" style={{ backgroundColor: theme.badgeColor }}>
          <Text className="text-white text-[9px] font-extrabold">{discount}% OFF</Text>
        </View>
      </View>
      {/* Info */}
      <View className="p-2.5">
        <Text className="text-xs font-semibold text-[#374151] mb-1" numberOfLines={2}>
          {item.name}
        </Text>
        <View className="flex-row items-center gap-1.5 mb-2">
          <Text className="text-[15px] font-extrabold text-[#111827]">₹{item.price}</Text>
          <Text className="text-[11px] text-[#9CA3AF] line-through">₹{item.mrp}</Text>
        </View>
        <TouchableOpacity
          className="border-[1.5px] rounded-lg py-1.5 items-center bg-white"
          style={{ borderColor: theme.primary }}
          activeOpacity={0.8}
        >
          <Text className="font-extrabold text-[13px]" style={{ color: theme.primary }}>ADD</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
