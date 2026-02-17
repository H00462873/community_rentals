// ============================================
// app.js - Home page logic
// Handles items display, search, and filters
// ============================================

// -- Demo items (25 items, 5 per category) --
var demoItems = [
  // --- Tools ---
  { id: "t1", title: "Power Drill Set", description: "Cordless drill with 20 different bits. Perfect for DIY home projects.", price: 10, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400", ownerContact: "ali@example.com", ownerName: "Ali", available: true },
  { id: "t2", title: "Pressure Washer", description: "High-pressure washer for cleaning cars, driveways, and outdoor areas.", price: 35, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1621274147744-cfb5694bb233?w=400", ownerContact: "omar@example.com", ownerName: "Omar", available: true },
  { id: "t3", title: "Circular Saw", description: "Electric circular saw for cutting wood. Comes with safety goggles.", price: 20, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1426927308491-6380b6a9936f?w=400", ownerContact: "khalid@example.com", ownerName: "Khalid", available: true },
  { id: "t4", title: "Ladder (6 ft)", description: "Sturdy aluminum ladder. Great for painting walls or fixing lights.", price: 8, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400", ownerContact: "fahad@example.com", ownerName: "Fahad", available: true },
  { id: "t5", title: "Toolbox Complete Set", description: "Full toolbox with hammer, screwdrivers, pliers, wrench set and more.", price: 12, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1586864387789-628af9feed72?w=400", ownerContact: "nasser@example.com", ownerName: "Nasser", available: true },

  // --- Electronics ---
  { id: "e1", title: "HD Projector", description: "1080p projector for movie nights or presentations. Comes with HDMI cable.", price: 30, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400", ownerContact: "sara@example.com", ownerName: "Sara", available: true },
  { id: "e2", title: "Bluetooth Speaker", description: "Portable waterproof speaker with deep bass. Battery lasts 12 hours.", price: 15, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400", ownerContact: "layla@example.com", ownerName: "Layla", available: true },
  { id: "e3", title: "DSLR Camera", description: "DSLR camera with 18-55mm lens. Perfect for events and photography.", price: 50, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400", ownerContact: "ahmed@example.com", ownerName: "Ahmed", available: true },
  { id: "e4", title: "Drone with Camera", description: "Quadcopter drone with 4K camera. Easy to fly with remote controller.", price: 60, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400", ownerContact: "youssef@example.com", ownerName: "Youssef", available: true },
  { id: "e5", title: "PlayStation 5", description: "PS5 console with two controllers. Great for weekend gaming sessions.", price: 40, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400", ownerContact: "hamad@example.com", ownerName: "Hamad", available: true },

  // --- Camping ---
  { id: "c1", title: "Camping Tent (4 Person)", description: "Spacious waterproof tent for weekend getaways. Easy 5-minute setup.", price: 15, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400", ownerContact: "maryam@example.com", ownerName: "Maryam", available: true },
  { id: "c2", title: "Mountain Bike", description: "Sturdy 21-speed mountain bike, perfect for desert and trail rides.", price: 25, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400", ownerContact: "rashid@example.com", ownerName: "Rashid", available: true },
  { id: "c3", title: "Portable BBQ Grill", description: "Charcoal grill that folds flat for transport. Feeds up to 8 people.", price: 18, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400", ownerContact: "tariq@example.com", ownerName: "Tariq", available: true },
  { id: "c4", title: "Sleeping Bag (2 pack)", description: "Two warm sleeping bags rated for cool desert nights. Compact roll-up.", price: 10, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?w=400", ownerContact: "fatima@example.com", ownerName: "Fatima", available: true },
  { id: "c5", title: "Cooler Box (50L)", description: "Large insulated cooler keeps ice for 3 days. Wheels for easy moving.", price: 12, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400", ownerContact: "salma@example.com", ownerName: "Salma", available: true },

  // --- Party ---
  { id: "p1", title: "Party Lights (LED String)", description: "20 meters of warm white LED lights. USB powered, indoor or outdoor.", price: 8, category: "Party", imageUrl: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=400", ownerContact: "dana@example.com", ownerName: "Dana", available: true },
  { id: "p2", title: "Karaoke Machine", description: "Wireless karaoke system with two microphones and built-in speaker.", price: 25, category: "Party", imageUrl: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400", ownerContact: "huda@example.com", ownerName: "Huda", available: true },
  { id: "p3", title: "Inflatable Bounce House", description: "Kids bounce castle with slide. Electric pump included. Ages 3-10.", price: 70, category: "Party", imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400", ownerContact: "noura@example.com", ownerName: "Noura", available: true },
  { id: "p4", title: "Folding Tables (Set of 3)", description: "Three 6-foot folding tables for parties, buffets, or gatherings.", price: 15, category: "Party", imageUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400", ownerContact: "saeed@example.com", ownerName: "Saeed", available: true },
  { id: "p5", title: "Photo Booth Kit", description: "Props, backdrop, and ring light for a fun DIY photo booth at events.", price: 20, category: "Party", imageUrl: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=400", ownerContact: "reem@example.com", ownerName: "Reem", available: true },

  // --- Misc ---
  { id: "m1", title: "Sewing Machine", description: "Portable electric sewing machine. Great for alterations and crafts.", price: 10, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400", ownerContact: "aisha@example.com", ownerName: "Aisha", available: true },
  { id: "m2", title: "Baby Stroller", description: "Lightweight foldable stroller. Clean and in excellent condition.", price: 8, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400", ownerContact: "mariam@example.com", ownerName: "Mariam", available: true },
  { id: "m3", title: "Carpet Cleaner Machine", description: "Deep clean carpets and upholstery. Easy to use with cleaning solution.", price: 22, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400", ownerContact: "hassan@example.com", ownerName: "Hassan", available: true },
  { id: "m4", title: "Stand-Up Paddleboard", description: "Inflatable SUP board with pump, paddle, and carry bag.", price: 30, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400", ownerContact: "zayed@example.com", ownerName: "Zayed", available: true },
  { id: "m5", title: "Telescope", description: "Beginner-friendly telescope for stargazing. Tripod included.", price: 15, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?w=400", ownerContact: "amna@example.com", ownerName: "Amna", available: true },
];

// -- Current filter --
var chosenCategory = "All";

// -- Show items on the home page --
function renderItems() {
  var grid = document.getElementById("items-grid");
  if (!grid) return;

  var searchText = (document.getElementById("search-box") ? document.getElementById("search-box").value : "").toLowerCase();

  // Filter items
  var filtered = demoItems.filter(function (item) {
    var matchCategory = (chosenCategory === "All") || (item.category === chosenCategory);
    var matchSearch = item.title.toLowerCase().indexOf(searchText) !== -1 ||
                      item.description.toLowerCase().indexOf(searchText) !== -1;
    return matchCategory && matchSearch;
  });

  // Empty state
  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-text" data-testid="text-empty">No items found. Try a different search or category.</p>';
    return;
  }

  // Build cards
  var html = "";
  for (var i = 0; i < filtered.length; i++) {
    var item = filtered[i];
    html += '<div class="item-card" data-testid="card-item-' + item.id + '" onclick="openDetail(\'' + item.id + '\')">';
    html += '  <img src="' + item.imageUrl + '" alt="' + item.title + '" onerror="this.src=\'https://placehold.co/400x200?text=No+Image\'" />';
    html += '  <div class="item-card-body">';
    html += '    <h3 data-testid="text-item-title-' + item.id + '">' + item.title + '</h3>';
    html += '    <div class="item-card-row">';
    html += '      <span class="item-price" data-testid="text-item-price-' + item.id + '">' + item.price + ' AED/day</span>';
    html += '      <span class="badge" data-testid="badge-item-category-' + item.id + '">' + item.category + '</span>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';
  }
  grid.innerHTML = html;
}

// -- Open item detail --
function openDetail(itemId) {
  var item = null;
  for (var i = 0; i < demoItems.length; i++) {
    if (demoItems[i].id === itemId) { item = demoItems[i]; break; }
  }
  if (!item) return;

  // Hide home, show detail
  document.getElementById("page-home").style.display = "none";
  document.getElementById("page-detail").style.display = "block";
  document.getElementById("page-add").style.display = "none";

  document.getElementById("detail-img").src = item.imageUrl;
  document.getElementById("detail-img").alt = item.title;
  document.getElementById("detail-title").textContent = item.title;
  document.getElementById("detail-desc").textContent = item.description;
  document.getElementById("detail-price").textContent = item.price;
  document.getElementById("detail-category").textContent = item.category;
  document.getElementById("detail-contact").textContent = item.ownerContact;
  document.getElementById("detail-status").textContent = item.available ? "Available" : "Rented Out";
}

// -- Go back to home --
function goHome() {
  document.getElementById("page-home").style.display = "block";
  document.getElementById("page-detail").style.display = "none";
  document.getElementById("page-add").style.display = "none";
}

// -- Show the "add item" section --
function showAddForm() {
  if (!isLoggedIn()) {
    alert("Please sign in first to list an item.");
    return;
  }
  document.getElementById("page-home").style.display = "none";
  document.getElementById("page-detail").style.display = "none";
  document.getElementById("page-add").style.display = "block";
}

// -- Pick a category filter --
function pickCategory(cat, btn) {
  chosenCategory = cat;
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) { buttons[i].classList.remove("active"); }
  btn.classList.add("active");
  renderItems();
}

// -- Search input handler --
function filterItems() {
  renderItems();
}

// -- Submit new item form --
function submitItem(event) {
  event.preventDefault();
  var msgEl = document.getElementById("form-msg");
  var submitBtn = document.getElementById("btn-submit");

  if (!isLoggedIn()) {
    msgEl.textContent = "Please sign in first.";
    msgEl.className = "form-msg error";
    return;
  }

  // Get values
  var title = document.getElementById("inp-title").value.trim();
  var description = document.getElementById("inp-desc").value.trim();
  var price = parseInt(document.getElementById("inp-price").value, 10);
  var category = document.getElementById("inp-category").value;
  var imageUrl = document.getElementById("inp-image").value.trim();
  var ownerContact = document.getElementById("inp-contact").value.trim();

  if (!title || !description || !price || !category || !imageUrl || !ownerContact) {
    msgEl.textContent = "Please fill in all fields.";
    msgEl.className = "form-msg error";
    return;
  }

  // Add to demo items list (only for this session)
  var newItem = {
    id: "new-" + Date.now(),
    title: title,
    description: description,
    price: price,
    category: category,
    imageUrl: imageUrl,
    ownerContact: ownerContact,
    ownerName: getName(),
    available: true,
  };
  demoItems.unshift(newItem);

  msgEl.textContent = "Item added successfully!";
  msgEl.className = "form-msg success";
  document.getElementById("add-form").reset();

  // Go back to home after a short moment
  setTimeout(function () {
    goHome();
    renderItems();
    msgEl.textContent = "";
  }, 1200);
}

// -- Start the page --
document.addEventListener("DOMContentLoaded", function () {
  updateNavbar();
  renderItems();
});
