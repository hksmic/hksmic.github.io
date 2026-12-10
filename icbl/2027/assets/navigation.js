const navigation = document.querySelector(".site-nav");
const menuButton = document.querySelector(".menu-toggle");
const mobileLayout = window.matchMedia("(max-width: 54rem)");
const dropdowns = navigation.querySelectorAll(".nav-dropdown");

function setMenuOpen(open) {
  navigation.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
}

function closeDropdowns() {
  dropdowns.forEach((dropdown) => {
    dropdown.open = false;
  });
}

function syncLayout() {
  closeDropdowns();
  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(!mobileLayout.matches);
}

menuButton.addEventListener("click", () => {
  const shouldOpen = navigation.hidden;
  setMenuOpen(shouldOpen);
  if (!shouldOpen) closeDropdowns();
});

document.addEventListener("click", (event) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target) || event.target.closest("a")) {
      dropdown.open = false;
    }
  });
  if (mobileLayout.matches && navigation.contains(event.target) && event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const openDropdown = navigation.querySelector(".nav-dropdown[open]");
  if (openDropdown) {
    openDropdown.open = false;
    openDropdown.querySelector("summary").focus();
  } else if (mobileLayout.matches && !navigation.hidden) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

mobileLayout.addEventListener("change", syncLayout);
syncLayout();
