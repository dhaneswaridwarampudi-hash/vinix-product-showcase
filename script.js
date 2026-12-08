
// =============================================
// SHOWCASE - PRODUCT SHOWCASE PLATFORM
// =============================================

// PRODUCT DATA
let products = [
    {
        id: 1,
        name: "Wireless Headphones Pro",
        category: "Electronics",
        brand: "AudioTech",
        price: 199.99,
        rating: 4.8,
        stock_status: "In Stock",
        featured: true,
        description: "Premium wireless headphones with excellent sound quality and noise cancellation.",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700"
        ],
        features: ["Noise Cancellation", "40hr Battery", "Bluetooth Connectivity"],
        specifications: { Color: "Black", Weight: "250g", Connectivity: "Wireless" },
        tags: ["headphones", "audio", "wireless"],
        demo: "Explore the wireless audio experience and noise cancellation features."
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        category: "Electronics",
        brand: "WearTech",
        price: 299,
        rating: 4.6,
        stock_status: "In Stock",
        featured: true,
        description: "A modern smartwatch with fitness tracking and smart notifications.",
        images: [
        "assets/images/headphones.png",
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700"
      ],
        features: ["Fitness Tracking", "GPS", "Smart Notifications"],
        specifications: { Display: "Digital", Battery: "5 days", Connectivity: "Bluetooth" },
        tags: ["watch", "fitness", "smartwatch"],
        demo: "Discover the smartwatch interface and its everyday features."
    },
    {
        id: 3,
        name: "Classic Fashion Bag",
        category: "Fashion",
        brand: "StyleZone",
        price: 89.99,
        rating: 4.5,
        stock_status: "Limited Stock",
        featured: true,
        description: "A stylish everyday bag with a spacious interior and elegant finish.",
        images: [
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"
        ],
        features: ["Premium Finish", "Spacious Design", "Everyday Style"],
        specifications: { Material: "Synthetic", Color: "Brown", Type: "Handbag" },
        tags: ["fashion", "bag", "accessories"],
        demo: "Explore the bag's design, storage and features."
    },
    {
        id: 4,
        name: "Creative Thinking Book",
        category: "Books",
        brand: "ReadWorld",
        price: 24.99,
        rating: 4.9,
        stock_status: "In Stock",
        featured: false,
        description: "An inspiring book about creativity, design and problem solving.",
        images: [
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700",
            "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700"
        ],
        features: ["Creative Ideas", "Learning Guide", "Practical Exercises"],
        specifications: { Format: "Paperback", Language: "English", Category: "Education" },
        tags: ["book", "learning", "education"],
        demo: "Discover the topics and learning highlights of this book."
    },
    {
        id: 5,
        name: "Modern Home Chair",
        category: "Home & Living",
        brand: "HomeStyle",
        price: 159.99,
        rating: 4.4,
        stock_status: "In Stock",
        featured: false,
        description: "A comfortable modern chair designed for stylish home interiors.",
        images: [
            "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
            "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=700"
        ],
        features: ["Comfortable Seating", "Modern Design", "Strong Frame"],
        specifications: { Material: "Wood and Fabric", Color: "Cream", Type: "Furniture" },
        tags: ["chair", "furniture", "home"],
        demo: "Explore the chair's design and home styling features."
    },
    {
        id: 6,
        name: "Sports Water Bottle",
        category: "Sports & Outdoors",
        brand: "ActiveLife",
        price: 19.99,
        rating: 4.7,
        stock_status: "In Stock",
        featured: false,
        description: "A reusable water bottle designed for everyday activities and sports.",
        images: [
            "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700",
            "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=700"
        ],
        features: ["Reusable", "Portable", "Leak Resistant Design"],
        specifications: { Material: "Reusable Material", Capacity: "750ml", Color: "Blue" },
        tags: ["sports", "bottle", "outdoors"],
        demo: "Explore the bottle's design and practical features."
    },
    {
        id: 7,
        name: "Gaming Controller",
        category: "Gaming",
        brand: "GameZone",
        price: 69.99,
        rating: 4.8,
        stock_status: "In Stock",
        featured: false,
        description: "A gaming controller designed for responsive and comfortable gameplay.",
        images: [
            "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=700",
            "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=700"
        ],
        features: ["Ergonomic Design", "Responsive Controls", "Comfortable Grip"],
        specifications: { Connectivity: "Wireless", Color: "Black", Type: "Controller" },
        tags: ["gaming", "controller", "games"],
        demo: "Discover the gaming controller's design and controls."
    }
];

// CATEGORIES
const categories = [
    { name: "Electronics", icon: "💻", description: "Technology and gadgets" },
    { name: "Fashion", icon: "👕", description: "Style and accessories" },
    { name: "Books", icon: "📚", description: "Books and learning" },
    { name: "Home & Living", icon: "🏠", description: "Home products" },
    { name: "Sports & Outdoors", icon: "🎯", description: "Sports and outdoor products" },
    { name: "Gaming", icon: "🎮", description: "Gaming products" }
];

// STORAGE
const savedWishlist = loadData("showcase-wishlist", []);
const savedReviews = loadData("showcase-reviews", []);
const savedProducts = loadData("showcase-added-products", []);

let wishlist = savedWishlist;
let reviews = savedReviews;
let adminProducts = savedProducts;

adminProducts.forEach(product => {
    if (!products.some(item => item.id === product.id)) {
        products.push(product);
    }
});

let comparison = [];
let currentProduct = null;
let currentImageIndex = 0;
let activeBrand = "";
let currentRole = "Guest";

// =============================================
// COMMON FUNCTIONS
// =============================================

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        alert("Unable to save data in this browser.");
        return false;
    }
}

function element(tag, className, text) {
    const item = document.createElement(tag);

    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;

    return item;
}

function getProduct(id) {
    return products.find(product => product.id === Number(id));
}

function formatPrice(price) {
    return "$" + Number(price).toFixed(2);
}

function showEmpty(container, text) {
    container.replaceChildren(
        element("p", "empty-state", text)
    );
}

function makeButton(text, className, action) {
    const button = element("button", className, text);
    button.type = "button";
    button.addEventListener("click", action);
    return button;
}

// =============================================
// PRODUCT IMAGES
// =============================================

function createProductImage(product, index = 0) {
    const img = element("img", "product-image");
    img.src = product.images[index] || "";
    img.alt = product.name;
    img.loading = "lazy";

    img.onerror = () => {
        const fallback = element("div", "product-image", "📦");
        fallback.style.display = "grid";
        fallback.style.placeItems = "center";
        fallback.style.fontSize = "65px";
        img.replaceWith(fallback);
    };

    return img;
}

// =============================================
// PRODUCT CARD
// =============================================

function createProductCard(product) {
    const card = element("article", "product-card");

    card.appendChild(createProductImage(product));

    const info = element("div", "product-info");

    info.appendChild(element("span", "product-badge", product.stock_status));

    info.appendChild(element("h3", "", product.name));

    info.appendChild(
        element("p", "", product.description)
    );

    info.appendChild(
        element("div", "product-rating", `⭐ ${product.rating} / 5`)
    );

    info.appendChild(
        element("div", "product-price", formatPrice(product.price))
    );

    const actions = element("div", "product-actions");

    actions.appendChild(
        makeButton("View", "view-btn", () => showProductDetails(product.id))
    );

    actions.appendChild(
        makeButton(
            wishlist.includes(product.id) ? "♥ Saved" : "♡ Wishlist",
            "wishlist-btn",
            () => toggleWishlist(product.id)
        )
    );

    actions.appendChild(
        makeButton("Compare", "compare-btn", () => addToComparison(product.id))
    );

    actions.appendChild(
        makeButton("Demo", "compare-btn", () => showProductDemo(product.id))
    );

    info.appendChild(actions);
    card.appendChild(info);

    return card;
}

// =============================================
// FEATURED PRODUCTS
// =============================================

function displayFeaturedProducts() {
    const container = document.getElementById("featured-grid");
    container.replaceChildren();

    products.filter(product => product.featured).forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

// =============================================
// PRODUCT CATALOG
// =============================================

function displayProducts() {
    const container = document.getElementById("product-grid");

    const search = document.getElementById("product-search").value
        .trim().toLowerCase();

    const category = document.getElementById("category-filter").value;
    const sorting = document.getElementById("sort-products").value;

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search) ||
            product.tags.some(tag => tag.toLowerCase().includes(search));

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesBrand =
            !activeBrand || product.brand === activeBrand;

        return matchesSearch && matchesCategory && matchesBrand;
    });

    if (sorting === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sorting === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sorting === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (sorting === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    container.replaceChildren();

    if (filtered.length === 0) {
        showEmpty(container, "No products found. Try another search.");
        return;
    }

    filtered.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

document.getElementById("product-search")
    .addEventListener("input", displayProducts);

document.getElementById("category-filter")
    .addEventListener("change", () => {
        activeBrand = "";
        displayProducts();
    });

document.getElementById("sort-products")
    .addEventListener("change", displayProducts);

// =============================================
// CATEGORY BROWSING
// =============================================

function displayCategories() {
    const container = document.getElementById("category-grid");
    container.replaceChildren();

    categories.forEach(category => {
        const card = element("button", "category-card");

        card.type = "button";

        card.appendChild(element("span", "", category.icon));
        card.appendChild(element("h3", "", category.name));
        card.appendChild(element("p", "", category.description));

        card.addEventListener("click", () => {
            document.getElementById("category-filter").value = category.name;
            activeBrand = "";
            displayProducts();

            document.getElementById("catalog").scrollIntoView({
                behavior: "smooth"
            });
        });

        container.appendChild(card);
    });
}

// =============================================
// PRODUCT DETAILS AND IMAGE GALLERY
// =============================================

function showProductDetails(id) {
    currentProduct = getProduct(id);
    currentImageIndex = 0;

    if (!currentProduct) return;

    const section = document.getElementById("product-detail");
    const content = document.getElementById("detail-content");

    section.hidden = false;
    content.replaceChildren();

    const gallery = element("div", "detail-gallery");
    gallery.appendChild(
        createProductImage(currentProduct, currentImageIndex)
    );

    if (currentProduct.images.length > 1) {
        const galleryControls = element("div", "form-actions");

        galleryControls.appendChild(
            makeButton("← Previous", "secondary-btn", () => {
                currentImageIndex =
                    (currentImageIndex - 1 + currentProduct.images.length) %
                    currentProduct.images.length;

                showProductDetails(id);
            })
        );

        galleryControls.appendChild(
            makeButton("Next →", "secondary-btn", () => {
                currentImageIndex =
                    (currentImageIndex + 1) % currentProduct.images.length;

                showProductDetails(id);
            })
        );

        gallery.appendChild(galleryControls);
    }

    const details = element("div", "detail-information");

    details.appendChild(element("span", "product-badge", currentProduct.stock_status));
    details.appendChild(element("h3", "", currentProduct.name));

    details.appendChild(
        element("p", "", currentProduct.description)
    );

    details.appendChild(
        element("div", "product-price detail-price", formatPrice(currentProduct.price))
    );

    details.appendChild(
        element("p", "", `Brand: ${currentProduct.brand}`)
    );

    details.appendChild(
        element("p", "", `Category: ${currentProduct.category}`)
    );

    details.appendChild(
        element("p", "", `⭐ ${currentProduct.rating} / 5`)
    );

    details.appendChild(element("h3", "", "Product Features"));

    const featureList = element("ul", "");

    currentProduct.features.forEach(feature => {
        featureList.appendChild(element("li", "", feature));
    });

    details.appendChild(featureList);

    details.appendChild(element("h3", "", "Specifications"));

    const specifications = element("div", "specifications");

    Object.entries(currentProduct.specifications).forEach(([key, value]) => {
        specifications.appendChild(
            element("p", "", `${key}: ${value}`)
        );
    });

    details.appendChild(specifications);

    const actions = element("div", "product-actions");

    actions.appendChild(
        makeButton("♡ Add to Wishlist", "wishlist-btn", () => {
            toggleWishlist(id);
        })
    );

    actions.appendChild(
        makeButton("Explore Demo", "view-btn", () => {
            showProductDemo(id);
        })
    );

    actions.appendChild(
        makeButton("Share Product", "compare-btn", () => {
            shareProduct(id);
        })
    );

    details.appendChild(actions);

    content.append(gallery, details);

    section.scrollIntoView({ behavior: "smooth" });

    const recentlyViewed = loadData("showcase-recent", []);
    const updatedRecentlyViewed = [
        id,
        ...recentlyViewed.filter(item => item !== id)
    ].slice(0, 5);

    saveData("showcase-recent", updatedRecentlyViewed);
}

// =============================================
// PRODUCT COMPARISON
// =============================================

function displayCompareOptions() {
    const select = document.getElementById("compare-select");
    select.replaceChildren();

    select.appendChild(
        element("option", "", "Select a product")
    );

    products.forEach(product => {
        const option = element("option", "", product.name);
        option.value = product.id;
        select.appendChild(option);
    });
}

function addToComparison(id) {
    if (comparison.includes(id)) return;

    if (comparison.length >= 3) {
        alert("You can compare up to 3 products.");
        return;
    }

    comparison.push(id);
    displayComparison();
}

document.getElementById("add-compare").addEventListener("click", () => {
    const id = Number(document.getElementById("compare-select").value);

    if (!id) {
        alert("Please select a product first.");
        return;
    }

    addToComparison(id);
});

document.getElementById("clear-compare").addEventListener("click", () => {
    comparison = [];
    displayComparison();
});

function displayComparison() {
    const container = document.getElementById("compare-container");

    container.replaceChildren();

    if (comparison.length === 0) {
        showEmpty(container, "No products selected for comparison.");
        return;
    }

    const selected = comparison.map(getProduct).filter(Boolean);

    const table = element("table", "compare-table");
    const thead = element("thead", "");
    const headerRow = element("tr", "");

    headerRow.appendChild(element("th", "", "Feature"));

    selected.forEach(product => {
        headerRow.appendChild(element("th", "", product.name));
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = element("tbody", "");

    const rows = [
        ["Price", product => formatPrice(product.price)],
        ["Category", product => product.category],
        ["Brand", product => product.brand],
        ["Rating", product => `⭐ ${product.rating}`],
        ["Stock", product => product.stock_status],
        ["Description", product => product.description],
        ["Features", product => product.features.join(", ")]
    ];

    rows.forEach(([label, valueFunction]) => {
        const row = element("tr", "");
        row.appendChild(element("th", "", label));

        selected.forEach(product => {
            row.appendChild(
                element("td", "", valueFunction(product))
            );
        });

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    container.appendChild(table);
}

// =============================================
// WISHLIST
// =============================================

function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveData("showcase-wishlist", wishlist);

    displayWishlist();
    displayProducts();
    displayFeaturedProducts();
}

function displayWishlist() {
    const container = document.getElementById("wishlist-grid");

    container.replaceChildren();

    const savedProducts = wishlist.map(getProduct).filter(Boolean);

    if (savedProducts.length === 0) {
        showEmpty(container, "Your wishlist is currently empty.");
        return;
    }

    savedProducts.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

// =============================================
// CUSTOMER REVIEWS AND RATINGS
// =============================================

function displayReviewOptions() {
    const select = document.getElementById("review-product");

    select.replaceChildren(
        element("option", "", "Choose a product")
    );

    products.forEach(product => {
        const option = element("option", "", product.name);
        option.value = product.id;
        select.appendChild(option);
    });
}

function displayReviews() {
    const container = document.getElementById("review-list");

    container.replaceChildren();

    if (reviews.length === 0) {
        showEmpty(container, "No reviews yet. Be the first to review!");
        return;
    }

    reviews.forEach(review => {
        const card = element("div", "review-card");

        const product = getProduct(review.product_id);

        card.appendChild(
            element("h3", "", product ? product.name : "Product")
        );

        card.appendChild(
            element("strong", "", review.user)
        );

        card.appendChild(
            element("p", "stars", "⭐".repeat(review.rating))
        );

        card.appendChild(
            element("p", "", review.comment)
        );

        card.appendChild(
            element("small", "", review.date)
        );

        container.appendChild(card);
    });
}

document.getElementById("review-form").addEventListener("submit", event => {
    event.preventDefault();

    const productId = Number(
        document.getElementById("review-product").value
    );

    const user = document.getElementById("review-user").value.trim();

    const rating = Number(
        document.getElementById("review-rating").value
    );

    const comment = document.getElementById("review-comment").value.trim();

    if (!getProduct(productId) || !user || !comment) return;

    const newReview = {
        id: Date.now(),
        product_id: productId,
        user,
        rating,
        comment,
        date: new Date().toLocaleDateString()
    };

    reviews.unshift(newReview);

    if (!saveData("showcase-reviews", reviews)) {
        reviews.shift();
        return;
    }

    document.getElementById("review-form").reset();

    document.getElementById("review-message").textContent =
        "Thank you! Your review has been submitted.";

    displayReviews();
    updateAdminDashboard();
});

// =============================================
// PRODUCT DEMONSTRATION
// =============================================

function showProductDemo(id) {
    const product = getProduct(id);

    if (!product) return;

    const demoBox = document.getElementById("demo-box");

    demoBox.replaceChildren();

    demoBox.appendChild(
        createProductImage(product)
    );

    demoBox.appendChild(
        element("h3", "", product.name)
    );

    demoBox.appendChild(
        element("p", "", product.demo)
    );

    demoBox.appendChild(
        element("h3", "", "Product Highlights")
    );

    product.features.forEach(feature => {
        demoBox.appendChild(
            element("p", "", `✓ ${feature}`)
        );
    });

    document.getElementById("demo").scrollIntoView({
        behavior: "smooth"
    });
}

// =============================================
// BRAND PAGES
// =============================================

function displayBrands() {
    const container = document.getElementById("brand-grid");

    container.replaceChildren();

    const brands = [...new Set(products.map(product => product.brand))];

    brands.forEach(brand => {
        const card = makeButton(brand, "brand-card", () => {
            activeBrand = brand;

            document.getElementById("category-filter").value = "All";

            displayProducts();

            document.getElementById("catalog").scrollIntoView({
                behavior: "smooth"
            });
        });

        container.appendChild(card);
    });
}

// =============================================
// SIMULATED LOGIN AND REGISTER
// =============================================

document.getElementById("login-open").addEventListener("click", () => {
    document.getElementById("account").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("login-form").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("login-name").value.trim();

    const role = document.getElementById("login-role").value;

    if (!name) return;

    currentRole = role;

    const message = document.getElementById("login-message");

    message.textContent = `Welcome, ${name}! You are using ShowCase as ${role}.`;

    const adminSection = document.getElementById("admin-dashboard");

    adminSection.hidden = role !== "Admin";

    updateAdminDashboard();

    if (role === "Admin") {
        adminSection.scrollIntoView({ behavior: "smooth" });
    }
});

// =============================================
// ADMIN DASHBOARD
// =============================================

function updateAdminDashboard() {
    document.getElementById("admin-product-count").textContent =
        products.length;

    document.getElementById("admin-review-count").textContent =
        reviews.length;
}

document.getElementById("admin-dashboard").hidden = true;

document.getElementById("product-form").addEventListener("submit", event => {
    event.preventDefault();

    if (currentRole !== "Admin") {
        alert("Select the Admin Demo role first.");
        return;
    }

    const name = document.getElementById("new-product-name").value.trim();

    const price = Number(
        document.getElementById("new-product-price").value
    );

    const category = document.getElementById("new-product-category").value;

    if (!name || !Number.isFinite(price) || price < 0) {
        return;
    }

    const newProduct = {
        id: Math.max(0, ...products.map(p => p.id)) + 1,
        name,
        price,
        category,
        brand: "ShowCase",
        rating: 0,
        stock_status: "In Stock",
        featured: false,
        description: "New product added to the ShowCase catalog.",
        images: [products[0].images[0]],
        features: ["New Arrival"],
        specifications: { Category: category },
        tags: [category.toLowerCase()],
        demo: "Product demonstration information coming soon."
    };

    products.push(newProduct);
    adminProducts.push(newProduct);

    if (!saveData("showcase-added-products", adminProducts)) {
        products.pop();
        adminProducts.pop();
        return;
    }

    document.getElementById("product-form").reset();

    document.getElementById("admin-message").textContent =
        "Product added successfully!";

    refreshWebsite();
});

// =============================================
// CONTACT FORM
// =============================================

document.getElementById("contact-form").addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("contact-status").textContent =
        "Thank you! Your inquiry form has been completed in this demo.";

    event.target.reset();
});

// =============================================
// SHARE PRODUCT
// =============================================

async function shareProduct(id) {
    const product = getProduct(id);

    if (!product) return;

    const shareData = {
        title: product.name,
        text: product.description,
        url: window.location.href.split("#")[0] + `#catalog`
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(
                `${product.name} - ${shareData.url}`
            );

            alert("Product link copied!");
        } else {
            alert("Sharing is not available in this browser.");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            alert("Unable to share this product.");
        }
    }
}

// =============================================
// EXPORT PRODUCT CATALOG AS CSV
// =============================================

function exportCatalog() {
    const rows = [
        ["Product", "Category", "Brand", "Price", "Rating", "Stock"]
    ];

    products.forEach(product => {
        rows.push([
            product.name,
            product.category,
            product.brand,
            product.price,
            product.rating,
            product.stock_status
        ]);
    });

    const csv = rows.map(row =>
        row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
    ).join("\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = element("a", "");
    link.href = url;
    link.download = "showcase-product-catalog.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

// =============================================
// DARK MODE
// =============================================

const darkModeButton = element("button", "login-btn", "🌙 Dark Mode");

darkModeButton.type = "button";

darkModeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    darkModeButton.textContent =
        document.body.classList.contains("dark-mode")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
});

document.querySelector(".header").appendChild(darkModeButton);

// =============================================
// EXPORT CATALOG BUTTON
// =============================================

const exportButton = makeButton(
    "📥 Export Catalog CSV",
    "secondary-btn",
    exportCatalog
);

document.querySelector(".catalog-tools").appendChild(exportButton);

// =============================================
// REFRESH ALL WEBSITE SECTIONS
// =============================================

function refreshWebsite() {
    displayFeaturedProducts();
    displayProducts();
    displayCategories();
    displayWishlist();
    displayCompareOptions();
    displayReviewOptions();
    displayReviews();
    displayBrands();
    displayComparison();
    updateAdminDashboard();
}

// START APPLICATION
refreshWebsite();

console.log("ShowCase Product Showcase Platform loaded successfully!");
