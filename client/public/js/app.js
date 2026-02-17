// ============================================
// app.js - Home page logic
// Handles items display, search, filters, cart
// ============================================

// -- Demo items (25 items, 5 per category) --
var demoItems = [
  // --- Tools ---
  { id: "t1", title: "Power Drill Set", description: "Cordless drill with 20 different bits. Perfect for DIY home projects.", price: 10, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400", ownerContact: "ali@example.com", ownerName: "Ali", available: true, itemValue: 200 },
  { id: "t2", title: "Pressure Washer", description: "High-pressure washer for cleaning cars, driveways, and outdoor areas.", price: 35, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1621274147744-cfb5694bb233?w=400", ownerContact: "omar@example.com", ownerName: "Omar", available: true, itemValue: 800 },
  { id: "t3", title: "Circular Saw", description: "Electric circular saw for cutting wood. Comes with safety goggles.", price: 20, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1426927308491-6380b6a9936f?w=400", ownerContact: "khalid@example.com", ownerName: "Khalid", available: true, itemValue: 350 },
  { id: "t4", title: "Ladder (6 ft)", description: "Sturdy aluminum ladder. Great for painting walls or fixing lights.", price: 8, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400", ownerContact: "fahad@example.com", ownerName: "Fahad", available: true, itemValue: 150 },
  { id: "t5", title: "Toolbox Complete Set", description: "Full toolbox with hammer, screwdrivers, pliers, wrench set and more.", price: 12, category: "Tools", imageUrl: "https://images.unsplash.com/photo-1586864387789-628af9feed72?w=400", ownerContact: "nasser@example.com", ownerName: "Nasser", available: true, itemValue: 280 },

  // --- Electronics ---
  { id: "e1", title: "HD Projector", description: "1080p projector for movie nights or presentations. Comes with HDMI cable.", price: 30, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400", ownerContact: "sara@example.com", ownerName: "Sara", available: true, itemValue: 1200 },
  { id: "e2", title: "Bluetooth Speaker", description: "Portable waterproof speaker with deep bass. Battery lasts 12 hours.", price: 15, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400", ownerContact: "layla@example.com", ownerName: "Layla", available: true, itemValue: 400 },
  { id: "e3", title: "DSLR Camera", description: "DSLR camera with 18-55mm lens. Perfect for events and photography.", price: 50, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400", ownerContact: "ahmed@example.com", ownerName: "Ahmed", available: true, itemValue: 3500 },
  { id: "e4", title: "Drone with Camera", description: "Quadcopter drone with 4K camera. Easy to fly with remote controller.", price: 60, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400", ownerContact: "youssef@example.com", ownerName: "Youssef", available: true, itemValue: 2500 },
  { id: "e5", title: "PlayStation 5", description: "PS5 console with two controllers. Great for weekend gaming sessions.", price: 40, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400", ownerContact: "hamad@example.com", ownerName: "Hamad", available: true, itemValue: 2000 },

  // --- Camping ---
  { id: "c1", title: "Camping Tent (4 Person)", description: "Spacious waterproof tent for weekend getaways. Easy 5-minute setup.", price: 15, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400", ownerContact: "maryam@example.com", ownerName: "Maryam", available: true, itemValue: 500 },
  { id: "c2", title: "Mountain Bike", description: "Sturdy 21-speed mountain bike, perfect for desert and trail rides.", price: 25, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400", ownerContact: "rashid@example.com", ownerName: "Rashid", available: true, itemValue: 1500 },
  { id: "c3", title: "Portable BBQ Grill", description: "Charcoal grill that folds flat for transport. Feeds up to 8 people.", price: 18, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400", ownerContact: "tariq@example.com", ownerName: "Tariq", available: true, itemValue: 250 },
  { id: "c4", title: "Sleeping Bag (2 pack)", description: "Two warm sleeping bags rated for cool desert nights. Compact roll-up.", price: 10, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?w=400", ownerContact: "fatima@example.com", ownerName: "Fatima", available: true, itemValue: 180 },
  { id: "c5", title: "Cooler Box (50L)", description: "Large insulated cooler keeps ice for 3 days. Wheels for easy moving.", price: 12, category: "Camping", imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=400", ownerContact: "salma@example.com", ownerName: "Salma", available: true, itemValue: 200 },

  // --- Party ---
  { id: "p1", title: "Party Lights (LED String)", description: "20 meters of warm white LED lights. USB powered, indoor or outdoor.", price: 8, category: "Party", imageUrl: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=400", ownerContact: "dana@example.com", ownerName: "Dana", available: true, itemValue: 80 },
  { id: "p2", title: "Karaoke Machine", description: "Wireless karaoke system with two microphones and built-in speaker.", price: 25, category: "Party", imageUrl: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400", ownerContact: "huda@example.com", ownerName: "Huda", available: true, itemValue: 600 },
  { id: "p3", title: "Inflatable Bounce House", description: "Kids bounce castle with slide. Electric pump included. Ages 3-10.", price: 70, category: "Party", imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400", ownerContact: "noura@example.com", ownerName: "Noura", available: true, itemValue: 1500 },
  { id: "p4", title: "Folding Tables (Set of 3)", description: "Three 6-foot folding tables for parties, buffets, or gatherings.", price: 15, category: "Party", imageUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400", ownerContact: "saeed@example.com", ownerName: "Saeed", available: true, itemValue: 300 },
  { id: "p5", title: "Photo Booth Kit", description: "Props, backdrop, and ring light for a fun DIY photo booth at events.", price: 20, category: "Party", imageUrl: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=400", ownerContact: "reem@example.com", ownerName: "Reem", available: true, itemValue: 450 },

  // --- Misc ---
  { id: "m1", title: "Sewing Machine", description: "Portable electric sewing machine. Great for alterations and crafts.", price: 10, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400", ownerContact: "aisha@example.com", ownerName: "Aisha", available: true, itemValue: 250 },
  { id: "m2", title: "Baby Stroller", description: "Lightweight foldable stroller. Clean and in excellent condition.", price: 8, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400", ownerContact: "mariam@example.com", ownerName: "Mariam", available: true, itemValue: 400 },
  { id: "m3", title: "Carpet Cleaner Machine", description: "Deep clean carpets and upholstery. Easy to use with cleaning solution.", price: 22, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400", ownerContact: "hassan@example.com", ownerName: "Hassan", available: true, itemValue: 700 },
  { id: "m4", title: "Stand-Up Paddleboard", description: "Inflatable SUP board with pump, paddle, and carry bag.", price: 30, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400", ownerContact: "zayed@example.com", ownerName: "Zayed", available: true, itemValue: 1200 },
  { id: "m5", title: "Telescope", description: "Beginner-friendly telescope for stargazing. Tripod included.", price: 15, category: "Misc", imageUrl: "https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?w=400", ownerContact: "amna@example.com", ownerName: "Amna", available: true, itemValue: 500 },
];

// Calculate security deposit based on item value
function getSecurityDeposit(itemValue) {
  if (!itemValue || itemValue <= 300) return 100;
  if (itemValue <= 1000) return 250;
  return 500;
}

// -- Current filter --
var chosenCategory = "All";

// ============================================
// CART (stored in localStorage)
// ============================================
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(itemId) {
  if (!isLoggedIn()) {
    alert("Please sign in first to add items to your cart.");
    return;
  }
  var cart = getCart();
  if (cart.indexOf(itemId) === -1) {
    cart.push(itemId);
    saveCart(cart);
  }
  updateCartBadge();
  renderItems();
  // If on detail page, update button
  var detailBtn = document.getElementById("detail-cart-btn");
  if (detailBtn) {
    detailBtn.textContent = "In Cart";
    detailBtn.disabled = true;
    detailBtn.className = "btn btn-outline btn-full";
  }
}

function removeFromCart(itemId) {
  var cart = getCart();
  var index = cart.indexOf(itemId);
  if (index !== -1) {
    cart.splice(index, 1);
    saveCart(cart);
  }
  updateCartBadge();
  renderCartPage();
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCartBadge();
}

function updateCartBadge() {
  var badge = document.getElementById("cart-count");
  var cartBtn = document.getElementById("btn-cart");
  if (!badge || !cartBtn) return;
  var count = getCart().length;
  badge.textContent = count;
  badge.style.display = count > 0 ? "inline-block" : "none";
}

function isInCart(itemId) {
  return getCart().indexOf(itemId) !== -1;
}

// ============================================
// ITEMS DISPLAY
// ============================================
function renderItems() {
  var grid = document.getElementById("items-grid");
  if (!grid) return;

  var searchText = (document.getElementById("search-box") ? document.getElementById("search-box").value : "").toLowerCase();
  var isRenter = isLoggedIn() && getRole() === "renter";

  var filtered = demoItems.filter(function (item) {
    var matchCategory = (chosenCategory === "All") || (item.category === chosenCategory);
    var matchSearch = item.title.toLowerCase().indexOf(searchText) !== -1 ||
                      item.description.toLowerCase().indexOf(searchText) !== -1;
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-text" data-testid="text-empty">No items found. Try a different search or category.</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < filtered.length; i++) {
    var item = filtered[i];
    var inCart = isInCart(item.id);
    html += '<div class="item-card" data-testid="card-item-' + item.id + '">';
    html += '  <div onclick="openDetail(\'' + item.id + '\')" style="cursor:pointer;">';
    html += '    <img src="' + item.imageUrl + '" alt="' + item.title + '" onerror="this.src=\'https://placehold.co/400x200?text=No+Image\'" />';
    html += '    <div class="item-card-body">';
    html += '      <h3 data-testid="text-item-title-' + item.id + '">' + item.title + '</h3>';
    html += '      <div class="item-card-row">';
    html += '        <span class="item-price" data-testid="text-item-price-' + item.id + '">' + item.price + ' AED/day</span>';
    html += '        <span class="badge" data-testid="badge-item-category-' + item.id + '">' + item.category + '</span>';
    html += '      </div>';
    html += '      <p class="deposit-note" data-testid="text-deposit-note-' + item.id + '">Security deposit: ' + getSecurityDeposit(item.itemValue) + ' AED (refundable)</p>';
    html += '    </div>';
    html += '  </div>';
    // Add to cart button for renters
    if (isRenter) {
      if (inCart) {
        html += '  <div class="card-cart-row"><button class="btn btn-outline btn-sm" disabled data-testid="button-in-cart-' + item.id + '">In Cart</button></div>';
      } else {
        html += '  <div class="card-cart-row"><button class="btn btn-primary btn-sm" data-testid="button-add-cart-' + item.id + '" onclick="event.stopPropagation(); addToCart(\'' + item.id + '\')">+ Add to Cart</button></div>';
      }
    }
    html += '</div>';
  }
  grid.innerHTML = html;
}

// ============================================
// ITEM DETAIL
// ============================================
function openDetail(itemId) {
  var item = null;
  for (var i = 0; i < demoItems.length; i++) {
    if (demoItems[i].id === itemId) { item = demoItems[i]; break; }
  }
  if (!item) return;

  document.getElementById("page-home").style.display = "none";
  document.getElementById("page-detail").style.display = "block";
  document.getElementById("page-add").style.display = "none";
  document.getElementById("page-cart").style.display = "none";

  document.getElementById("detail-img").src = item.imageUrl;
  document.getElementById("detail-img").alt = item.title;
  document.getElementById("detail-title").textContent = item.title;
  document.getElementById("detail-desc").textContent = item.description;
  document.getElementById("detail-price").textContent = item.price;
  document.getElementById("detail-category").textContent = item.category;
  document.getElementById("detail-contact").textContent = item.ownerContact;
  document.getElementById("detail-status").textContent = item.available ? "Available" : "Rented Out";

  // Show deposit info on detail page
  var depositInfoEl = document.getElementById("detail-deposit");
  if (depositInfoEl) {
    var deposit = getSecurityDeposit(item.itemValue);
    depositInfoEl.textContent = deposit + " AED";
  }

  // Show add-to-cart button for renters
  var detailActions = document.getElementById("detail-actions");
  if (detailActions) {
    if (isLoggedIn() && getRole() === "renter") {
      if (isInCart(item.id)) {
        detailActions.innerHTML = '<button class="btn btn-outline btn-full" id="detail-cart-btn" data-testid="button-detail-in-cart" disabled>In Cart</button>';
      } else {
        detailActions.innerHTML = '<button class="btn btn-primary btn-full" id="detail-cart-btn" data-testid="button-detail-add-cart" onclick="addToCart(\'' + item.id + '\')">+ Add to Cart</button>';
      }
    } else {
      detailActions.innerHTML = "";
    }
  }
}

// ============================================
// CART PAGE
// ============================================
function showCart() {
  document.getElementById("page-home").style.display = "none";
  document.getElementById("page-detail").style.display = "none";
  document.getElementById("page-add").style.display = "none";
  document.getElementById("page-cart").style.display = "block";
  renderCartPage();
}

function renderCartPage() {
  var cartList = document.getElementById("cart-items");
  var cartTotal = document.getElementById("cart-total");
  var cartEmpty = document.getElementById("cart-empty");
  var cartContent = document.getElementById("cart-content");
  var checkoutSection = document.getElementById("checkout-section");
  if (!cartList) return;

  var cart = getCart();
  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    cartContent.style.display = "none";
    return;
  }

  cartEmpty.style.display = "none";
  cartContent.style.display = "block";

  var html = "";
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var item = findItem(cart[i]);
    if (!item) continue;
    total += item.price;
    html += '<div class="cart-item" data-testid="cart-item-' + item.id + '">';
    html += '  <img src="' + item.imageUrl + '" alt="' + item.title + '" class="cart-thumb" />';
    html += '  <div class="cart-item-info">';
    html += '    <strong data-testid="text-cart-title-' + item.id + '">' + item.title + '</strong>';
    html += '    <p>' + item.price + ' AED/day &middot; ' + item.ownerName + '</p>';
    html += '  </div>';
    html += '  <button class="btn btn-outline btn-sm" data-testid="button-remove-cart-' + item.id + '" onclick="removeFromCart(\'' + item.id + '\')">Remove</button>';
    html += '</div>';
  }
  cartList.innerHTML = html;
  cartTotal.textContent = total;

  // Reset checkout
  if (checkoutSection) checkoutSection.style.display = "none";
}

function findItem(id) {
  for (var i = 0; i < demoItems.length; i++) {
    if (demoItems[i].id === id) return demoItems[i];
  }
  return null;
}

function startCheckout() {
  document.getElementById("checkout-section").style.display = "block";
  document.getElementById("payment-step").style.display = "none";
  document.getElementById("rental-step").style.display = "block";
  document.getElementById("checkout-msg").textContent = "";
}

// Step 1: Validate rental days, calculate total, then show payment form
function goToPayment(event) {
  event.preventDefault();
  var days = parseInt(document.getElementById("checkout-days").value, 10);
  if (!days || days < 1) {
    document.getElementById("checkout-msg").textContent = "Please enter at least 1 day.";
    document.getElementById("checkout-msg").className = "form-msg error";
    return;
  }

  // Calculate total and deposit to show on payment step
  var cart = getCart();
  var rentalTotal = 0;
  var depositTotal = 0;
  for (var i = 0; i < cart.length; i++) {
    var item = findItem(cart[i]);
    if (item) {
      rentalTotal += item.price * days;
      depositTotal += getSecurityDeposit(item.itemValue);
    }
  }
  var grandTotal = rentalTotal + depositTotal;

  document.getElementById("payment-total").textContent = rentalTotal;
  document.getElementById("payment-deposit").textContent = depositTotal;
  document.getElementById("payment-grand-total").textContent = grandTotal;
  document.getElementById("payment-days").textContent = days;
  document.getElementById("payment-count").textContent = cart.length;
  document.getElementById("checkout-msg").textContent = "";
  document.getElementById("payment-msg").textContent = "";

  // Hide rental step, show payment step
  document.getElementById("rental-step").style.display = "none";
  document.getElementById("payment-step").style.display = "block";

  // Clear card fields
  document.getElementById("card-name").value = "";
  document.getElementById("card-number").value = "";
  document.getElementById("card-expiry").value = "";
  document.getElementById("card-cvv").value = "";
}

// Go back from payment to rental step
function backToRentalStep() {
  document.getElementById("payment-step").style.display = "none";
  document.getElementById("rental-step").style.display = "block";
}

// Format card number with spaces (1234 5678 9012 3456)
function formatCardNumber(input) {
  var val = input.value.replace(/\D/g, "");
  if (val.length > 16) val = val.substring(0, 16);
  var formatted = "";
  for (var i = 0; i < val.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += " ";
    formatted += val[i];
  }
  input.value = formatted;
}

// Format expiry as MM/YY
function formatExpiry(input) {
  var val = input.value.replace(/\D/g, "");
  if (val.length > 4) val = val.substring(0, 4);
  if (val.length > 2) {
    input.value = val.substring(0, 2) + "/" + val.substring(2);
  } else {
    input.value = val;
  }
}

// Limit CVV to 3-4 digits
function formatCvv(input) {
  input.value = input.value.replace(/\D/g, "").substring(0, 4);
}

// Step 2: Validate card details and confirm payment
function confirmCheckout(event) {
  event.preventDefault();
  var msgEl = document.getElementById("payment-msg");
  var cardName = document.getElementById("card-name").value.trim();
  var cardNumber = document.getElementById("card-number").value.replace(/\s/g, "");
  var cardExpiry = document.getElementById("card-expiry").value.trim();
  var cardCvv = document.getElementById("card-cvv").value.trim();

  // Validate card name
  if (!cardName || cardName.length < 2) {
    msgEl.textContent = "Please enter the name on your card.";
    msgEl.className = "form-msg error";
    return;
  }

  // Validate card number (must be 16 digits)
  if (!/^\d{16}$/.test(cardNumber)) {
    msgEl.textContent = "Please enter a valid 16-digit card number.";
    msgEl.className = "form-msg error";
    return;
  }

  // Validate expiry (MM/YY format)
  if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
    msgEl.textContent = "Please enter expiry in MM/YY format.";
    msgEl.className = "form-msg error";
    return;
  }
  var expiryParts = cardExpiry.split("/");
  var exMonth = parseInt(expiryParts[0], 10);
  if (exMonth < 1 || exMonth > 12) {
    msgEl.textContent = "Invalid expiry month.";
    msgEl.className = "form-msg error";
    return;
  }

  // Validate CVV (3-4 digits)
  if (!/^\d{3,4}$/.test(cardCvv)) {
    msgEl.textContent = "Please enter a valid 3 or 4 digit CVV.";
    msgEl.className = "form-msg error";
    return;
  }

  // Show processing state
  var payBtn = document.getElementById("btn-pay");
  payBtn.disabled = true;
  payBtn.textContent = "Processing...";
  msgEl.textContent = "";

  // Simulate payment processing delay
  setTimeout(function() {
    var days = parseInt(document.getElementById("checkout-days").value, 10);
    var cart = getCart();
    var rentalTotal = 0;
    var depositTotal = 0;
    for (var i = 0; i < cart.length; i++) {
      var item = findItem(cart[i]);
      if (item) {
        rentalTotal += item.price * days;
        depositTotal += getSecurityDeposit(item.itemValue);
      }
    }
    var grandTotal = rentalTotal + depositTotal;

    // Save order to localStorage for renter-activity page
    var orders = [];
    try { orders = JSON.parse(localStorage.getItem("orders")) || []; } catch(e) {}
    var order = {
      id: "order-" + Date.now(),
      items: cart.slice(),
      days: days,
      total: rentalTotal,
      deposit: depositTotal,
      grandTotal: grandTotal,
      depositStatus: "Held",
      date: new Date().toLocaleDateString(),
      status: "Active",
      cardLast4: cardNumber.slice(-4)
    };
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart and show success
    clearCart();
    document.getElementById("cart-content").style.display = "none";
    document.getElementById("cart-empty").style.display = "none";
    document.getElementById("checkout-section").style.display = "none";

    var successEl = document.getElementById("checkout-success");
    successEl.style.display = "block";
    document.getElementById("success-total").textContent = rentalTotal;
    document.getElementById("success-deposit").textContent = depositTotal;
    document.getElementById("success-grand-total").textContent = grandTotal;
    document.getElementById("success-days").textContent = days;
    document.getElementById("success-count").textContent = cart.length;
    document.getElementById("success-card").textContent = cardNumber.slice(-4);

    // Reset button
    payBtn.disabled = false;
    payBtn.textContent = "Pay Now";
  }, 1500);
}

// ============================================
// NAVIGATION HELPERS
// ============================================
function goHome() {
  document.getElementById("page-home").style.display = "block";
  document.getElementById("page-detail").style.display = "none";
  document.getElementById("page-add").style.display = "none";
  document.getElementById("page-cart").style.display = "none";
}

function showAddForm() {
  if (!isLoggedIn()) {
    alert("Please sign in first to list an item.");
    return;
  }
  document.getElementById("page-home").style.display = "none";
  document.getElementById("page-detail").style.display = "none";
  document.getElementById("page-add").style.display = "block";
  document.getElementById("page-cart").style.display = "none";
}

function pickCategory(cat, btn) {
  chosenCategory = cat;
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) { buttons[i].classList.remove("active"); }
  btn.classList.add("active");
  renderItems();
}

function filterItems() {
  renderItems();
}

// ============================================
// ADD ITEM FORM
// ============================================
function submitItem(event) {
  event.preventDefault();
  var msgEl = document.getElementById("form-msg");

  if (!isLoggedIn()) {
    msgEl.textContent = "Please sign in first.";
    msgEl.className = "form-msg error";
    return;
  }

  var title = document.getElementById("inp-title").value.trim();
  var description = document.getElementById("inp-desc").value.trim();
  var price = parseInt(document.getElementById("inp-price").value, 10);
  var category = document.getElementById("inp-category").value;
  var imageUrl = document.getElementById("inp-image").value.trim();
  var ownerContact = document.getElementById("inp-contact").value.trim();
  var itemValue = parseInt(document.getElementById("inp-value").value, 10);

  if (!title || !description || !price || !category || !imageUrl || !ownerContact) {
    msgEl.textContent = "Please fill in all fields.";
    msgEl.className = "form-msg error";
    return;
  }

  // Image is required
  if (!imageUrl) {
    msgEl.textContent = "Please provide an image URL. Items cannot be listed without an image.";
    msgEl.className = "form-msg error";
    return;
  }

  // Item value is required
  if (!itemValue || itemValue < 1) {
    msgEl.textContent = "Please enter the item value in AED.";
    msgEl.className = "form-msg error";
    return;
  }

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
    itemValue: itemValue,
  };
  demoItems.unshift(newItem);

  // Save custom items to localStorage so owner dashboard can see them
  var customItems = [];
  try { customItems = JSON.parse(localStorage.getItem("customItems")) || []; } catch(e) {}
  customItems.unshift(newItem);
  localStorage.setItem("customItems", JSON.stringify(customItems));

  msgEl.textContent = "Item added successfully!";
  msgEl.className = "form-msg success";
  document.getElementById("add-form").reset();

  setTimeout(function () {
    goHome();
    renderItems();
    msgEl.textContent = "";
  }, 1200);
}

// ============================================
// INIT
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  // Load custom items from localStorage
  try {
    var customItems = JSON.parse(localStorage.getItem("customItems")) || [];
    for (var i = 0; i < customItems.length; i++) {
      var exists = false;
      for (var j = 0; j < demoItems.length; j++) {
        if (demoItems[j].id === customItems[i].id) { exists = true; break; }
      }
      if (!exists) demoItems.unshift(customItems[i]);
    }
  } catch(e) {}

  updateNavbar();
  updateCartBadge();
  renderItems();
});
