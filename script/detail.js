function renderProductDetail(product) {
  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : (product.thumbnail ? [product.thumbnail] : []);

  document.title = `${product.name} - Gạo Nếp Decor`;
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("breadcrumb-name").textContent = product.name;

  const mainImage = document.getElementById("main-image");
  if (images.length > 0) {
    mainImage.src = images[0];
    mainImage.alt = product.name;
  }

  document.getElementById("spec-type").textContent = product.type;
  document.getElementById("spec-size").textContent = product.size;
  document.getElementById("spec-material").textContent = product.material;
  document.getElementById("spec-color").textContent = product.color;
  document.getElementById("spec-use").textContent = product.use;
  document.getElementById("spec-care").textContent = product.care;
  document.getElementById("spec-brand").textContent = product.brand;
  document.getElementById("product-description").textContent = product.description;

  const thumbnails = document.getElementById("thumbnail-list");
  thumbnails.innerHTML = "";

  if (images.length === 0) return;

  const galleryImages = images.length > 1
    ? images
    : [images[0], images[0], images[0], images[0], images[0]];

  galleryImages.forEach((image, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumbnail-button" + (index === 0 ? " active" : "");
    button.setAttribute("aria-label", `Xem hình ${index + 1}`);

    const thumbnail = document.createElement("img");
    thumbnail.src = image;
    thumbnail.alt = `${product.name} - hình ${index + 1}`;
    thumbnail.loading = "lazy";
    button.appendChild(thumbnail);

    button.addEventListener("click", () => {
      mainImage.src = image;
      document.querySelectorAll(".thumbnail-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
    });

    thumbnails.appendChild(button);
  });
}

async function loadProductDetail() {
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const products = await response.json();
    if (!Array.isArray(products) || products.length === 0) {
      throw new Error("Danh sách sản phẩm trống");
    }

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const product = products.find(item => item.id === productId) || products[0];

    renderProductDetail(product);
  } catch (error) {
    console.error("Không thể tải thông tin sản phẩm:", error);
    document.getElementById("product-name").textContent = "Không thể tải sản phẩm";
    document.getElementById("product-description").textContent = "Vui lòng thử tải lại trang hoặc quay về trang chủ.";
  }
}

loadProductDetail();
