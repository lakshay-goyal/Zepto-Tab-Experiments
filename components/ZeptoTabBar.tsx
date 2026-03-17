import React, { ReactNode } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Dimensions,
} from "react-native";

// ─── Theme system ─────────────────────────────────────────────────────────────

export interface ZeptoTheme {
  primary:          string;
  primaryLight:     string;
  accent:           string;
  tabActiveBg:      string;
  tabActiveText:    string;
  tabInactiveBg:    string;
  tabInactiveText:  string;
  headerBg:         string;
  stripColor:       string;
  badgeColor:       string;
}

export const THEMES: Record<string, ZeptoTheme> = {
  restaurants: {
    primary:         "#1A6B3C",
    primaryLight:    "#E8F5EE",
    accent:          "#25A05B",
    tabActiveBg:     "#1A6B3C",
    tabActiveText:   "#FFFFFF",
    tabInactiveBg:   "#FFFFFF",
    tabInactiveText: "#1A6B3C",
    headerBg:        "#1A6B3C",
    stripColor:      "#1A6B3C",
    badgeColor:      "#25A05B",
  },
  grocery: {
    primary:         "#1A3D8F",
    primaryLight:    "#EEF2FF",
    accent:          "#2E5FD9",
    tabActiveBg:     "#1A3D8F",
    tabActiveText:   "#FFFFFF",
    tabInactiveBg:   "#FFFFFF",
    tabInactiveText: "#1A3D8F",
    headerBg:        "#1A3D8F",
    stripColor:      "#1A3D8F",
    badgeColor:      "#2E5FD9",
  },
};

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ZeptoTab {
  id:    string;
  label: string;
  icon?: ReactNode;
}

export interface ZeptoTabBarProps {
  tabs:          ZeptoTab[];
  activeTab:     string;
  onTabChange:   (id: string) => void;
  theme:         ZeptoTheme;
  containerStyle?: ViewStyle;
}

// ─── Layout constants ─────────────────────────────────────────────────────────

const TAB_WIDTH  = Dimensions.get("window").width * 0.50;
const TAB_HEIGHT = 52;
const TAB_RADIUS = 16;
const STRIP_H    = 8;

// ─── Component ────────────────────────────────────────────────────────────────

export default function ZeptoTabBar({
  tabs,
  activeTab,
  onTabChange,
  theme,
  containerStyle,
}: ZeptoTabBarProps) {
  return (
    <View style={[{ backgroundColor: theme.headerBg }, containerStyle]}>
      {/* Tab row — 2 × 50% fills the full width, no scroll needed */}
      <View style={styles.tabRow}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onTabChange(tab.id)}
              activeOpacity={0.85}
            >
              <TabPill tab={tab} isActive={isActive} theme={theme} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Accent strip — active tab's squared bottom merges into this */}
      <View style={[styles.strip, { backgroundColor: theme.stripColor }]} />
    </View>
  );
}

// ─── Tab Pill ─────────────────────────────────────────────────────────────────

function TabPill({
  tab,
  isActive,
  theme,
}: {
  tab:      ZeptoTab;
  isActive: boolean;
  theme:    ZeptoTheme;
}) {
  const pillStyle = isActive
    ? {
        backgroundColor:         theme.tabActiveBg,
        borderTopLeftRadius:     TAB_RADIUS,
        borderTopRightRadius:    TAB_RADIUS,
        borderBottomLeftRadius:  0,
        borderBottomRightRadius: 0,
        shadowColor:             "#000",
        shadowOpacity:           0.18,
        shadowRadius:            6,
        shadowOffset:            { width: 0, height: 2 },
        elevation:               4,
      }
    : {
        backgroundColor: theme.tabInactiveBg,
        borderRadius:    TAB_RADIUS,
        borderWidth:     1,
        borderColor:     "#E0E0E0",
      };

  return (
    <View style={[styles.pill, pillStyle]}>
      {tab.icon != null && (
        <View style={styles.iconWrap}>{tab.icon}</View>
      )}
      <Text
        style={[
          styles.label,
          { color: isActive ? theme.tabActiveText : theme.tabInactiveText },
          isActive && styles.labelActiveBold,
        ]}
        numberOfLines={1}
      >
        {tab.label}
      </Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  tabRow: {
    flexDirection: "row",
  },

  pill: {
    width:           TAB_WIDTH,
    height:          TAB_HEIGHT,
    alignItems:      "center",
    justifyContent:  "center",
    flexDirection:   "row",
    gap:             6,
  },

  label: {
    fontSize:      15,
    fontWeight:    "600",
    letterSpacing: -0.2,
  },
  labelActiveBold: {
    fontWeight: "800",
  },

  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
  },

  strip: {
    height: STRIP_H,
  },
});
