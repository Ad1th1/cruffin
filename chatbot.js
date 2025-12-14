const messages = document.getElementById("chat-messages");

/* ---------------- UTIL ---------------- */

function botMessage(html) {
  const div = document.createElement("div");
  div.className = "bot-message";
  div.innerHTML = html;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

/* ---------------- MENU DATA ---------------- */

const MENU = {
  Cakes: `
🍰 <b>Cakes</b><br>
Classic Chocolate Truffle – ₹850<br>
Black Forest Cake – ₹750<br>
White Forest Cake – ₹780<br>
Red Velvet Cake – ₹1050<br>
Butterscotch Crunch Cake – ₹820<br>
Belgian Chocolate Cake – ₹1200<br>
Fresh Pineapple Cake – ₹700<br>
Mango Delight Cake – ₹850<br>
Blueberry Cheesecake – ₹1300<br>
Ferrero Rocher Cake – ₹1450
  `,

  Pastries: `
🧁 <b>Pastries</b><br>
Chocolate Truffle – ₹120<br>
Red Velvet – ₹150<br>
Black Forest – ₹110<br>
Blueberry – ₹160<br>
Butterscotch – ₹120<br>
Mango – ₹130<br>
Belgian Chocolate – ₹180<br>
Strawberry Cream – ₹130
  `,

  Croissants: `
🥐 <b>Croissants</b><br>
Butter – ₹120<br>
Chocolate – ₹150<br>
Almond – ₹170<br>
Cheese – ₹160<br>
Multigrain – ₹140
  `,

  Muffins: `
🧁 <b>Muffins</b><br>
Chocolate Chip – ₹90<br>
Blueberry – ₹110<br>
Banana Walnut – ₹100<br>
Red Velvet – ₹120<br>
Double Chocolate – ₹130
  `,

  Chocolates: `
🍫 <b>Chocolates</b><br>
Dark Truffles (6 pcs) – ₹350<br>
Milk Pralines (6 pcs) – ₹320<br>
Hazelnut (8 pcs) – ₹450<br>
Almond Rocks (8 pcs) – ₹420<br>
Assorted Box (12 pcs) – ₹650
  `,

  Cookies: `
🍪 <b>Cookies</b><br>
Chocolate Chip – ₹220<br>
Butter Cookies – ₹200<br>
Oatmeal Raisin – ₹230<br>
Almond Cookies – ₹260<br>
Double Chocolate – ₹280
  `,

  "Best Sellers": `
⭐ <b>Best Sellers</b><br>
Classic Chocolate Truffle Cake<br>
Red Velvet Cake<br>
Belgian Chocolate Pastry<br>
Chocolate Croissant<br>
Blueberry Muffin<br>
Dark Chocolate Truffles<br>
Chocolate Chip Cookies
  `
};

/* ---------------- BUTTON RENDER ---------------- */

function renderBoxes() {
  const box = document.createElement("div");
  box.className = "menu-grid";

  Object.keys(MENU).forEach(item => {
    const btn = document.createElement("button");
    btn.textContent = item;
    btn.onclick = () => handleClick(item);
    box.appendChild(btn);
  });

  messages.appendChild(box);
}

/* ---------------- CLICK HANDLER ---------------- */

function handleClick(category) {
  botMessage(MENU[category]);
  renderBoxes(); // show boxes again after every response
}

/* ---------------- INIT ---------------- */

document.addEventListener("DOMContentLoaded", () => {
  botMessage("👋 Welcome! Please choose a category:");
  renderBoxes();
});
