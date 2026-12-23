/* =========================================================
   VERDA — 3D Neon Nature Background & Cinematic Interaction
   ========================================================= */

const WHATSAPP_NUMBER = "919848012345";

// 1. MENU DATA WITH DISH IMAGES
const menuItems = [
  {
    id: 1,
    name: "Emerald Mist Latte",
    category: "coffee",
    price: 290,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=80",
    desc: "Velvety double espresso layered with organic ceremonial matcha and oat foam."
  },
  {
    id: 2,
    name: "Bioluminescent Cold Brew",
    category: "coffee",
    price: 260,
    tag: "18h Steep",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
    desc: "Single-origin Arabica slow-steeped with crushed cardamom and citrus zest."
  },
  {
    id: 3,
    name: "Mossy Cappuccino",
    category: "coffee",
    price: 230,
    tag: "House Roast",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80",
    desc: "Rich medium-dark roast topped with silky microfoam and toasted pistachio dust."
  },
  {
    id: 4,
    name: "Twilight Blue Pea Tonic",
    category: "elixirs",
    price: 250,
    tag: "Neon Elixir",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
    desc: "Butterfly pea flower infusion over sparkling botanical tonic with a lime twist."
  },
  {
    id: 5,
    name: "Forest Mint Mojito",
    category: "elixirs",
    price: 220,
    tag: "Refreshing",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=700&q=80",
    desc: "Muddled garden mint, raw cane syrup, fresh cucumber ribbons, and crushed ice."
  },
  {
    id: 6,
    name: "Golden Turmeric Elixir",
    category: "elixirs",
    price: 240,
    tag: "Immunity",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80",
    desc: "Warm spiced almond milk blended with heirloom turmeric, ginger, and wild honey."
  },
  {
    id: 7,
    name: "Honey Fern Croissant",
    category: "bakery",
    price: 190,
    tag: "Fresh Baked",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
    desc: "Flaky laminated French butter croissant glazed with rosemary-infused blossom honey."
  },
  {
    id: 8,
    name: "Pistachio Rose Tart",
    category: "bakery",
    price: 280,
    tag: "Chef Special",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80",
    desc: "Crisp almond shortcrust filled with roasted pistachio ganache and dried rose petals."
  },
  {
    id: 9,
    name: "Smoked Avocado Sourdough",
    category: "bakery",
    price: 340,
    tag: "Artisan",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=700&q=80",
    desc: "Naturally leavened country toast with smashed avocado, microgreens, and chili oil."
  }
];

let cart = [];

// 2. RENDER MENU
const menuGrid = document.getElementById("menu-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderMenu(filter = "all") {
  menuGrid.innerHTML = "";
  const filtered = filter === "all" ? menuItems : menuItems.filter(i => i.category === filter);

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "menu-card tilt-card";
    card.setAttribute("data-tilt", "");
    card.setAttribute("data-max", "15");

    card.innerHTML = `
      <div class="glare"></div>
      <div class="dish-img-wrap">
        <img src="${item.image}" alt="${item.name}" class="dish-img" loading="lazy" />
        <span class="menu-tag">${item.tag}</span>
      </div>
      <div class="menu-body">
        <div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-card-footer">
          <span class="price">₹${item.price}</span>
          <button class="add-btn" data-id="${item.id}">+ Add to Order</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  bindTiltEffects();
  document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.id));
    });
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.filter);
  });
});

// 3. CART & ORDERING
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsEl = document.getElementById("cart-items");
const cartBadge = document.getElementById("cart-badge");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTax = document.getElementById("cart-tax");
const cartTotal = document.getElementById("cart-total");
const toast = document.getElementById("toast");

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.getElementById("cart-toggle").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  showToast(`Added ${item.name} ✨`);
}

function changeQty(id, delta) {
  const existing = cart.find(c => c.id === id);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  cartBadge.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Your sanctuary tray is empty. Tap any item to add it.</p>`;
    cartSubtotal.textContent = "₹0";
    cartTax.textContent = "₹0";
    cartTotal.textContent = "₹0";
    return;
  }

  cartItemsEl.innerHTML = "";
  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>₹${item.price * item.qty}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  cartSubtotal.textContent = `₹${subtotal}`;
  cartTax.textContent = `₹${tax}`;
  cartTotal.textContent = `₹${total}`;
}

// Place Order
const orderModal = document.getElementById("order-modal");
const orderSummaryText = document.getElementById("order-summary-text");
const waOrderLink = document.getElementById("wa-order-link");

document.getElementById("place-order-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Add at least one item first!");
    return;
  }
  const name = document.getElementById("order-name").value.trim() || "Guest";
  const type = document.getElementById("order-type").value;
  const note = document.getElementById("order-note").value.trim();
  const total = cartTotal.textContent;
  const orderId = "VRD-" + Math.floor(1000 + Math.random() * 9000);

  const itemsList = cart.map(i => `${i.qty}x ${i.name} (₹${i.price * i.qty})`).join(", ");
  const waMsg = encodeURIComponent(
    `Hello VERDA Café! New Order ${orderId}\nName: ${name}\nType: ${type}\nItems: ${itemsList}\nTotal: ${total}${note ? `\nNote: ${note}` : ""}`
  );
  waOrderLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;

  orderSummaryText.textContent = `Thank you, ${name}! Your ${type} order (${orderId}) totaling ${total} is ready. You can also send it directly on WhatsApp below.`;
  closeCart();
  orderModal.classList.add("open");
  cart = [];
  updateCartUI();
});

document.getElementById("modal-close-btn").addEventListener("click", () => {
  orderModal.classList.remove("open");
});

// Contact Form
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("contact-status");
  status.textContent = "🌿 Message received! Our sanctuary host will reach out shortly.";
  e.target.reset();
});

// 4. CINEMATIC 3D TILT MOTION ON MOUSE / TOUCH
function bindTiltEffects() {
  const cards = document.querySelectorAll("[data-tilt]");

  cards.forEach(card => {
    const maxTilt = Number(card.dataset.max) || 14;
    const glare = card.querySelector(".glare");

    function handleMove(clientX, clientY) {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const percentX = x / rect.width;
      const percentY = y / rect.height;

      const rotateY = (percentX - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - percentY) * maxTilt * 2;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.025, 1.025, 1.025)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${percentX * 100}% ${percentY * 100}%, rgba(0, 255, 163, 0.28), transparent 62%)`;
      }
    }

    function resetTilt() {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }

    card.onmousemove = (e) => handleMove(e.clientX, e.clientY);
    card.onmouseleave = resetTilt;

    card.ontouchmove = (e) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    card.ontouchend = resetTilt;
  });
}

// 5. THREE.JS — 3D NEON NATURE BACKGROUND
(function initNeonNature3D() {
  const canvas = document.getElementById("bg-canvas");
  if (!window.THREE || !canvas) return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030a08, 0.028);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 150);
  camera.position.set(0, 2.5, 22);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Neon Lights
  const ambientLight = new THREE.AmbientLight(0x0b3b2c, 1.4);
  scene.add(ambientLight);

  const emeraldLight = new THREE.PointLight(0x00ffa3, 3.5, 65);
  emeraldLight.position.set(-12, 10, 10);
  scene.add(emeraldLight);

  const cyanLight = new THREE.PointLight(0x00e5ff, 3.0, 65);
  cyanLight.position.set(14, -4, 8);
  scene.add(cyanLight);

  // Floating Bioluminescent Flora Leaves / Petals
  const floraGroup = new THREE.Group();
  scene.add(floraGroup);

  const leafGeo = new THREE.OctahedronGeometry(0.42, 0);
  leafGeo.scale(1.8, 0.25, 0.8);

  const neonColors = [0x00ffa3, 0x00e5ff, 0xa6ff00, 0x16ffbd];
  const leaves = [];

  for (let i = 0; i < 65; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: neonColors[i % neonColors.length],
      emissive: neonColors[i % neonColors.length],
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.3,
      transparent: true,
      opacity: 0.82
    });
    const mesh = new THREE.Mesh(leafGeo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 46,
      (Math.random() - 0.5) * 28,
      (Math.random() - 0.5) * 32 - 4
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    const scale = 0.6 + Math.random() * 1.4;
    mesh.scale.setScalar(scale);

    floraGroup.add(mesh);
    leaves.push({
      mesh,
      baseY: mesh.position.y,
      speed: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015
    });
  }

  // Glowing Nature Fireflies / Spores
  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const c = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 55;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 35;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 45 - 2;

    c.setHex(neonColors[Math.floor(Math.random() * neonColors.length)]);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.24,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Subtle Neon Forest Floor Waves
  const terrainGeo = new THREE.PlaneGeometry(80, 60, 36, 28);
  terrainGeo.rotateX(-Math.PI / 2);
  const terrainMat = new THREE.MeshBasicMaterial({
    color: 0x00ffa3,
    wireframe: true,
    transparent: true,
    opacity: 0.14
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.position.y = -10.5;
  scene.add(terrain);

  // Camera Parallax on Mouse & Touch
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) {
      targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
    }
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    camera.position.x += (targetX * 3.8 - camera.position.x) * 0.04;
    camera.position.y += (-targetY * 2.2 + 2.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, -4);

    leaves.forEach(item => {
      item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * 0.85;
      item.mesh.rotation.x += item.rotSpeed;
      item.mesh.rotation.y += item.rotSpeed * 1.2;
    });

    particles.rotation.y = t * 0.025;
    particles.position.y = Math.sin(t * 0.2) * 0.8;

    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      posAttr.setY(i, Math.sin(x * 0.14 + t * 0.8) * 0.9 + Math.cos(z * 0.16 + t * 0.6) * 0.7);
    }
    posAttr.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
})();

// Initialize Menu & Tilt
renderMenu("all");
bindTiltEffects();
