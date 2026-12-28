/* =========================================================
   SANDBY SUPERMARKET – enkel funktionalitet
   Produkterna nedan är MOCKDATA. Byt namn, beskrivning, emoji,
   badge och kategori när ni vill lägga in riktiga produkter.
   För riktiga foton: byt emoji mot <img>-tagg i renderProduct().
   ========================================================= */

const products = [
  // EXOTISKT GODIS & DRYCKER – byt enkelt ut dessa fyra exempel
  { category: "candy", name: "Tropisk bubbel", note: "Fruktig, kall och full av semesterkänsla.", emoji: "🥤", badge: "Populär", type: "DRYCK" },
  { category: "candy", name: "Surt & supersött", note: "En färgstark mix för dig som gillar sting.", emoji: "🍬", badge: "Snackis", type: "GODIS" },
  { category: "candy", name: "Fruktfest", note: "Små bitar med stor smakpersonlighet.", emoji: "🍭", badge: "", type: "GODIS" },
  { category: "candy", name: "Krispig choklad", note: "En liten paus med mycket crunch.", emoji: "🍫", badge: "Favorit", type: "SNACKS" },

  // ARABISKT SORTIMENT & KRYDDOR – byt enkelt ut dessa fyra exempel
  { category: "pantry", name: "Varm kryddmix", note: "Rund, aromatisk och redo för middagen.", emoji: "🌶️", badge: "Kökets MVP", type: "KRYDDOR" },
  { category: "pantry", name: "Dadlar deluxe", note: "Naturligt söta med mjuk och fyllig smak.", emoji: "🌴", badge: "", type: "SKAFFERI" },
  { category: "pantry", name: "Tahini time", note: "Nötig, len och lika god i sås som röra.", emoji: "🥣", badge: "Populär", type: "SKAFFERI" },
  { category: "pantry", name: "Doftande te", note: "En kopp med värme och karaktär.", emoji: "🫖", badge: "", type: "DRYCK" }
];

function renderProduct(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  const badge = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
  card.innerHTML = `
    <div class="product-image">${badge}<span aria-hidden="true">${product.emoji}</span></div>
    <div class="product-info">
      <small>${product.type}</small>
      <h3>${product.name}</h3>
      <p>${product.note}</p>
    </div>`;
  return card;
}

document.addEventListener("DOMContentLoaded", () => {
  // Rendera mockprodukterna på produktsidan.
  const candyGrid = document.querySelector("#candy-products");
  const pantryGrid = document.querySelector("#pantry-products");
  if (candyGrid) products.filter(p => p.category === "candy").forEach(p => candyGrid.appendChild(renderProduct(p)));
  if (pantryGrid) products.filter(p => p.category === "pantry").forEach(p => pantryGrid.appendChild(renderProduct(p)));

  // Mobilmeny
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  // Aktuellt år i footern
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // Tipsformulär: GitHub Pages har ingen backend.
  // Formuläret öppnar därför ett färdigskrivet mejl i användarens e-postapp.
  const form = document.querySelector("#tip-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const email = form.dataset.email;
      if (!email || email.includes("BYT-TILL")) {
        alert("Byt först ut e-postadressen i kontakt.html (data-email) mot butikens riktiga e-postadress.");
        return;
      }
      const subject = encodeURIComponent("Produkttips till Sandby Supermarket");
      const body = encodeURIComponent(
        `Hej!\n\nJag vill tipsa om en produkt.\n\nNamn: ${data.get("name") || "Inte angivet"}\nProdukt: ${data.get("product")}\nKategori: ${data.get("category")}\nMeddelande: ${data.get("message") || "–"}\n\nHälsningar`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    });
  }
});
