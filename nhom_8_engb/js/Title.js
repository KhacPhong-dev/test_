document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
let name = document.getElementById("name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let message = document.getElementById("message");
let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let phoneError = document.getElementById("phoneError");
let messageError = document.getElementById("messageError");
let navItems = document.querySelectorAll("nav p");
navItems.forEach(item => {
item.addEventListener("click", () => {
    navItems.forEach(i => i.classList.remove("active")); 
    item.classList.add("active"); 
});
});
let isValid = true;
[name, email, phone, message].forEach(input => input.classList.remove("input-error"));
[nameError, emailError, phoneError, messageError].forEach(span => span.textContent = "");

let nameRegex = /^[A-Za-zÀ-ỹ\s]+$/u;
if (!name.value.trim()) {
    name.classList.add("input-error");
    nameError.textContent = "Vui lòng nhập họ và tên !";
    isValid = false;
} else if (!nameRegex.test(name.value.trim())) {
    name.classList.add("input-error");
    nameError.textContent = "Họ tên chỉ được chứa chữ cái và khoảng trắng !";
    isValid = false;
}
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!email.value.trim() || !emailRegex.test(email.value)) {
    email.classList.add("input-error");
    emailError.textContent = "E-mail không hợp lệ !";
    isValid = false;
}
let phoneRegex = /^[0-9]{9,11}$/;
if (!phone.value.trim() || !phoneRegex.test(phone.value)) {
    phone.classList.add("input-error");
    phoneError.textContent = "Số điện thoại không hợp lệ !";
    isValid = false;
}

if (!message.value.trim()) {
      message.classList.add("input-error");
      messageError.textContent = "Vui lòng nhập tin nhắn !";
      isValid = false;
}

if (isValid) {
let contactInfo = {
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      message: message.value.trim(),
      createdAt: new Date().toLocaleString()
  };

  let savedContacts = JSON.parse(localStorage.getItem("contacts")) || [];
  savedContacts.push(contactInfo);
  localStorage.setItem("contacts", JSON.stringify(savedContacts));
  this.reset();

  // Hiển thị modal
  document.getElementById("successModal").style.display = "flex";
  document.getElementById("closeModalBtn").addEventListener("click", function () {
  document.getElementById("successModal").style.display = "none";
  });
}
});

let navLinks = document.querySelectorAll('nav p');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    switch(link.id) {
      case 'home':
        window.location.href = 'homePage.html';
        break;
      case 'intro':
        window.location.href = 'Tittle.html';
        break;
      case 'info':
        window.location.href = 'garage.html';
        break;
      case 'station':
        window.location.href = 'article.html';
        break;
      case 'routes':
        window.location.href = 'route.html';
        break;
      case 'ticket':
        window.location.href = 'check_ticket.html';
        break;
      default:
        break;
    }
  });
});

let searchIcon = document.getElementById('searchIcon');
let searchOverlay = document.getElementById('searchOverlay');
let searchBox = document.getElementById('searchInput');
let closeSearch = document.getElementById('closeSearch');
searchIcon.addEventListener('click', () => {
  searchOverlay.classList.add('active');
  setTimeout(() => searchBox.focus(), 200);
});

document.addEventListener('keydown', (e) => {
  if (e.key === "Escape") closeOverlay();
});

searchOverlay.addEventListener('click', (e) => {
  if (e.target === searchOverlay) closeOverlay();
});

closeSearch.addEventListener('click', closeOverlay);

function closeOverlay() {
  searchOverlay.classList.remove('active');
  searchBox.value = '';
}

