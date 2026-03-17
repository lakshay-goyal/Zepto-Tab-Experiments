import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ZeptoTabBar, { ZeptoTab } from "../components/ZeptoTabBar";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

// ── Data ─────────────────────────────────────────────────────────────────────

const MAIN_TABS: ZeptoTab[] = [
  {
    id: "zepto",
    label: "zepto",
    brandColor: "#7C3AED",
  },
  {
    id: "offzone",
    label: "50%",
    sublabel: "OFF ZONE",
    brandColor: "#15803D",
  },
  {
    id: "supermall",
    label: "Super Mall.",
    brandColor: "#1F2937",
  },
  {
    id: "fresh",
    label: "Fresh",
    icon: <Text style={{ fontSize: 13, lineHeight: 16 }}>🌿</Text>,
    brandColor: "#15803D",
  },
];

const SUB_TABS = [
  { id: "mall", label: "Mall", icon: "🛍️", color: "#F3F0FF" },
  { id: "beauty", label: "Beauty", icon: "💄", color: "#FFF0F3" },
  { id: "dealstore", label: "Deal Store", icon: "🏷️", color: "#FFFBE0" },
  { id: "electronics", label: "Electronics", icon: "🎧", color: "#EFF6FF" },
  { id: "fashion", label: "Fashion", icon: "👕", color: "#F0FDF4" },
];

const DEMO_DATA: Record<
  string,
  {
    heading: string;
    subheading: string;
    categories: string[];
    products: {
      name: string;
      price: number;
      mrp: number;
      options: number;
      color: string;
      emoji: string;
    }[];
  }
> = {
  mall: {
    heading: "Blockbuster Deals",
    subheading: "for you",
    categories: [
      "Men's Topwear",
      "Earphones",
      "Women's Topwear",
      "Home",
      "Mobiles",
    ],
    products: [
      { name: "Men's Oversized Tee", price: 240, mrp: 999, options: 4, color: "#E8F5E9", emoji: "👕" },
      { name: "French Terry Joggers", price: 290, mrp: 999, options: 5, color: "#FFF3E0", emoji: "👖" },
      { name: "Casual Sneakers", price: 499, mrp: 1499, options: 3, color: "#F3E5F5", emoji: "👟" },
      { name: "Sling Bag", price: 349, mrp: 899, options: 2, color: "#E3F2FD", emoji: "👜" },
      { name: "Sunglasses", price: 199, mrp: 799, options: 6, color: "#FCE4EC", emoji: "🕶️" },
      { name: "Cap - Pack of 1", price: 149, mrp: 499, options: 3, color: "#E0F2F1", emoji: "🧢" },
    ],
  },
  beauty: {
    heading: "Beauty Picks",
    subheading: "trending now",
    categories: ["Skincare", "Haircare", "Makeup", "Fragrance", "Combos"],
    products: [
      { name: "Vitamin C Serum", price: 349, mrp: 699, options: 2, color: "#FFF9C4", emoji: "🧴" },
      { name: "Hydrating Face Wash", price: 199, mrp: 399, options: 3, color: "#FCE4EC", emoji: "🫧" },
      { name: "SPF 50 Sunscreen", price: 299, mrp: 599, options: 2, color: "#FFF3E0", emoji: "☀️" },
      { name: "Lip Gloss Set", price: 249, mrp: 599, options: 5, color: "#F8BBD9", emoji: "💋" },
      { name: "Hair Oil - 200ml", price: 179, mrp: 350, options: 1, color: "#DCEDC8", emoji: "💆" },
      { name: "Sheet Mask Pack", price: 399, mrp: 799, options: 4, color: "#B3E5FC", emoji: "🧖" },
    ],
  },
  dealstore: {
    heading: "🔥 Hot Deals",
    subheading: "up to 80% off",
    categories: ["Under ₹99", "Under ₹199", "Combos", "Flash Sale", "Clearance"],
    products: [
      { name: "Wireless Earbuds", price: 499, mrp: 2499, options: 2, color: "#EDE7F6", emoji: "🎧" },
      { name: "Stainless Steel Bottle", price: 99, mrp: 499, options: 3, color: "#E0F7FA", emoji: "🍶" },
      { name: "Yoga Mat", price: 299, mrp: 999, options: 2, color: "#F1F8E9", emoji: "🧘" },
      { name: "Power Bank 10000mAh", price: 699, mrp: 1999, options: 1, color: "#FFF8E1", emoji: "🔋" },
      { name: "Phone Case Bundle", price: 149, mrp: 599, options: 6, color: "#FCE4EC", emoji: "📱" },
      { name: "Smart Watch Strap", price: 199, mrp: 799, options: 5, color: "#E8EAF6", emoji: "⌚" },
    ],
  },
  electronics: {
    heading: "Top Electronics",
    subheading: "best sellers",
    categories: ["Mobiles", "Laptops", "Audio", "Accessories", "Smart Home"],
    products: [
      { name: "Noise Cancelling Buds", price: 1299, mrp: 3499, options: 3, color: "#E8EAF6", emoji: "🎧" },
      { name: "USB-C Hub 7-in-1", price: 799, mrp: 1999, options: 2, color: "#E0F2F1", emoji: "🔌" },
      { name: "Mechanical Keyboard", price: 1499, mrp: 3999, options: 4, color: "#FFF3E0", emoji: "⌨️" },
      { name: "LED Desk Lamp", price: 449, mrp: 1199, options: 3, color: "#FFFDE7", emoji: "💡" },
      { name: "Bluetooth Speaker", price: 899, mrp: 2499, options: 2, color: "#F3E5F5", emoji: "🔊" },
      { name: "Webcam 1080p", price: 1099, mrp: 2799, options: 1, color: "#E3F2FD", emoji: "📷" },
    ],
  },
  fashion: {
    heading: "Fashion Finds",
    subheading: "new arrivals",
    categories: ["Men", "Women", "Kids", "Footwear", "Accessories"],
    products: [
      { name: "Linen Kurta", price: 499, mrp: 1299, options: 5, color: "#FBE9E7", emoji: "👘" },
      { name: "Slim Fit Jeans", price: 699, mrp: 1999, options: 6, color: "#E3F2FD", emoji: "👖" },
      { name: "Floral Dress", price: 599, mrp: 1499, options: 4, color: "#FCE4EC", emoji: "👗" },
      { name: "Sports Shorts", price: 299, mrp: 799, options: 3, color: "#E8F5E9", emoji: "🩳" },
      { name: "Formal Shirt", price: 449, mrp: 1199, options: 5, color: "#E8EAF6", emoji: "👔" },
      { name: "Puffer Jacket", price: 999, mrp: 2999, options: 3, color: "#FFF3E0", emoji: "🧥" },
    ],
  },
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function Index() {
  const [activeMain, setActiveMain] = useState("supermall");
  const [activeSub, setActiveSub] = useState("mall");

  const content = DEMO_DATA[activeSub];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1A0E5E" }} edges={["top"]}>
      {/* ── Purple Header ── */}
      <View style={{ backgroundColor: "#1A0E5E", paddingHorizontal: 0, paddingTop: 8, paddingBottom: 0 }}>

        {/* Delivery row */}
        <View className="flex-row items-center justify-between mb-3" style={{ paddingHorizontal: 16 }}>
          <View className="flex-1 mr-3">
            <View className="flex-row items-center" style={{ gap: 4 }}>
              <Text style={{ fontSize: 18 }}>⚡</Text>
              <Text className="text-white font-black" style={{ fontSize: 20 }}>
                10 minutes
              </Text>
            </View>
            <View className="flex-row items-center mt-0.5" style={{ gap: 4 }}>
              <Text
                className="text-white/60 text-xs"
                numberOfLines={1}
                style={{ flex: 1 }}
              >
                Ejipura - 7th Cross Road, Ejipura, Bangalore, ...
              </Text>
              <Text className="text-white/60 text-xs">▾</Text>
            </View>
          </View>

          <View className="flex-row items-center" style={{ gap: 8 }}>
            {/* Wallet */}
            <View
              className="flex-row items-center rounded-full"
              style={{
                borderWidth: 1.5,
                borderColor: "#8B5CF6",
                paddingHorizontal: 10,
                paddingVertical: 5,
                gap: 5,
              }}
            >
              <View
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  backgroundColor: "#7C3AED",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ color: "white", fontSize: 9, fontWeight: "900" }}>Z</Text>
              </View>
              <Text className="text-white font-bold text-xs">₹0</Text>
            </View>
            {/* Avatar */}
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 17,
                backgroundColor: "#4B5563",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 16 }}>👤</Text>
            </View>
          </View>
        </View>

        {/* ── Main tabs ── */}
        <ZeptoTabBar
          tabs={MAIN_TABS}
          activeTab={activeMain}
          onTabChange={setActiveMain}
        />
      </View>

      {/* White content area below */}
      <View style={{ flex: 1, backgroundColor: "white", overflow: "hidden" }}>
        {/* Search + banner row */}
        <View
          className="flex-row items-center bg-white"
          style={{ paddingHorizontal: 12, paddingVertical: 10, gap: 8 }}
        >
          <View
            className="flex-1 flex-row items-center bg-gray-100 rounded-xl"
            style={{ paddingHorizontal: 12, paddingVertical: 10, gap: 8 }}
          >
            <Text style={{ fontSize: 15 }}>🔍</Text>
            <TextInput
              placeholder='Search "milk, bread, eggs..."'
              placeholderTextColor="#9CA3AF"
              style={{ flex: 1, fontSize: 13, color: "#111827" }}
            />
          </View>
          <View
            style={{
              backgroundColor: "#FFF7ED",
              borderWidth: 1,
              borderColor: "#FED7AA",
              borderRadius: 12,
              paddingHorizontal: 10,
              paddingVertical: 8,
            }}
          >
            <Text style={{ color: "#EA580C", fontSize: 10, fontWeight: "700", lineHeight: 14 }}>
              Celebrate{"\n"}Every Festival 🌸
            </Text>
          </View>
        </View>

        {/* ── Sub-navigation tabs ── */}
        <View
          style={{
            backgroundColor: "white",
            borderBottomWidth: 1,
            borderBottomColor: "#F3F4F6",
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 8 }}
          >
            {SUB_TABS.map((tab) => {
              const isActive = activeSub === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setActiveSub(tab.id)}
                  activeOpacity={0.75}
                  style={{ alignItems: "center", paddingHorizontal: 14, paddingTop: 10, paddingBottom: 0 }}
                >
                  {/* Icon circle */}
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: tab.color,
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 5,
                    }}
                  >
                    <Text style={{ fontSize: 22 }}>{tab.icon}</Text>
                  </View>
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: isActive ? "700" : "500",
                      color: isActive ? "#111827" : "#6B7280",
                      marginBottom: 6,
                    }}
                  >
                    {tab.label}
                  </Text>
                  {/* Active indicator */}
                  <View
                    style={{
                      height: 2.5,
                      width: "100%",
                      borderRadius: 2,
                      backgroundColor: isActive ? "#111827" : "transparent",
                    }}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* ── Content ── */}
        <ScrollView
          style={{ flex: 1, backgroundColor: "#F9FAFB" }}
          showsVerticalScrollIndicator={false}
        >
          {/* Section heading */}
          <View style={{ paddingTop: 20, paddingBottom: 10, alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "800", color: "#111827" }}>
              {content.heading}
            </Text>
            <Text style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
              {content.subheading}
            </Text>
            {/* Divider lines */}
            <View className="flex-row items-center mt-2" style={{ gap: 8, width: "60%" }}>
              <View style={{ flex: 1, height: 1, backgroundColor: "#E5E7EB" }} />
              <View style={{ flex: 1, height: 1, backgroundColor: "#E5E7EB" }} />
            </View>
          </View>

          {/* Category pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingBottom: 14 }}
          >
            {content.categories.map((cat, i) => (
              <TouchableOpacity
                key={i}
                style={{
                  alignItems: "center",
                  width: 80,
                }}
              >
                <View
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 12,
                    backgroundColor: "#EDE9FE",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 6,
                  }}
                >
                  <Text style={{ fontSize: 28 }}>
                    {["👕", "🎧", "👗", "🏠", "📱", "💄", "⚽"][i % 7]}
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: 11,
                    color: "#374151",
                    fontWeight: "600",
                    textAlign: "center",
                    lineHeight: 14,
                  }}
                  numberOfLines={2}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Product grid */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              paddingHorizontal: 12,
              gap: 12,
              paddingBottom: 32,
            }}
          >
            {content.products.map((item, i) => (
              <ProductCard key={i} item={item} width={CARD_WIDTH} />
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// ── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({
  item,
  width,
}: {
  item: {
    name: string;
    price: number;
    mrp: number;
    options: number;
    color: string;
    emoji: string;
  };
  width: number;
}) {
  const discount = Math.round(((item.mrp - item.price) / item.mrp) * 100);
  return (
    <View
      style={{
        width,
        backgroundColor: "white",
        borderRadius: 16,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      }}
    >
      {/* Image area */}
      <View
        style={{
          backgroundColor: item.color,
          height: 160,
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <Text style={{ fontSize: 64 }}>{item.emoji}</Text>

        {/* Discount badge */}
        <View
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            backgroundColor: "#FEF3C7",
            borderRadius: 6,
            paddingHorizontal: 6,
            paddingVertical: 2,
          }}
        >
          <Text style={{ fontSize: 10, fontWeight: "700", color: "#D97706" }}>
            {discount}% OFF
          </Text>
        </View>

        {/* Heart */}
        <TouchableOpacity
          style={{ position: "absolute", top: 8, right: 8 }}
          activeOpacity={0.7}
        >
          <View
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: "white",
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 1,
            }}
          >
            <Text style={{ fontSize: 13 }}>🤍</Text>
          </View>
        </TouchableOpacity>

        {/* ADD button */}
        <View style={{ position: "absolute", bottom: 8, right: 8, alignItems: "center" }}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              borderWidth: 1.5,
              borderColor: "#F43F5E",
              borderRadius: 8,
              paddingHorizontal: 18,
              paddingVertical: 6,
              backgroundColor: "white",
            }}
          >
            <Text style={{ color: "#F43F5E", fontWeight: "800", fontSize: 13 }}>ADD</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 9, color: "#6B7280", marginTop: 2 }}>
            {item.options} options
          </Text>
        </View>
      </View>

      {/* Info */}
      <View style={{ padding: 10 }}>
        <View className="flex-row items-center" style={{ gap: 6 }}>
          <Text style={{ fontSize: 16, fontWeight: "800", color: "#111827" }}>
            ₹{item.price}
          </Text>
          <Text style={{ fontSize: 12, color: "#9CA3AF", textDecorationLine: "line-through" }}>
            ₹{item.mrp}
          </Text>
        </View>
        <Text
          style={{ fontSize: 12, color: "#374151", marginTop: 2, fontWeight: "500" }}
          numberOfLines={2}
        >
          {item.name}
        </Text>
      </View>
    </View>
  );
}

