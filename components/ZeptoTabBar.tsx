import React, { ReactNode } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from "react-native";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ZeptoTab {
  id: string;
  label: string;
  sublabel?: string;     // e.g. "OFF ZONE" stacked below "50%"
  icon?: ReactNode;      // optional node rendered above/beside label
  brandColor?: string;   // text color when inactive
}

export interface ZeptoTabBarProps {
  tabs: ZeptoTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  containerStyle?: ViewStyle;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ACTIVE_BG = "#3D1F8F";       // deep indigo — active tab + strip
const STRIP_HEIGHT = 7;            // purple bar below the entire tab row
const TAB_RADIUS = 16;             // pill border-radius for each tab

// ─── Component ────────────────────────────────────────────────────────────────

export default function ZeptoTabBar({
  tabs,
  activeTab,
  onTabChange,
  containerStyle,
}: ZeptoTabBarProps) {
  return (
    <View style={[styles.wrapper, containerStyle]}>
      {/* Scrollable tab row — sits above the purple strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        // Clip so active tab's squared bottom merges flush with the strip
        style={styles.scrollView}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onTabChange(tab.id)}
              activeOpacity={0.8}
              // Raise active tab above the strip (z-index layering)
              style={[styles.touchable, isActive && styles.touchableActive]}
            >
              <TabPill tab={tab} isActive={isActive} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Purple accent strip — flush below the tab row */}
      <View style={styles.strip} />
    </View>
  );
}

// ─── Tab Pill ─────────────────────────────────────────────────────────────────

function TabPill({ tab, isActive }: { tab: ZeptoTab; isActive: boolean }) {
  const brandColor = tab.brandColor ?? "#1F2937";

  return (
    <View
      style={[
        styles.pill,
        isActive ? styles.pillActive : styles.pillInactive,
      ]}
    >
      {/* Optional icon row */}
      {tab.icon != null && (
        <View style={styles.iconWrap}>{tab.icon}</View>
      )}

      {/* Label */}
      <Text
        style={[
          styles.label,
          isActive ? styles.labelActive : { color: brandColor },
          // "50%" style: larger weight for single-char percentage labels
          tab.sublabel ? styles.labelLarge : null,
        ]}
        numberOfLines={1}
      >
        {tab.label}
      </Text>

      {/* Optional stacked sublabel (e.g. "OFF ZONE") */}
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
  // Outer wrapper — no background so it inherits the dark header behind it
  wrapper: {
    // overflow visible so active tab can extend z above strip without clip
    overflow: "visible",
  },

  scrollView: {
    // Don't clip — active tab's elevated zIndex needs to render above the strip
    overflow: "visible",
  },

  scrollContent: {
    paddingHorizontal: 12,
    gap: 8,
    // No bottom padding — strip sits flush right below
    paddingBottom: 0,
    // Align items to bottom so active (slightly taller) tab anchors at baseline
    alignItems: "flex-end",
  },

  // TouchableOpacity wrapper
  touchable: {
    zIndex: 1,
  },
  touchableActive: {
    // Active tab layers above the purple strip so squared bottom merges into it
    zIndex: 3,
  },

  // ── Pill shared ──────────────────────────────────────────────────────────
  pill: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    // Default fully-rounded pill
    borderRadius: TAB_RADIUS,
  },

  // Inactive: white card with subtle border
  pillInactive: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E2E2",
    // Slightly shorter than active — reinforces hierarchy
    marginBottom: 2,
  },

  // Active: deep indigo, squared-off bottom so it bleeds into the strip
  pillActive: {
    backgroundColor: ACTIVE_BG,
    borderWidth: 0,
    borderTopLeftRadius: TAB_RADIUS,
    borderTopRightRadius: TAB_RADIUS,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    // Slight drop shadow so it pops above the strip
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
    // A touch taller to signal selection
    paddingBottom: 14,
  },

  // ── Label ────────────────────────────────────────────────────────────────
  label: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  labelLarge: {
    // Used for the "50%" part — make it pop
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 20,
  },
  labelActive: {
    color: "#FFFFFF",
  },

  // ── Sublabel ("OFF ZONE") ────────────────────────────────────────────────
  sublabel: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginTop: -1,
  },
  sublabelActive: {
    color: "#FFFFFF",
  },

  // ── Icon wrapper ─────────────────────────────────────────────────────────
  iconWrap: {
    marginBottom: 2,
    alignItems: "center",
  },

  // ── Purple accent strip ───────────────────────────────────────────────────
  strip: {
    height: STRIP_HEIGHT,
    backgroundColor: ACTIVE_BG,
    // Extend full width including scroll padding
    marginHorizontal: 0,
    // zIndex below active tab (2) so active pill visually merges into it
    zIndex: 2,
  },
});
