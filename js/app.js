(() => {
  const products = [
    {name:"Smart Watch", price:"₹2,499", rating:"4.5", reviews:"980", trending:true, terms:["smart","watch","smartwatch"], image:"assets/smart-watch.jpg"}
  ];

  const basicForm = document.getElementById("basic-form");
  const basicInput = document.getElementById("basic-input");
  const basicResult = document.getElementById("basic-result");

  function findProducts(query) {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(product =>
      product.terms.some(term => term.includes(q) || q.includes(term)) ||
      product.name.toLowerCase().includes(q)
    );
  }

  function productMarkup(product, premium=false) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = premium ? "premium-product" : "basic-product";
    item.innerHTML = `
      <img src="${product.image}" alt="" class="product-image">
      <span class="product-copy">
        <strong>${product.name}</strong>
        <small>${product.price} <span class="rating">★</span> ${product.rating} (${product.reviews})</small>
      </span>
      <span class="chevron" aria-hidden="true">›</span>`;
    item.addEventListener("click", () => {
      basicInput.value = product.name;
      basicResult.replaceChildren(productMarkup(product));
    });
    return item;
  }

  function renderBasic(query) {
    const matches = findProducts(query);
    basicResult.replaceChildren();
    if (!query.trim()) {
      basicResult.innerHTML = '<div class="empty-basic"><span class="empty-symbol">⌕</span><small>Search for products</small></div>';
      return;
    }
    if (!matches.length) {
      basicResult.innerHTML = '<div class="empty-basic"><span class="empty-symbol">⌕</span><small>No products found</small></div>';
      return;
    }
    matches.forEach(product => basicResult.append(productMarkup(product)));
  }

  basicForm.addEventListener("submit", event => {
    event.preventDefault();
    renderBasic(basicInput.value);
  });
  basicInput.addEventListener("input", () => {
    if (basicInput.value.trim()) renderBasic(basicInput.value);
    else basicResult.replaceChildren();
  });

  const shell = document.getElementById("premium-shell");
  const premiumForm = document.getElementById("premium-form");
  const premiumInput = document.getElementById("premium-input");
  const dropdown = document.getElementById("premium-dropdown");
  const results = document.getElementById("premium-results");
  const clearButton = document.getElementById("clear-btn");
  const suggestions = document.getElementById("suggestions");
  const trending = document.getElementById("trending");

  function makePremiumProduct(product) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "premium-product";
    item.innerHTML = `
      <img src="${product.image}" alt="">
      <span class="product-info">
        <span class="product-title-line">
          <strong>${product.name}</strong>
          ${product.trending ? '<span class="trending-badge">Trending</span>' : ""}
        </span>
        <span class="product-meta"><b>${product.price}</b><span class="rating">★</span>${product.rating} (${product.reviews})</span>
      </span>
      <span class="product-open" aria-hidden="true">↗</span>`;
    item.addEventListener("click", () => {
      premiumInput.value = product.name;
      renderPremium();
      premiumInput.focus();
    });
    return item;
  }

  function renderPremium() {
    const query = premiumInput.value.trim();
    const matches = findProducts(query);
    clearButton.hidden = !query;
    results.replaceChildren();

    if (matches.length) {
      matches.forEach(product => results.append(makePremiumProduct(product)));
    } else {
      const empty = document.createElement("div");
      empty.className = "empty-premium";
      empty.innerHTML = `
        <span class="empty-icon">⌕</span>
        <strong>No products found</strong>
        <p>Try another keyword to discover products.</p>
        <button type="button" class="explore-products">Explore Products &nbsp; →</button>`;
      empty.querySelector("button").addEventListener("click", () => {
        premiumInput.value = "";
        renderPremium();
        premiumInput.focus();
      });
      results.append(empty);
    }
  }

  function openDropdown() {
    dropdown.classList.remove("hidden");
    renderPremium();
  }
  function closeDropdown() {
    dropdown.classList.add("hidden");
  }

  premiumInput.addEventListener("focus", openDropdown);
  premiumInput.addEventListener("input", openDropdown);
  premiumForm.addEventListener("submit", event => {
    event.preventDefault();
    openDropdown();
  });
  clearButton.addEventListener("click", () => {
    premiumInput.value = "";
    openDropdown();
    premiumInput.focus();
  });

  function useChip(value) {
    premiumInput.value = value;
    openDropdown();
    premiumInput.focus();
  }
  suggestions.querySelectorAll("button").forEach(button =>
    button.addEventListener("click", () => useChip(button.textContent.trim()))
  );
  trending.querySelectorAll("button").forEach(button =>
    button.addEventListener("click", () => useChip(button.textContent.replace(/^⌕\s*/, "").trim()))
  );

  document.addEventListener("click", event => {
    if (!shell.contains(event.target)) closeDropdown();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeDropdown();
      premiumInput.blur();
    }
  });

  // Render the initial premium discovery panel, matching the tutorial's default state.
  openDropdown();
})();
