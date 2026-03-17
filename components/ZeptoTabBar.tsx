import React, { ReactNode } from "react";
import { Text, TouchableOpacity, View, ViewStyle } from "react-native";

// ─── Theme system ─────────────────────────────────────────────────────────────

export interface ZeptoTheme {
  primary: string;
  primaryLight: string;
  accent: string;
  tabActiveBg: string;
  tabActiveText: string;
  tabInactiveBg: string;
  tabInactiveText: string;
  headerBg: string;
  stripColor: string;
  badgeColor: string;
}

export const THEMES: Record<string, ZeptoTheme> = {
  restaurants: {
    primary: "#1A6B3C",
    primaryLight: "#E8F5EE",
    accent: "#25A05B",
    tabActiveBg: "#FFFFFF",
    tabActiveText: "#1A6B3C",
    tabInactiveBg: "transparent",
    tabInactiveText: "rgba(255,255,255,0.75)",
    headerBg: "#1A6B3C",
    stripColor: "#1A6B3C",
    badgeColor: "#25A05B",
  },
  grocery: {
    primary: "#1A3D8F",
    primaryLight: "#EEF2FF",
    accent: "#2E5FD9",
    tabActiveBg: "#FFFFFF",
    tabActiveText: "#1A3D8F",
    tabInactiveBg: "transparent",
    tabInactiveText: "rgba(255,255,255,0.75)",
    headerBg: "#1A3D8F",
    stripColor: "#1A3D8F",
    badgeColor: "#2E5FD9",
  },
};

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ZeptoTab {
  id: string;
  label: string;
  icon?: ReactNode;
}

export interface ZeptoTabBarProps {
  tabs: ZeptoTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  theme: ZeptoTheme;
  containerStyle?: ViewStyle;
}

// ─── Component ────────────────────────────────────────────────────────────────

const TAB_RADIUS = 16;

export default function ZeptoTabBar({
  tabs,
  activeTab,
  onTabChange,
  theme,
  containerStyle,
}: ZeptoTabBarProps) {
  return (
    <View style={[{ backgroundColor: theme.headerBg }, containerStyle]}>
      <View className="flex-row">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onTabChange(tab.id)}
              activeOpacity={0.85}
              className="flex-1"
            >
              <TabPill tab={tab} isActive={isActive} theme={theme} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ─── Tab Pill ─────────────────────────────────────────────────────────────────

function TabPill({
  tab,
  isActive,
  theme,
}: {
  tab: ZeptoTab;
  isActive: boolean;
  theme: ZeptoTheme;
}) {
  const pillStyle = isActive
    ? {
        backgroundColor: theme.tabActiveBg,
        borderTopLeftRadius: TAB_RADIUS,
        borderTopRightRadius: TAB_RADIUS,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
      }
    : {
        backgroundColor: theme.tabInactiveBg,
        borderRadius: TAB_RADIUS,
      };

  return (
    <View
      className="w-full h-[52px] items-center justify-center flex-row gap-1.5"
      style={pillStyle}
    >
      {tab.icon != null && (
        <View className="items-center justify-center">{tab.icon}</View>
      )}
      <Text
        className={`text-[15px] tracking-tight ${isActive ? "font-extrabold" : "font-semibold"}`}
        style={{
          color: isActive ? theme.tabActiveText : theme.tabInactiveText,
          letterSpacing: -0.2,
        }}
        numberOfLines={1}
      >
        {tab.label}
      </Text>
    </View>
  );
}
