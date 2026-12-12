export const SHEET_URL = "https://docs.google.com/spreadsheets/d/1ky379lDn3tCaTOYSN7ckUu81VVzFtWqd/edit?gid=1537339980#gid=1537339980";

export function getGvizUrl(sheetUrl, sheetName = "Menu Data") {
  const match = sheetUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (!match) throw new Error(`Could not extract Sheet ID from: ${sheetUrl}`);
  return `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
}

export const featuredDishes = [
  { category: "Biryani & Rice", name: "CHICKEN TIKKA BIRYANI", desc: "Aromatic spiced rice cooked with tender, marinated chicken.", price: "$12.99" },
  { category: "Curry", name: "BEEF ANGARA", desc: "Tender beef cooked in a spicy, fiery gravy with a charcoal finish.", price: "$14.99" },
  { category: "Biryani & Rice", name: "BEEF TEHARI", desc: "Aromatic rice cooked with tender beef and fragrant spices.", price: "$11.99" },
  { category: "Hakka Chinese", name: "CHINESE FRIED RICE", desc: "Stir-fried rice with vegetables, egg and Chinese seasoning.", price: "$9.99", addOn: "(Add: Chicken +$3 | Shrimp +$4)" },
  { category: "Hakka Chinese", name: "CHILI CHICKEN ONION", desc: "Boneless chicken cooked and stir-fried with garlic, onion, and green chili.", price: "$14.99", addOn: "(Served with Naan/Rice)" },
  { category: "Thai", name: "THAI SOUP (SINGLE/DOUBLE)", desc: "Thick, savory soup simmered with aromatic vegetables, garlic and spices.", price: "$6.99 / $12.99" },
];
