// ============================================
// auth.js - Shared login/logout functions
// Uses localStorage to track who is logged in
// ============================================

// -- Demo accounts (email, password, role) --
var demoAccounts = [
  { email: "renter@demo.com", password: "123456", role: "renter", name: "Renter User" },
  { email: "owner@demo.com",  password: "123456", role: "owner",  name: "Owner User" },
  { email: "admin@demo.com",  password: "123456", role: "admin",  name: "Admin User" },
];

// -- Check if user is logged in --
function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

// -- Get the logged-in user's role --
function getRole() {
  return localStorage.getItem("role") || "";
}

// -- Get the logged-in user's email --
function getEmail() {
  return localStorage.getItem("email") || "";
}

// -- Get the logged-in user's name --
function getName() {
  return localStorage.getItem("name") || "User";
}

// -- Log the user out --
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("role");
  localStorage.removeItem("email");
  localStorage.removeItem("name");
  window.location.href = "/";
}

// -- Redirect to login if not logged in --
function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = "/login.html";
  }
}

// -- Redirect to home if wrong role --
function requireRole(neededRole) {
  if (!isLoggedIn()) {
    window.location.href = "/login.html";
    return;
  }
  if (getRole() !== neededRole) {
    window.location.href = "/";
    return;
  }
}

// -- Try to log in with email + password --
function tryLogin(email, password) {
  // Look through demo accounts
  for (var i = 0; i < demoAccounts.length; i++) {
    var acct = demoAccounts[i];
    if (acct.email === email && acct.password === password) {
      // Save to localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", acct.role);
      localStorage.setItem("email", acct.email);
      localStorage.setItem("name", acct.name);
      return acct; // success
    }
  }
  return null; // no match
}

// -- Update the navbar based on login state --
function updateNavbar() {
  var btnLogin = document.getElementById("btn-login");
  var btnLogout = document.getElementById("btn-logout");
  var btnAdd = document.getElementById("btn-add");
  var btnMyItems = document.getElementById("btn-my-items");
  var userInfo = document.getElementById("user-info");
  var userName = document.getElementById("user-name");
  var navRenterLink = document.getElementById("nav-renter-link");
  var navOwnerLink = document.getElementById("nav-owner-link");
  var navAdminLink = document.getElementById("nav-admin-link");

  var btnCart = document.getElementById("btn-cart");

  if (isLoggedIn()) {
    // -- Logged in --
    if (btnLogin) btnLogin.style.display = "none";
    if (btnLogout) btnLogout.style.display = "inline-block";
    if (userInfo) userInfo.style.display = "flex";
    if (userName) userName.textContent = getName();

    // Show role-specific links
    var role = getRole();

    if (navRenterLink) navRenterLink.style.display = (role === "renter") ? "inline-block" : "none";
    if (navOwnerLink) navOwnerLink.style.display = (role === "owner") ? "inline-block" : "none";
    if (navAdminLink) navAdminLink.style.display = (role === "admin") ? "inline-block" : "none";

    // Owner and admin can add items
    if (btnAdd) btnAdd.style.display = (role === "owner" || role === "admin") ? "inline-block" : "none";
    if (btnMyItems) btnMyItems.style.display = (role === "owner") ? "inline-block" : "none";

    // Cart button for renters
    if (btnCart) btnCart.style.display = (role === "renter") ? "inline-block" : "none";
  } else {
    // -- Not logged in --
    if (btnLogin) btnLogin.style.display = "inline-block";
    if (btnLogout) btnLogout.style.display = "none";
    if (btnAdd) btnAdd.style.display = "none";
    if (btnMyItems) btnMyItems.style.display = "none";
    if (userInfo) userInfo.style.display = "none";
    if (navRenterLink) navRenterLink.style.display = "none";
    if (navOwnerLink) navOwnerLink.style.display = "none";
    if (navAdminLink) navAdminLink.style.display = "none";
    if (btnCart) btnCart.style.display = "none";
  }
}
