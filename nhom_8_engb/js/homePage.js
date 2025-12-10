/*header*/
const navItems = document.querySelectorAll(".nav-links ul li");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const text = item.textContent.trim();
    let targetPage;

    switch (text) {
      case "TRANG CHỦ":
        targetPage = "/html/homePage.html";
        break;
      case "GIỚI THIỆU":
        targetPage = "../html/Tittle.html";
        break;
      case "THÔNG TIN NHÀ XE":
        targetPage = "../html/garage.html";
        break;
      case "BẾN XE":
        targetPage = "../html/bus-station.html";
        break;
      case "TUYẾN ĐƯỜNG":
        targetPage = "../html/route.html";
        break;
      case "KIỂM TRA VÉ":
        targetPage = "/html/check_ticket.html";
        break;
      default:
        targetPage = "../html/index.html";
    }
    window.location.href = targetPage;
  });
});
/*ngày tháng*/
flatpickr("#datepicker", {
  minDate: "today",
  dateFormat: "d-m-Y",
});
/* Kiểm tra điểm khởi hành và điểm đến không trùng nhau */
document.getElementById("start-point").addEventListener("change", function () {
  const startPoint = this.value;
  const endPoint = document.getElementById("end-point").value;

  if (startPoint && endPoint && startPoint === endPoint) {
    Swal.fire({
      icon: "error",
      title: "Lỗi chọn điểm",
      text: "Điểm khởi hành và điểm đến không được trùng nhau!",
      background: "#f0f8ff",
      color: "#333",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
      backdrop: `rgba(0,0,123,0.4)`,
    });
    this.value = ""; // Reset điểm khởi hành
  }
});

document.getElementById("end-point").addEventListener("change", function () {
  const endPoint = this.value;
  const startPoint = document.getElementById("start-point").value;

  if (startPoint && endPoint && startPoint === endPoint) {
    Swal.fire({
      icon: "error",
      title: "Lỗi chọn điểm",
      text: "Điểm khởi hành và điểm đến không được trùng nhau!",
      background: "#f0f8ff",
      color: "#333",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
      backdrop: `rgba(0,0,123,0.4)`,
    });
    this.value = ""; // Reset điểm đến
  }
});
/*đưa dữ liệu vào và chuyển dữ liệu sang trang khác*/
function luuVaChuyen(event) {
  // Ngăn chặn hành vi mặc định của nút submit
  event.preventDefault();
  // Lấy giá trị từ các trường nhập liệu

  const from = document.getElementById("start-point").value;
  const to = document.getElementById("end-point").value;
  const date = document.getElementById("datepicker").value;

  // Kiểm tra các trường có giá trị hợp lệ
  if (!from || from === "") {
    Swal.fire({
      icon: "info",
      title: "Chưa chọn điểm khởi hành",
      text: "Vui lòng chọn Điểm Khởi Hành để tiếp tục!",
      background: "#f0f8ff",
      color: "#333",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
      backdrop: `rgba(0,0,0,0.4)`,
    });
    return;
  }
  if (!to || to === "") {
    Swal.fire({
      icon: "info",
      title: "Chưa chọn điểm đến",
      text: "Vui lòng chọn Điểm Đến để tiếp tục!",
      background: "#f0f8ff",
      color: "#333",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
      backdrop: `rgba(0,0,0,0.4)`,
    });
    return;
  }
  if (!date || date === "") {
    Swal.fire({
      icon: "info",
      title: "Chưa chọn ngày khởi hành",
      text: "Vui lòng chọn Ngày Khởi Hành để tiếp tục!",
      background: "#f0f8ff",
      color: "#333",
      confirmButtonColor: "#3085d6",
      confirmButtonText: "OK",
      backdrop: `rgba(0,0,0,0.4)`,
    });
    return;
  }

  // Lưu dữ liệu vào localStorage
  localStorage.setItem("from", from);
  localStorage.setItem("to", to);
  localStorage.setItem("date", date);

  // Chuyển hướng đến trang đặt vé
  window.location.href = "ticket_manager.html";
}
/*phần slider 1*/
// event.preventDefaulṭ();
document.addEventListener("DOMContentLoaded", function () {
  new Splide(".splide1", {
    type: "loop",
    perPage: 4,
    gap: "10px",
    pagination: false,
    arrows: true,
    breakpoints: {
      1024: {
        perPage: 3,
      },
      768: {
        perPage: 2,
      },
      480: {
        perPage: 1,
      },
    },
  }).mount();
});
/*phần slider 2*/
document.addEventListener("DOMContentLoaded", function () {
  new Splide(".splide2", {
    type: "loop",
    perPage: 1,
    gap: "10px",
    pagination: false,
    arrows: true,
  }).mount();
});
/*phần slider 3*/
document.addEventListener("DOMContentLoaded", function () {
  new Splide(".splide3", {
    type: "loop",
    perPage: 4,
    gap: "10px",
    pagination: false,
    arrows: true,
    breakpoints: {
      1024: {
        perPage: 3,
      },
      768: {
        perPage: 2,
      },
      480: {
        perPage: 1,
      },
    },
  }).mount();
});
/*phần slider 4*/
document.addEventListener("DOMContentLoaded", function () {
  new Splide(".splide4", {
    type: "loop",
    perPage: 4,
    gap: "10px",
    pagination: false,
    arrows: false,
    breakpoints: {
      1024: {
        perPage: 3,
      },
      768: {
        perPage: 2,
      },
      480: {
        perPage: 1,
      },
    },
  }).mount();
});
/*phần slider 5*/
document.addEventListener("DOMContentLoaded", function () {
  new Splide(".splide5", {
    type: "loop",
    perPage: 6,
    gap: "15px",
    pagination: false,
    arrows: false,
    autoplay: true,
    interval: 3,
    pauseOnHover: true,
    breakpoints: {
      1024: {
        perPage: 4,
      },
      768: {
        perPage: 2,
      },
      480: {
        perPage: 1,
      },
    },
  }).mount();
});
