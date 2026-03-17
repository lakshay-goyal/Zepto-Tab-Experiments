import React, { ReactNode } from "react";
import { Text, TouchableOpacity, View, ViewStyle } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";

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

// ─── Constants ────────────────────────────────────────────────────────────────

const TAB_RADIUS = 16;
const CORNER_SIZE = 20;
const PILL_MARGIN = 0;

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ZeptoTabBar({
  tabs,
  activeTab,
  onTabChange,
  theme,
  containerStyle,
}: ZeptoTabBarProps) {
  return (
    <View
      style={[
        {
          backgroundColor: theme.headerBg,
          flexDirection: "row",
          overflow: "visible",
          paddingHorizontal: 12,
        },
        containerStyle,
      ]}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            activeOpacity={0.85}
            style={{ flex: 1, overflow: "visible" }}
          >
            <TabPill tab={tab} isActive={isActive} theme={theme} />
          </TouchableOpacity>
        );
      })}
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
  return (
    <View style={{ position: "relative", overflow: "visible" }}>
      {/* ── Pill ── */}
      <View
        style={{
          height: 52,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: 6,
          ...(isActive
            ? {
              backgroundColor: theme.tabActiveBg,
              borderTopLeftRadius: TAB_RADIUS,
              borderTopRightRadius: TAB_RADIUS,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              marginHorizontal: PILL_MARGIN,
              shadowColor: "#000",
              shadowOpacity: 0.15,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: 2 },
              elevation: 4,
            }
            : {
              backgroundColor: theme.tabInactiveBg,
              borderRadius: TAB_RADIUS,
            }),
        }}
      >
        {tab.icon != null && (
          <View style={{ alignItems: "center", justifyContent: "center" }}>
            {tab.icon}
          </View>
        )}
        <Text
          style={{
            fontSize: 15,
            letterSpacing: -0.2,
            fontWeight: isActive ? "800" : "600",
            color: isActive ? theme.tabActiveText : theme.tabInactiveText,
          }}
          numberOfLines={1}
        >
          {tab.label}
        </Text>
      </View>

      {/* ── Concave corners (only on active tab) ── */}
      {isActive && (
        <>
          {/* Bottom-left corner */}
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              bottom: 0,
              left: PILL_MARGIN - CORNER_SIZE,
              width: CORNER_SIZE,
              height: CORNER_SIZE,
            }}
          >
            <Svg
              width={CORNER_SIZE}
              height={CORNER_SIZE}
              viewBox="0 0 20 20"
              style={{ transform: [{ scaleX: -1 }] }}
            >
              <Rect width="20" height="20" fill={theme.tabActiveBg} />
              <Path
                d="M 20 20 Q 0 20 0 0 L 20 0 Z"
                fill={theme.headerBg}
              />
            </Svg>
          </View>

          {/* Bottom-right corner */}
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              bottom: 0,
              right: PILL_MARGIN - CORNER_SIZE,
              width: CORNER_SIZE,
              height: CORNER_SIZE,
            }}
          >
            <Svg
              width={CORNER_SIZE}
              height={CORNER_SIZE}
              viewBox="0 0 20 20"
            >
              <Rect width="20" height="20" fill={theme.tabActiveBg} />
              <Path
                d="M 20 20 Q 0 20 0 0 L 20 0 Z"
                fill={theme.headerBg}
              />
            </Svg>
          </View>
        </>
      )}
    </View>
  );
}