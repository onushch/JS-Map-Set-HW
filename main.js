function getUniqueWords(text) {
  return new Set(
    text
      .toLowerCase()
      .split(/\s+/)
      .filter(w => w !== "")
  );
}

function wordFrequency(text) {
  const words = text.toLowerCase().split(/\s+/).filter(w => w !== "");
  const map = new Map();

  for (const word of words) {
    map.set(word, (map.get(word) || 0) + 1);
  }

  return map;
}

function getMutualFriends(fA, fB) {
  const setA = new Set(fA);
  const setB = new Set(fB);

  return new Set([...setA].filter(x => setB.has(x)));
}

function getUniqueNames(users) {
  return [...new Set(users.map(u => u.name))];
}

const phoneBook = new Map();

function addContact(name, phone) {
  if (!phoneBook.has(name)) phoneBook.set(name, []);
  phoneBook.get(name).push(phone);
}

function getPhones(name) {
  return phoneBook.get(name) || [];
}

function getAllContacts() {
  return phoneBook;
}

function showOutput(element, text) {
  element.classList.remove("show");
  setTimeout(() => {
    element.innerHTML = text;
    element.classList.add("show");
  }, 50);
}

function normalizeList(str) {
  return str
    .toLowerCase()
    .replace(/,/g, " ")
    .split(/\s+/)
    .filter(x => x !== "");
}

document.getElementById("uniqueBtn").onclick = () => {
  const text = textInput.value;
  const result = [...getUniqueWords(text)].join(", ");
  showOutput(output1, result || "Немає слів");
};

document.getElementById("freqBtn").onclick = () => {
  const text = textInput.value;
  const map = wordFrequency(text);

  let result = "";
  for (const [word, count] of map.entries()) {
    result += `<div>${word}: <b>${count}</b></div>`;
  }

  if (!result) result = "Немає слів";

  showOutput(output1, result);
};

document.getElementById("mutualBtn").onclick = () => {
  const arrA = normalizeList(friendsA.value);
  const arrB = normalizeList(friendsB.value);
  const mutual = [...getMutualFriends(arrA, arrB)];
  showOutput(output2, mutual.length ? mutual.join(", ") : "Немає спільних друзів");
};

document.getElementById("addPhoneBtn").onclick = () => {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !phone) {
    showOutput(output3, "Введи ім'я та номер");
    return;
  }
  addContact(name, phone);
  showOutput(output3, "Контакт додано ✔️");
};

document.getElementById("allPhoneBtn").onclick = () => {
  const contacts = getAllContacts();
  if (!contacts.size) {
    showOutput(output3, "Порожньо");
    return;
  }

  let result = "";
  for (const [name, phones] of contacts.entries()) {
    result += `<div><b>${name}:</b> ${phones.join(", ")}</div>`;
  }
  showOutput(output3, result);
};


