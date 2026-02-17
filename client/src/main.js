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
  { id: "demo1", title: "Mountain Bike", description: "A sturdy mountain bike, perfect for trails. 21 speeds.", price: 25, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1576435728678-be95e39e565c?w=400", ownerContact: "alex@example.com", ownerName: "Alex", available: true },
  { id: "demo2", title: "Camping Tent (4 Person)", description: "Spacious tent for weekend getaways. Waterproof and easy to set up.", price: 15, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400", ownerContact: "sarah@example.com", ownerName: "Sarah", available: true },
  { id: "demo3", title: "Projector", description: "HD Projector for movie nights. Comes with HDMI cable.", price: 30, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1517604931442-710c8e052967?w=400", ownerContact: "mike@example.com", ownerName: "Mike", available: true },
  { id: "demo4", title: "Power Drill Set", description: "Cordless drill with various bits. Great for DIY projects.", price: 10, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400", ownerContact: "lisa@example.com", ownerName: "Lisa", available: true },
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
