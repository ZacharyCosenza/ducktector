const QUACKS = [
  ["quack", "English"],
  ["cuac", "Spanish"],
  ["coin-coin", "French"],
  ["quak", "German"],
  ["qua qua", "Italian"],
  ["quá quá", "Portuguese"],
  ["kwak", "Dutch"],
  ["rap rap", "Danish"],
  ["kvack", "Swedish"],
  ["bra bra", "Icelandic"],
  ["prääks", "Estonian"],
  ["kwa kwa", "Polish"],
  ["kvák", "Czech"],
  ["кря-кря", "Russian"],
  ["háp háp", "Hungarian"],
  ["mac mac", "Romanian"],
  ["πα πα", "Greek"],
  ["vak vak", "Turkish"],
  ["גע גע", "Hebrew"],
  ["ガーガー", "Japanese"],
  ["꽥꽥", "Korean"],
  ["嘎嘎", "Mandarin"],
  ["ก้าบ ก้าบ", "Thai"],
  ["cạp cạp", "Vietnamese"],
  ["kwek kwek", "Indonesian"],
];

function quackItem([word, language]) {
  const item = document.createElement("span");
  item.className = "quack";
  item.textContent = word;
  const label = document.createElement("small");
  label.textContent = language;
  item.append(label);
  return item;
}

const group = document.createElement("div");
group.className = "ticker-group";
group.append(...QUACKS.map(quackItem));

// A second, hidden copy lets the scroll loop without a visible seam.
const copy = group.cloneNode(true);
copy.setAttribute("aria-hidden", "true");

document.getElementById("ticker").append(group, copy);
