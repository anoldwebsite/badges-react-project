//useBadgeColors.js
// This hook has a real purpose: centralizing badge styling logic i.e, shape as well as colors.
/*
  * validates the color

  * decides the shape class

  * centralizes badge styling logic

  * keeps the component simple
*/
const COLOR_MAP = {
  gray: { bg: "#F3F4F6", text: "#111827" },
  green: { bg: "#D1FAE5", text: "#065F46" },
  red: { bg: "#FEE2E2", text: "#991B1B" },
  blue: { bg: "#DBEAFE", text: "#1E3A8A" },
  yellow: { bg: "#FEF9C3", text: "#854D0E" },
  purple: { bg: "#EDE9FE", text: "#5B21B6" },
  pink: { bg: "#FCE7F3", text: "#9D174D" },
  orange: { bg: "#FFEDD5", text: "#9A3412" },
  teal: { bg: "#CCFBF1", text: "#115E59" },
  indigo: { bg: "#E0E7FF", text: "#3730A3" },
  lime: { bg: "#ECFCCB", text: "#3F6212" },
  amber: { bg: "#FEF3C7", text: "#92400E" },
};

export default function useBadgeColors(color, variant) {
  const safe = COLOR_MAP[color] ? color : "gray";
  const shapeClass = variant === "pill" ? "badge--pill" : "badge--square";

  return { colorClass: safe, shapeClass };
}
