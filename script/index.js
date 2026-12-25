async function loadProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const products = await response.json();
    if (!Array.isArray(products) || products.length === 0) {
      grid.innerHTML = "";
      const empty = document.createElement("p");
      empty.className = "status-message";
      empty.textContent = "Chưa có sản phẩm nào.";
      grid.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    products.forEach((product) => {
      const card = document.createElement("a");
      card.className = "product-card";
      card.href = `detail.html?id=${encodeURIComponent(product.id)}`;

      const imageWrap = document.createElement("div");
      imageWrap.className = "image-wrap";

      const image = document.createElement("img");
      image.src = product.thumbnail || (product.images && product.images[0]) || "";
      image.alt = product.name;
      image.loading = "lazy";
      imageWrap.appendChild(image);

      const cardInfo = document.createElement("div");
      cardInfo.className = "card-info";

      const title = document.createElement("h2");
      title.textContent = product.name;

      const arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "›";

      cardInfo.appendChild(title);
      cardInfo.appendChild(arrow);

      card.appendChild(imageWrap);
      card.appendChild(cardInfo);
      fragment.appendChild(card);
    });

    grid.innerHTML = "";
    grid.appendChild(fragment);
  } catch (error) {
    console.error("Không thể tải danh sách sản phẩm:", error);
    grid.innerHTML = "";
    const message = document.createElement("p");
    message.className = "status-message";
    message.textContent = "Không thể tải danh sách sản phẩm. Vui lòng thử tải lại trang.";
    grid.appendChild(message);
  }
}

loadProducts();
