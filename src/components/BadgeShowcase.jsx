import Badge from "./Badge";

const colors = [
  "gray",
  "green",
  "red",
  "blue",
  "yellow",
  "purple",
  "pink",
  "orange",
  "teal",
  "indigo",
  "lime",
  "amber",
];

export default function BadgeShowcase() {
  return (
    <div>
      {colors.map((color, index) => (
        <Badge color={color} variant={(index + 1) % 2 != 0 ? "pill" : "square"}>
          {color}
        </Badge>
      ))}
    </div>
  );
}
