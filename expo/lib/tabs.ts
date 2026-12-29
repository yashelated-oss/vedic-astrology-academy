export const tabs = [
  { name: "index", title: "Path", sf: { default: "map", selected: "map.fill" }, md: "map", web: "map" },
  { name: "revise", title: "Revise", sf: { default: "rectangle.stack", selected: "rectangle.stack.fill" }, md: "style", web: "style" },
  { name: "guide", title: "Guide", sf: { default: "book", selected: "book.fill" }, md: "menu_book", web: "menu_book" },
  { name: "you", title: "You", sf: { default: "person", selected: "person.fill" }, md: "person", web: "person" },
] as const;
