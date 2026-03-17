import React, { ReactNode } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Dimensions,
} from "react-native";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ZeptoTab {
  id: string;
  label: string;
  sublabel?: string;   // stacked below label, e.g. "OFF ZONE" under "50%"
  icon?: ReactNode;    // rendered above the label
  brandColor?: string; // inactive text color
}

export interface ZeptoTabBarProps {
  tabs: ZeptoTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  containerStyle?: ViewStyle;
}

// ─── Design tokens ────────────────────────────────────────────────────────────

const HEADER_BG  = "#2D1B8E";
const ACTIVE_BG  = "#4A2CA0";
const TAB_HEIGHT = 52;
const TAB_RADIUS = 16;
const STRIP_H    = 8;
const TAB_WIDTH  = Dimensions.get("window").width * 0.23;

// ─── Component ────────────────────────────────────────────────────────────────

export default function ZeptoTabBar({
  tabs,
  activeTab,
  onTabChange,
  containerStyle,
}: ZeptoTabBarProps) {
  return (
    <View style={[styles.wrapper, containerStyle]}>
      <View style={styles.tabRow}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onTabChange(tab.id)}
              activeOpacity={0.8}
            >
              <TabPill tab={tab} isActive={isActive} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Purple strip — active tab merges into this via squared bottom corners */}
      <View style={styles.strip} />
    </View>
  );
}

// ─── Tab Pill ─────────────────────────────────────────────────────────────────

function TabPill({ tab, isActive }: { tab: ZeptoTab; isActive: boolean }) {
  const brandColor = tab.brandColor ?? "#1F2937";

  return (
    <View style={[styles.pill, isActive ? styles.pillActive : styles.pillInactive]}>
      {/* Optional icon above label */}
      {tab.icon != null && (
        <View style={styles.iconWrap}>{tab.icon}</View>
      )}

      {/* Primary label */}
      <Text
        style={[
          styles.label,
          isActive ? styles.labelActive : { color: brandColor },
          tab.sublabel != null && styles.labelWithSub,
        ]}
        numberOfLines={1}
      >
        {tab.label}
      </Text>

      {/* Stacked sublabel, e.g. "OFF ZONE" */}
      {tab.sublabel != null && (
        <Text
          style={[
            styles.sublabel,
            isActive ? styles.sublabelActive : { color: brandColor },
          ]}
          numberOfLines={1}
        >
          {tab.sublabel}
        </Text>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: HEADER_BG,
  },

  tabRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  // ── Pill base — shared by both states ─────────────────────────────────────
  pill: {
    width: TAB_WIDTH,
    height: TAB_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },

  // Inactive: white card, uniform border-radius on all 4 corners
  pillInactive: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: TAB_RADIUS,
  },

  // Active: indigo fill, top corners rounded, BOTTOM corners squared
  // so the pill bleeds seamlessly into the strip below
  pillActive: {
    backgroundColor: ACTIVE_BG,
    borderTopLeftRadius: TAB_RADIUS,
    borderTopRightRadius: TAB_RADIUS,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    // Subtle elevation so it reads "selected"
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },

  // ── Labels ────────────────────────────────────────────────────────────────
  label: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: -0.1,
  },
  // When a sublabel exists, bump the main label size for hierarchy
  labelWithSub: {
    fontSize: 17,
    fontWeight: "900",
    lineHeight: 19,
  },
  labelActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  sublabel: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    marginTop: 1,
  },
  sublabelActive: {
    color: "#FFFFFF",
  },

  iconWrap: {
    marginBottom: 3,
    alignItems: "center",
  },

  // ── Strip ─────────────────────────────────────────────────────────────────
  // Full-width bar, same color as active tab → zero-gap visual merge
  strip: {
    height: STRIP_H,
    backgroundColor: ACTIVE_BG,
  },
});
