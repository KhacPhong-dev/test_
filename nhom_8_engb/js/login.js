const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register-btn");
const loginBtn = document.querySelector(".login-btn");
const users = JSON.parse(localStorage.getItem("accountList")) || [];
let admin = {
  id: "0",
  email: "admin@gmail.com",
  username: "admin",
  password: "admin",
  dob: "2000-01-01",
  phone: "0123456789",
  role: "admin",
  
};


if (!users.some((user) => user.username === admin.username)) {
  users.push(admin);
  localStorage.setItem("accountList", JSON.stringify(users));
}

// chuyển sang form đăng ký
registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

// chuyển sang form đăng nhập
loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

// sử lý đăng ký tài khoản
const registerForm = document.getElementById("register-form");
const usernameInputRegister = document.getElementById("username_register");
const passwordInputRegister = document.getElementById("password_register");
const emailInput = document.getElementById("email");
const dobInput = document.getElementById("dob");
const phoneInput = document.getElementById("phone");

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const username = usernameInputRegister.value.trim();
  const password = passwordInputRegister.value.trim();
  const email = emailInput.value.trim();
  const dob = dobInput.value.trim();
  const phone = phoneInput.value.trim();

  const phoneRegex = /^[0-9]{10}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  const dobRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  if (!dobRegex.test(dob)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Ngày sinh không hợp lệ (dd/mm/yyyy).",
    });
    return;
  }

  
  const [day, month, year] = dob.split("/");
  const dobDate = new Date(`${year}-${month}-${day}`);
  const today = new Date();

  if (dobDate > today) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Ngày sinh không được lớn hơn ngày hiện tại.",
    });
    return;
  }
  if (!phoneRegex.test(phone)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Số điện thoại không hợp lệ (10 chữ số).",
    });
    return;
  }
  if (!emailRegex.test(email)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Email không hợp lệ.",
    });
    return;
  }
  if (phone === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Số điện thoại không được để trống!",
    });
    return;
  }

  if (email === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Email không được để trống!",
    });
    return;
  }

  if (!username || !password || !email || !dob || !phone) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Vui lòng điền đầy đủ thông tin!",
    });
    return;
  }
  

  

  const users = JSON.parse(localStorage.getItem("accountList")) || [];
  const checkEmail = users.some(
    (user) => user.email === email && user.username != username
  );
  if (checkEmail) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Email đã được sử dụng!",
    });
    return;
  }

  const checkPhone = users.some(
    (user) => user.phone === phone && user.username != username
  );
  if (checkPhone) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Số điện thoại đã được sử dụng!",
    });
    return;
  }
  if (users.some((user) => user.username === username)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Tên đăng nhập đã tồn tại!",
    });
    return;
  }
  //tăng giá trị id cho tài khoản mới
  let newId = 1;
  if (users.length > 0) {
    newId = Math.max(...users.map((user) => user.id)) + 1;
  }

  let newUser = {
    id: newId,
    username: username,
    password: password,
    email: email,
    dob: dob,
    phone: phone,
    role: "user",
  };

  users.push(newUser);
  localStorage.setItem("accountList", JSON.stringify(users));

  Swal.fire({
    title: "Đăng ký thành công!",
    icon: "success",
    draggable: true,
  });

  registerForm.reset();
});

// sử lý đăng nhập
const loginForm = document.getElementById("login-form");
const usernameInputLogin = document.getElementById("username_login");
const passwordInputLogin = document.getElementById("password_login");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = usernameInputLogin.value.trim();
  const password = passwordInputLogin.value.trim();

  if (username === "" || password === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Tên đăng nhập hoặc mật khẩu không được để trống!",
    });
    return;
  }

  const users = JSON.parse(localStorage.getItem("accountList")) || [];
  const isValid = users.some(
    (user) => user.username === username && user.password === password
  );
 const isAdmin = username === admin.username && password === admin.password;
  if (isAdmin) {
    Swal.fire({
      title: "Đăng nhập thành công!",
      icon: "success",
      draggable: true,
    });
    loginForm.reset();
    setTimeout(() => {
      window.location.href = "../html/account-management.html";
    }, 2000);
    return;

  }

  if (isValid) {
    Swal.fire({
      title: "Đăng nhập thành công!",
      icon: "success",
      draggable: true,
    });
    loginForm.reset();
    setTimeout(() => {
      window.location.href = "../html/homePage.html";
    }, 2000);
    return;
  } 
  const isCheckusername = users.some(
    (user) => user.username === username && user.password != password
  );
  if (isCheckusername) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Mật khẩu không đúng!",
    });
    return;
  }
  const isCheckpassword = users.some(
    (user) => user.username != username && user.password === password
  );
  if (isCheckpassword) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Tên đăng nhập không đúng!",
    });
    return;
  }
  const isCheck = users.some(
    (user) => user.username != username && user.password != password
  );
  if (isCheck) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Tài khoản chưa được đăng kí!",
    });
    return;
  }
});
