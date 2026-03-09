// Badge.jsx
import React from "react";
import useBadgeColors from "../hooks/useBadgeColors";
import classnames from "classnames"; // npm install classnames to install the package.

export default function Badge({
  color = "gray",
  variant = "square",
  children,
}) {
  const { colorClass, shapeClass } = useBadgeColors(color, variant);
  const className = classnames("badge", colorClass, shapeClass);

  return <span className={className}>{children}</span>;
}
