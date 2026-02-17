// ============================================
// main.js - Community Rentals App
// Uses Firebase Auth (Google) + Firestore
// All prices in AED
// ============================================

// --- Firebase imports ---
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

// --- Firebase config (reads from Vite env vars) ---
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// --- Check if Firebase is configured ---
const firebaseReady =
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.appId;

// --- Start Firebase (only if configured) ---
let app, auth, db, provider;

if (firebaseReady) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  provider = new GoogleAuthProvider();
} else {
  console.warn("Firebase not configured. Please add your Firebase secrets (VITE_FIREBASE_API_KEY, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_APP_ID).");
}

// --- Demo items (shown when Firebase is not configured) ---
const demoItems = [
  // --- Tools (5 items) ---
  { id: "t1", title: "Power Drill Set", description: "Cordless drill with 20 different bits. Perfect for DIY home projects.", price: 10, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400", ownerContact: "ali@example.com", ownerName: "Ali", available: true },
  { id: "t2", title: "Pressure Washer", description: "High-pressure washer for cleaning cars, driveways, and outdoor areas.", price: 35, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400", ownerContact: "omar@example.com", ownerName: "Omar", available: true },
  { id: "t3", title: "Circular Saw", description: "Electric circular saw for cutting wood. Comes with safety goggles.", price: 20, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400", ownerContact: "khalid@example.com", ownerName: "Khalid", available: true },
  { id: "t4", title: "Ladder (6 ft)", description: "Sturdy aluminum ladder. Great for painting walls or fixing lights.", price: 8, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400", ownerContact: "fahad@example.com", ownerName: "Fahad", available: true },
  { id: "t5", title: "Toolbox Complete Set", description: "Full toolbox with hammer, screwdrivers, pliers, wrench set and more.", price: 12, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=400", ownerContact: "nasser@example.com", ownerName: "Nasser", available: true },

  // --- Electronics (5 items) ---
  { id: "e1", title: "HD Projector", description: "1080p projector for movie nights or presentations. Comes with HDMI cable.", price: 30, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400", ownerContact: "sara@example.com", ownerName: "Sara", available: true },
  { id: "e2", title: "Bluetooth Speaker (JBL)", description: "Portable waterproof speaker with deep bass. Battery lasts 12 hours.", price: 15, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400", ownerContact: "layla@example.com", ownerName: "Layla", available: true },
  { id: "e3", title: "DSLR Camera (Canon)", description: "Canon DSLR with 18-55mm lens. Perfect for events and photography.", price: 50, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400", ownerContact: "ahmed@example.com", ownerName: "Ahmed", available: true },
  { id: "e4", title: "Drone with Camera", description: "Quadcopter drone with 4K camera. Easy to fly with remote controller.", price: 60, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=400", ownerContact: "youssef@example.com", ownerName: "Youssef", available: true },
  { id: "e5", title: "PlayStation 5", description: "PS5 console with two controllers. Great for weekend gaming sessions.", price: 40, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400", ownerContact: "hamad@example.com", ownerName: "Hamad", available: true },

  // --- Camping (5 items) ---
  { id: "c1", title: "Camping Tent (4 Person)", description: "Spacious waterproof tent for weekend getaways. Easy 5-minute setup.", price: 15, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400", ownerContact: "maryam@example.com", ownerName: "Maryam", available: true },
  { id: "c2", title: "Mountain Bike", description: "Sturdy 21-speed mountain bike, perfect for desert and trail rides.", price: 25, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400", ownerContact: "rashid@example.com", ownerName: "Rashid", available: true },
  { id: "c3", title: "Portable BBQ Grill", description: "Charcoal grill that folds flat for transport. Feeds up to 8 people.", price: 18, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400", ownerContact: "tariq@example.com", ownerName: "Tariq", available: true },
  { id: "c4", title: "Sleeping Bag (2 pack)", description: "Two warm sleeping bags rated for cool desert nights. Compact roll-up.", price: 10, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?w=400", ownerContact: "fatima@example.com", ownerName: "Fatima", available: true },
  { id: "c5", title: "Cooler Box (50L)", description: "Large insulated cooler keeps ice for 3 days. Wheels for easy moving.", price: 12, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400", ownerContact: "salma@example.com", ownerName: "Salma", available: true },

  // --- Party (5 items) ---
  { id: "p1", title: "Party Lights (LED String)", description: "20 meters of warm white LED lights. USB powered, indoor or outdoor.", price: 8, category: "Party", imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400", ownerContact: "dana@example.com", ownerName: "Dana", available: true },
  { id: "p2", title: "Karaoke Machine", description: "Wireless karaoke system with two microphones and built-in speaker.", price: 25, category: "Party", imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400", ownerContact: "huda@example.com", ownerName: "Huda", available: true },
  { id: "p3", title: "Inflatable Bounce House", description: "Kids bounce castle with slide. Electric pump included. Ages 3-10.", price: 70, category: "Party", imageUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400", ownerContact: "noura@example.com", ownerName: "Noura", available: true },
  { id: "p4", title: "Folding Tables (Set of 3)", description: "Three 6-foot folding tables for parties, buffets, or gatherings.", price: 15, category: "Party", imageUrl: "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=400", ownerContact: "saeed@example.com", ownerName: "Saeed", available: true },
  { id: "p5", title: "Photo Booth Kit", description: "Props, backdrop, and ring light for a fun DIY photo booth at events.", price: 20, category: "Party", imageUrl: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=400", ownerContact: "reem@example.com", ownerName: "Reem", available: true },

  // --- Misc (5 items) ---
  { id: "m1", title: "Sewing Machine", description: "Portable electric sewing machine. Great for alterations and crafts.", price: 10, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400", ownerContact: "aisha@example.com", ownerName: "Aisha", available: true },
  { id: "m2", title: "Baby Stroller", description: "Lightweight foldable stroller. Clean and in excellent condition.", price: 8, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400", ownerContact: "mariam@example.com", ownerName: "Mariam", available: true },
  { id: "m3", title: "Carpet Cleaner Machine", description: "Deep clean carpets and upholstery. Easy to use with cleaning solution.", price: 22, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400", ownerContact: "hassan@example.com", ownerName: "Hassan", available: true },
  { id: "m4", title: "Stand-Up Paddleboard", description: "Inflatable SUP board with pump, paddle, and carry bag.", price: 30, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400", ownerContact: "zayed@example.com", ownerName: "Zayed", available: true },
  { id: "m5", title: "Telescope", description: "Beginner-friendly telescope for stargazing. Tripod included.", price: 15, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?w=400", ownerContact: "amna@example.com", ownerName: "Amna", available: true },
];

// --- Global state ---
let currentUser = null;      // the logged-in user (or null)
let allItems = [];           // all rental items from Firestore
let chosenCategory = "All";  // current filter

// ============================================
// AUTH FUNCTIONS
// ============================================

// Sign in with Google popup
window.loginWithGoogle = async function () {
  if (!firebaseReady) {
    alert("Firebase is not configured yet. Please add your Firebase secrets.");
    return;
  }
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    console.error("Login error:", err.message);
    alert("Could not sign in. Please try again.");
  }
};

// Sign out
window.logoutUser = async function () {
  if (!firebaseReady) return;
  try {
    await signOut(auth);
  } catch (err) {
    console.error("Logout error:", err.message);
  }
};

// Listen for auth changes (login / logout)
if (firebaseReady) {
  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    updateNavbar();
  });
}

// Show or hide buttons based on login
function updateNavbar() {
  const btnLogin = document.getElementById("btn-login");
  const btnAdd = document.getElementById("btn-add");
  const btnMyItems = document.getElementById("btn-my-items");
  const userInfo = document.getElementById("user-info");
  const userName = document.getElementById("user-name");

  if (currentUser) {
    // user is logged in
    btnLogin.style.display = "none";
    btnAdd.style.display = "inline-block";
    btnMyItems.style.display = "inline-block";
    userInfo.style.display = "flex";
    userName.textContent = currentUser.displayName || "User";
  } else {
    // user is logged out
    btnLogin.style.display = "inline-block";
    btnAdd.style.display = "none";
    btnMyItems.style.display = "none";
    userInfo.style.display = "none";
  }
}

// ============================================
// FIRESTORE FUNCTIONS
// ============================================

// Load all items from Firestore (or use demo data)
async function loadItems() {
  if (!firebaseReady) {
    allItems = demoItems;
    renderItems();
    return;
  }
  try {
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    allItems = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error("Error loading items:", err.message);
    allItems = [];
  }
  renderItems();
}

// Add a new item to Firestore
async function addItem(itemData) {
  await addDoc(collection(db, "items"), {
    ...itemData,
    available: true,
    ownerId: currentUser.uid,
    ownerName: currentUser.displayName || "Anonymous",
    createdAt: serverTimestamp(),
  });
}

// Delete an item from Firestore
async function removeItem(itemId) {
  await deleteDoc(doc(db, "items", itemId));
}

// ============================================
// RENDER FUNCTIONS
// ============================================

// Show items on the home page grid
function renderItems() {
  const grid = document.getElementById("items-grid");
  if (!grid) return;

  // Filter by search text
  const searchText = (document.getElementById("search-box")?.value || "").toLowerCase();

  // Filter items
  let filtered = allItems.filter((item) => {
    const matchCategory = chosenCategory === "All" || item.category === chosenCategory;
    const matchSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText);
    return matchCategory && matchSearch;
  });

  // Empty state
  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty-text" data-testid="text-empty">No items found. Try a different search or category.</p>`;
    return;
  }

  // Build cards
  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="item-card" data-testid="card-item-${item.id}" onclick="openDetail('${item.id}')">
        <img src="${item.imageUrl}" alt="${item.title}" onerror="this.src='https://placehold.co/400x200?text=No+Image'" />
        <div class="item-card-body">
          <h3 data-testid="text-item-title-${item.id}">${item.title}</h3>
          <div class="item-card-row">
            <span class="item-price" data-testid="text-item-price-${item.id}">${item.price} AED/day</span>
            <span class="badge" data-testid="badge-item-category-${item.id}">${item.category}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Show my items only
function renderMyItems() {
  const grid = document.getElementById("my-items-grid");
  if (!grid || !currentUser) return;

  const myItems = allItems.filter((item) => item.ownerId === currentUser.uid);

  if (myItems.length === 0) {
    grid.innerHTML = `<p class="empty-text" data-testid="text-no-my-items">You haven't listed any items yet.</p>`;
    return;
  }

  grid.innerHTML = myItems
    .map(
      (item) => `
      <div class="item-card" data-testid="card-my-item-${item.id}">
        <img src="${item.imageUrl}" alt="${item.title}" onerror="this.src='https://placehold.co/400x200?text=No+Image'" />
        <div class="item-card-body">
          <h3>${item.title}</h3>
          <div class="item-card-row">
            <span class="item-price">${item.price} AED/day</span>
            <span class="badge">${item.category}</span>
          </div>
          <div class="my-item-actions">
            <button class="btn btn-danger-outline btn-sm" data-testid="button-delete-${item.id}" onclick="deleteMyItem('${item.id}')">Delete</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// ============================================
// PAGE NAVIGATION
// ============================================

// Show one page, hide the others
window.showPage = function (pageName) {
  // Hide all pages
  document.querySelectorAll(".page").forEach((p) => (p.style.display = "none"));

  if (pageName === "home") {
    document.getElementById("page-home").style.display = "block";
    loadItems();
  } else if (pageName === "detail") {
    document.getElementById("page-detail").style.display = "block";
  } else if (pageName === "add") {
    if (!currentUser) {
      alert("Please sign in first to list an item.");
      return;
    }
    document.getElementById("page-add").style.display = "block";
  } else if (pageName === "my-items") {
    if (!currentUser) {
      alert("Please sign in first.");
      return;
    }
    document.getElementById("page-my-items").style.display = "block";
    loadItems().then(() => renderMyItems());
  }
};

// Open item detail
window.openDetail = function (itemId) {
  const item = allItems.find((i) => i.id === itemId);
  if (!item) return;

  document.getElementById("detail-img").src = item.imageUrl;
  document.getElementById("detail-img").alt = item.title;
  document.getElementById("detail-title").textContent = item.title;
  document.getElementById("detail-desc").textContent = item.description;
  document.getElementById("detail-price").textContent = item.price;
  document.getElementById("detail-category").textContent = item.category;
  document.getElementById("detail-contact").textContent = item.ownerContact || item.ownerName;
  document.getElementById("detail-status").textContent = item.available ? "Available" : "Rented Out";

  showPage("detail");
};

// ============================================
// FILTER + SEARCH
// ============================================

// Pick a category filter
window.pickCategory = function (cat, btn) {
  chosenCategory = cat;
  // Update active button style
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderItems();
};

// Called when typing in search box
window.filterItems = function () {
  renderItems();
};

// ============================================
// FORM SUBMIT
// ============================================

window.submitItem = async function (event) {
  event.preventDefault();
  const msgEl = document.getElementById("form-msg");
  const submitBtn = document.getElementById("btn-submit");

  if (!currentUser) {
    msgEl.textContent = "Please sign in first.";
    msgEl.className = "form-msg error";
    return;
  }

  // Get values from form
  const title = document.getElementById("inp-title").value.trim();
  const description = document.getElementById("inp-desc").value.trim();
  const price = parseInt(document.getElementById("inp-price").value, 10);
  const category = document.getElementById("inp-category").value;
  const imageUrl = document.getElementById("inp-image").value.trim();
  const ownerContact = document.getElementById("inp-contact").value.trim();

  // Simple check
  if (!title || !description || !price || !category || !imageUrl || !ownerContact) {
    msgEl.textContent = "Please fill in all fields.";
    msgEl.className = "form-msg error";
    return;
  }

  try {
    submitBtn.disabled = true;
    submitBtn.textContent = "Adding...";

    await addItem({ title, description, price, category, imageUrl, ownerContact });

    msgEl.textContent = "Item added successfully!";
    msgEl.className = "form-msg success";
    document.getElementById("add-form").reset();

    // Go back to home after a short moment
    setTimeout(() => {
      showPage("home");
      msgEl.textContent = "";
    }, 1200);
  } catch (err) {
    console.error("Error adding item:", err.message);
    msgEl.textContent = "Something went wrong. Please try again.";
    msgEl.className = "form-msg error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Add Item";
  }
};

// ============================================
// DELETE MY ITEM
// ============================================

window.deleteMyItem = async function (itemId) {
  if (!confirm("Are you sure you want to delete this item?")) return;
  try {
    await removeItem(itemId);
    await loadItems();
    renderMyItems();
  } catch (err) {
    console.error("Delete error:", err.message);
    alert("Could not delete the item.");
  }
};

// ============================================
// START THE APP
// ============================================
loadItems();
