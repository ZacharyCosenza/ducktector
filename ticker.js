const QUACKS = [
  "quack", "cuac", "coin-coin", "quak", "qua qua", "quá quá", "kwak", "rap rap", "kvack",
  "bra bra", "prääks", "kwa kwa", "kvák", "кря-кря", "háp háp", "mac mac", "πα πα", "vak vak",
  "גע גע", "ガーガー", "꽥꽥", "嘎嘎", "ก้าบ ก้าบ", "cạp cạp", "kwek kwek",
];

function quackItem(word) {
  const item = document.createElement("span");
  item.className = "quack";
  item.textContent = word;
  return item;
}

const group = document.createElement("div");
group.className = "ticker-group";
group.append(...QUACKS.map(quackItem));

// A second, hidden copy lets the scroll loop without a visible seam.
const copy = group.cloneNode(true);
copy.setAttribute("aria-hidden", "true");

document.getElementById("ticker").append(group, copy);
