const navItems = document.querySelectorAll(".nav-links ul li");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const text = item.textContent.trim();
    let targetPage;
    console.log(13);

    switch (text) {
      case "TRANG CHỦ":
        targetPage = "../html/homePage.html";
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
        targetPage = "../html/check_ticket.html";
        break;
      default:
        targetPage = "../html/index.html";
    }
    window.location.href = targetPage;
  });
});

function toggleDetails(element) {
  const detailsSection = element.parentElement.nextElementSibling;
  detailsSection.classList.toggle("active");
}

function showTab(tabElement, sectionClass) {
  const parent = tabElement.closest(".ticket-details-expanded");
  const tabs = parent.querySelectorAll(".tab");
  const sections = parent.querySelectorAll(".image-section, .cancel-policy");

  tabs.forEach((tab) => tab.classList.remove("active"));
  sections.forEach((section) => section.classList.remove("active"));

  tabElement.classList.add("active");
  parent.querySelector(`.${sectionClass}`).classList.add("active");
}

function updateTimeLabel(slider) {
  const hours = Math.floor(slider.value);
  const minutes = Math.round((slider.value - hours) * 60);
  const timeLabel = `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}`;
  slider.parentElement.querySelector(
    ".slider-labels span:first-child"
  ).textContent = timeLabel;
}

function updatePriceLabel(slider) {
  const priceLabel = slider.value.toLocaleString("vi-VN");
  slider.parentElement.querySelector(
    ".slider-labels span:first-child"
  ).textContent = priceLabel;
}

function filterCompanies() {
  const searchInput = document
    .getElementById("company-search")
    .value.toLowerCase();
  const companyItems = document.querySelectorAll(
    ".filter-section .checkbox-item"
  );

  companyItems.forEach((item) => {
    const label = item.querySelector("label").textContent.toLowerCase();
    item.style.display = label.includes(searchInput) ? "flex" : "none";
  });
}

function filterTickets() {
  const discountCheckbox = document.getElementById("discount").checked;
  const vipCheckbox = document.getElementById("vip").checked;
  const departureTime = parseFloat(
    document.getElementById("departure-time").value
  );
  const priceRange = parseFloat(document.getElementById("price-range").value);
  const from = localStorage.getItem("from");
  const to = localStorage.getItem("to");

  const selectedCompanies = [];
  document
    .querySelectorAll('.filter-section .checkbox-item input[type="checkbox"]')
    .forEach((checkbox) => {
      if (checkbox.checked) {
        selectedCompanies.push(checkbox.nextElementSibling.textContent.trim());
      }
    });

  const tickets = document.querySelectorAll(".ticket-card");

  tickets.forEach((ticket) => {
    const isDiscount = ticket.getAttribute("data-discount") === "true";
    const ticketTime = parseFloat(ticket.getAttribute("data-time"));
    const ticketPrice = parseFloat(ticket.getAttribute("data-price"));
    const ticketCompany = ticket.getAttribute("data-company");
    const departureStation = ticket.querySelector(".stations .station:first-child").textContent;
    const arrivalStation = ticket.querySelector(".stations .station:last-child").textContent;

    let shouldShow = true;

    // Lọc theo điểm khởi hành và điểm đến
    if (from && to) {
      shouldShow = departureStation === (cityDisplayMap[from] || from) && 
                   arrivalStation === (cityDisplayMap[to] || to);
    }

    if (shouldShow && departureTime > 0) {
      shouldShow = ticketTime >= departureTime;
    }

    if (shouldShow && priceRange > 0) {
      shouldShow = ticketPrice >= priceRange;
    }
    if (shouldShow && selectedCompanies.length > 0) {
      shouldShow = selectedCompanies.includes(ticketCompany);
    }

    ticket.style.display = shouldShow ? "flex" : "none";
  });

  sortTickets();
}

function sortTickets() {
  const hourSort = document.getElementById("hour").value;
  const priceSort = document.getElementById("price").value;
  const ticketsContainer = document.querySelector(".tickets-container");
  const tickets = Array.from(document.querySelectorAll(".ticket-card"));

  const visibleTickets = tickets.filter(
    (ticket) => ticket.style.display !== "none"
  );

  if (hourSort !== "hour") {
    visibleTickets.sort((a, b) => {
      const timeA = parseFloat(a.getAttribute("data-time"));
      const timeB = parseFloat(b.getAttribute("data-time"));
      return hourSort === "earliest" ? timeA - timeB : timeB - timeA;
    });
  }

  if (priceSort !== "price") {
    visibleTickets.sort((a, b) => {
      const priceA = parseFloat(a.getAttribute("data-price"));
      const priceB = parseFloat(b.getAttribute("data-price"));
      return priceSort === "low" ? priceA - priceB : priceB - priceA;
    });
  }

  ticketsContainer.innerHTML = "";

  visibleTickets.forEach((ticket) => ticketsContainer.appendChild(ticket));

  const hiddenTickets = tickets.filter(
    (ticket) => ticket.style.display === "none"
  );
  hiddenTickets.forEach((ticket) => ticketsContainer.appendChild(ticket));
}

function resetFilters() {
  document.getElementById("discount").checked = false;
  document.getElementById("vip").checked = false;

  const departureSlider = document.getElementById("departure-time");
  departureSlider.value = 0;
  updateTimeLabel(departureSlider);

  const priceSlider = document.getElementById("price-range");
  priceSlider.value = 0;
  updatePriceLabel(priceSlider);

  document.getElementById("company-search").value = "";
  document
    .querySelectorAll('.filter-section .checkbox-item input[type="checkbox"]')
    .forEach((checkbox) => {
      checkbox.checked = false;
    });
  filterCompanies();

  document.getElementById("hour").value = "hour";
  document.getElementById("price").value = "price";

  filterTickets();
}

function updateDeparturePoint() {
  const from = document.getElementById("departure_point_select").value;
  localStorage.setItem("from", from);
  updateRouteTitle();
}

function updateDestinationPoint() {
  const to = document.getElementById("destination_point_select").value;
  localStorage.setItem("to", to);
  updateRouteTitle();
}




function renderTicketsFromLocalStorage() {
  const ticketsContainer = document.querySelector(".tickets-container");
  const ticketsData = JSON.parse(localStorage.getItem("tickets")) || [];

  // Xóa nội dung hiện tại của tickets-container
  ticketsContainer.innerHTML = "";

  // Render từng ticket-card
  ticketsData.forEach((ticket) => {
    const ticketCard = document.createElement("div");
    ticketCard.classList.add("ticket-card");
    ticketCard.setAttribute("data-discount", ticket.discount || false);
    ticketCard.setAttribute("data-vip", ticket.vip || false);
    ticketCard.setAttribute("data-time", ticket.time || 0);
    ticketCard.setAttribute("data-price", ticket.price || 0);
    ticketCard.setAttribute("data-company", ticket.name || "");

    ticketCard.innerHTML = `
      <div class="ticket-image">
        <img src="${ticket.image || 'https://xexuantrang.vn/wp-content/uploads/2021/04/DSCF0346-scaled-e1621091997157-821x1024.jpg'}" alt="${
      ticket.name
    }" style="border-radius: 5px" width="100px" height="100px" />
      </div>
      <div class="ticket-details">
        <div class="ticket-header">
          <h2 class="ticket-name">${ticket.name}</h2>
          <div class="rating">
            <span class="star-icon">★</span>
            ${4.5}
          </div>
        </div>
        <div class="ticket-type">${ticket.type}</div>
        <div class="journey-info">
          <div class="time">${ticket.departureTime}</div>
          <div class="duration">
            <span class="duration-time">${ticket.duration}</span>
            <span class="arrow-icon">⇨</span>
          </div>
          <div class="time">${ticket.arrivalTime}</div>
        </div>
        <div class="stations">
          <div class="station">${ticket.departureStation}</div>
          <div class="divider">-</div>
          <div class="station">${ticket.arrivalStation}</div>
        </div>
        <div class="information">
          <div class="note">
            *Thuộc chuyến ${ticket.departureTime} ${ticket.date || "20-11-2024"} ${
      ticket.departureStation
    } - ${ticket.arrivalStation}
          </div>
          <a class="info-link" onclick="toggleDetails(this)">Thông tin chi tiết</a>
        </div>
        <div class="ticket-details-expanded">
          <div class="tabs">
            <div class="tab" onclick="showTab(this, 'image-section')">Hình ảnh</div>
            <div class="tab active" onclick="showTab(this, 'cancel-policy')">Phí hủy</div>
          </div>
          <div class="image-section">
            <img src="${
              ticket.image || "https://via.placeholder.com/353x220"
            }" alt="Hình ảnh xe" width="353px" height="220px" />
          </div>
          <div class="cancel-policy active">
            <table class="policy-table">
              <tr>
                <th>Hủy từ</th>
                <th>Đến trước</th>
                <th>Phí hủy</th>
              </tr>
              <tr>
                <td>Sau khi đặt</td>
                <td>06:45<br />25/11/2024</td>
                <td>0%<br />giá trị đơn hàng</td>
              </tr>
              <tr>
                <td>06:45<br />25/11/2024</td>
                <td>Giờ khởi hành</td>
                <td>100%<br />giá trị đơn hàng</td>
              </tr>
            </table>
            <div class="policy-note">
              <div style="font-weight: bold; margin-bottom: 6px">Ghi chú:</div>
              Phí hủy sẽ được tính trên giá gốc, không giảm trừ khuyến mãi hoặc giảm giá; đồng thời không vượt quá số tiền quý khách đã thanh toán.
            </div>
          </div>
        </div>
      </div>
      <div class="price-section">
        <div class="gia">
          <div class="price-label">
            Từ <span class="price">${ticket.price.toLocaleString(
              "vi-VN"
            )}</span><span class="currency"> đ</span>
          </div>
          <div class="seats-available">${ticket.seatsAvailable}</div>
        </div>
        <button class="book-button" data-bs-target="#confirmBookingModal" data-bs-toggle="modal">
          <span class="ticket-icon"><img src="../img/Vector.png" /></span>
          Chọn xe
        </button>
      </div>
    `;

    ticketsContainer.appendChild(ticketCard);
  });
}





function thayAnhVe(tenNhaXe, urlAnhMoi) {
  let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
  let ticket = tickets.find((t) => t.name === tenNhaXe);
  if (ticket) {
    ticket.image = urlAnhMoi;
    localStorage.setItem("tickets", JSON.stringify(tickets));
    renderTicketsFromLocalStorage(); 
    console.log(`Đã thay ảnh cho ${tenNhaXe} thành ${urlAnhMoi}`);
  } else {
    console.log(`Không tìm thấy nhà xe: ${tenNhaXe}`);
  }
}




function updateRouteTitle() {
  const from = localStorage.getItem("from") ?? "Điểm Khởi Hành";
  const to = localStorage.getItem("to") ?? "Điểm Đến";
  const displayFrom = from && cityDisplayMap[from] ? cityDisplayMap[from] : from;
  const displayTo = to && cityDisplayMap[to] ? cityDisplayMap[to] : to;

  const routeTitle = document.getElementById("route-title");
  if (!routeTitle) {
    console.error("Element with ID 'route-title' not found");
    return;
  }

  routeTitle.textContent = `${displayFrom} Đến ${displayTo}`;
}




document.addEventListener("DOMContentLoaded", () => {

  document.getElementById("findBusBtn").addEventListener("click", function () {
    const from = document.getElementById("departure_point_select").value;
    const to = document.getElementById("destination_point_select").value;
    const date = document.getElementById("datepicker").value;

    if (!from || !to || !date) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Vui lòng chọn điểm khởi hành, điểm đến và ngày đi!",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    if (from === to) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Điểm khởi hành và điểm đến không được trùng nhau!",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    localStorage.setItem("from", from);
    localStorage.setItem("to", to);
    localStorage.setItem("date", date);

    updateRouteTitle();

    filterTickets();
  });
});

































function updateDate() {
  const date = document.getElementById("datepicker").value;
  localStorage.setItem("date", date);
  updateRouteTitle();
}

document.addEventListener("DOMContentLoaded", () => {
  flatpickr("#datepicker", {
    minDate: "today",
    dateFormat: "d-m-Y",
    onChange: function(selectedDates, dateStr) {
      updateDate();
    }
  });

  const from = localStorage.getItem("from");
  const to = localStorage.getItem("to");
  const date = localStorage.getItem("date");

  if (from) {
    document.getElementById("departure_point_select").value = from;
  }
  if (to) {
    const destinationSelect = document.getElementById("destination_point_select");
    const validOption = Array.from(destinationSelect.options).some(
      (option) => option.value === to
    );
    if (validOption) {
      destinationSelect.value = to;
    } else {
      console.warn(`Giá trị Điểm Đến '${to}' không tồn tại trong danh sách tùy chọn.`);
    }
  }
  if (date) {
    document.getElementById("datepicker").value = date;
  }

  // Khởi tạo hoặc cập nhật dữ liệu vé với ảnh mới
  if (!localStorage.getItem("tickets")) {
    const defaultTickets = [
      {
        time: 21,
        price: 250000,
        name: "Xuân Tráng Limousine",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "21:00",
        arrivalTime: "22:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Mộc Châu",
        seatsAvailable: "9 Chỗ Trống",
        discount: true,
        vip: true,
        image: "https://limody.vn/wp-content/uploads/2020/04/xe-xuan-trang-limousine-1.jpg"
      },
      {
        time: 13,
        price: 250000,
        name: "Xuân Tráng Limousine",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "13:15",
        arrivalTime: "17:15",
        duration: "4h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Mộc Châu",
        seatsAvailable: "9 Chỗ Trống",
        discount: true,
        vip: true,
        image: "https://limody.vn/wp-content/uploads/2020/04/xe-xuan-trang-limousine-1.jpg"
      },
      {
        time: 15,
        price: 250000,
        name: "Xuân Tráng Limousine",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "15:00",
        arrivalTime: "19:00",
        duration: "4h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Mộc Châu",
        seatsAvailable: "9 Chỗ Trống",
        discount: true,
        vip: true,
        image: "https://limody.vn/wp-content/uploads/2020/04/xe-xuan-trang-limousine-1.jpg"
      },
      {
        time: 21,
        price: 250000,
        name: "Xuân Tráng Limousine",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "21:00",
        arrivalTime: "22:30",
        duration: "1h30'",
        departureStation: "Mộc Châu",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: true,
        vip: true,
        image: "https://limody.vn/wp-content/uploads/2020/04/xe-xuan-trang-limousine-1.jpg"
      },
      {
        time: 13,
        price: 250000,
        name: "Xuân Tráng Limousine",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "13:15",
        arrivalTime: "17:15",
        duration: "4h00'",
        departureStation: "Mộc Châu",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: true,
        vip: true,
        image: "https://limody.vn/wp-content/uploads/2020/04/xe-xuan-trang-limousine-1.jpg"
      },
      {
        time: 15,
        price: 250000,
        name: "Xuân Tráng Limousine",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "15:00",
        arrivalTime: "19:00",
        duration: "4h00'",
        departureStation: "Mộc Châu",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: true,
        vip: true,
        image: "https://limody.vn/wp-content/uploads/2020/04/xe-xuan-trang-limousine-1.jpg"
      },





      {
        time: 15,
        price: 300000,
        name: "Vip Phương Huy Luxury",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "15:00",
        arrivalTime: "16:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Hải Phòng",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/07/NX-VIP-PHUONG-HUY-1.jpg" 
      },
      {
        time: 17,
        price: 300000,
        name: "Vip Phương Huy Luxury",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "17:00",
        arrivalTime: "19:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Hải Phòng",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/07/NX-VIP-PHUONG-HUY-1.jpg" 
      },
      {
        time: 9,
        price: 300000,
        name: "Vip Phương Huy Luxury",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "09:00",
        arrivalTime: "10:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Hải Phòng",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/07/NX-VIP-PHUONG-HUY-1.jpg" 
      },
      {
        time: 15,
        price: 300000,
        name: "Vip Phương Huy Luxury",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "15:00",
        arrivalTime: "16:30",
        duration: "1h30'",
        departureStation: "Hải Phòng",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/07/NX-VIP-PHUONG-HUY-1.jpg" 
      },
      {
        time: 17,
        price: 300000,
        name: "Vip Phương Huy Luxury",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "17:00",
        arrivalTime: "19:30",
        duration: "1h30'",
        departureStation: "Hải Phòng",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/07/NX-VIP-PHUONG-HUY-1.jpg" 
      },
      {
        time: 9,
        price: 300000,
        name: "Vip Phương Huy Luxury",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Limousine 9 chỗ",
        departureTime: "09:00",
        arrivalTime: "10:30",
        duration: "1h30'",
        departureStation: "Hải Phòng",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/07/NX-VIP-PHUONG-HUY-1.jpg" 
      },





      {
        time: 21,
        price: 450000,
        name: "Nhà xe Camel Travel",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "21:00",
        arrivalTime: "22:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Đà Nẵng",
        seatsAvailable: "20 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/05/NX-CAMEL-TRAVEL-1.jpg"
      },
      {
        time: 14,
        price: 450000,
        name: "Nhà xe Camel Travel",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "14:00",
        arrivalTime: "15:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Đà Nẵng",
        seatsAvailable: "20 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/05/NX-CAMEL-TRAVEL-1.jpg"
      },
      {
        time: 7,
        price: 450000,
        name: "Nhà xe Camel Travel",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "07:00",
        arrivalTime: "08:30",
        duration: "1h30'",
        departureStation: "Hà Nội",
        arrivalStation: "Đà Nẵng",
        seatsAvailable: "20 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/05/NX-CAMEL-TRAVEL-1.jpg"
      },
      {
        time: 21,
        price: 450000,
        name: "Nhà xe Camel Travel",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "21:00",
        arrivalTime: "22:30",
        duration: "1h30'",
        departureStation: "Đà Nẵng",
        arrivalStation: "Hà Nội",
        seatsAvailable: "20 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/05/NX-CAMEL-TRAVEL-1.jpg"
      },
      {
        time: 14,
        price: 450000,
        name: "Nhà xe Camel Travel",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "14:00",
        arrivalTime: "15:30",
        duration: "1h30'",
        departureStation: "Đà Nẵng",
        arrivalStation: "Hà Nội",
        seatsAvailable: "20 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/05/NX-CAMEL-TRAVEL-1.jpg"
      },
      {
        time: 7,
        price: 450000,
        name: "Nhà xe Camel Travel",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "07:00",
        arrivalTime: "08:30",
        duration: "1h30'",
        departureStation: "Đà Nẵng",
        arrivalStation: "Hà Nội",
        seatsAvailable: "20 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2024/05/NX-CAMEL-TRAVEL-1.jpg"
      },





      {
        time: 8,
        price: 300000,
        name: "Xe A Ba",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "08:00",
        arrivalTime: "10:00",
        duration: "2h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Hồ Chí Minh",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/nha-xe-a-ba.jpg"
      },
      {
        time: 10,
        price: 300000,
        name: "Xe A Ba",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "10:00",
        arrivalTime: "12:00",
        duration: "2h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Hồ Chí Minh",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/nha-xe-a-ba.jpg"
      },
      {
        time: 15,
        price: 300000,
        name: "Xe A Ba",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "15:00",
        arrivalTime: "17:00",
        duration: "2h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Hồ Chí Minh",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/nha-xe-a-ba.jpg"
      },
      {
        time: 8,
        price: 300000,
        name: "Xe A Ba",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "08:00",
        arrivalTime: "10:00",
        duration: "2h00'",
        departureStation: "Hồ Chí Minh",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/nha-xe-a-ba.jpg"
      },
      {
        time: 10,
        price: 300000,
        name: "Xe A Ba",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "10:00",
        arrivalTime: "12:00",
        duration: "2h00'",
        departureStation: "Hồ Chí Minh",
        arrivalStation: "Hà Nội",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/nha-xe-a-ba.jpg"
      },
      {
        time: 15,
        price: 300000,
        name: "Xe A Ba",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "15:00",
        arrivalTime: "17:00",
        duration: "2h00'",
        departureStation: "Hồ Chí Minh",
        arrivalStation: "Hà Nộ",
        seatsAvailable: "9 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/nha-xe-a-ba.jpg"
      },





      {
        time: 12,
        price: 250000,
        name: "Xe Phú Quý",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "12:00",
        arrivalTime: "14:00",
        duration: "2h00'",
        departureStation: "Bắc Ninh",
        arrivalStation: "Hà Nội",
        seatsAvailable: "19 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/NX-PHU-QUY-2.jpg" 
      },
      {
        time: 22,
        price: 250000,
        name: "Xe Phú Quý",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "22:00",
        arrivalTime: "24:00",
        duration: "2h00'",
        departureStation: "Bắc Ninh",
        arrivalStation: "Hà Nội",
        seatsAvailable: "19 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/NX-PHU-QUY-2.jpg" 
      },{
        time: 8,
        price: 250000,
        name: "Xe Phú Quý",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "08:00",
        arrivalTime: "10:00",
        duration: "2h00'",
        departureStation: "Bắc Ninh",
        arrivalStation: "Hà Nội",
        seatsAvailable: "19 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/NX-PHU-QUY-2.jpg" 
      },
      {
        time: 12,
        price: 250000,
        name: "Xe Phú Quý",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "12:00",
        arrivalTime: "14:00",
        duration: "2h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Bắc Ninh",
        seatsAvailable: "19 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/NX-PHU-QUY-2.jpg" 
      },
      {
        time: 22,
        price: 250000,
        name: "Xe Phú Quý",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "22:00",
        arrivalTime: "24:00",
        duration: "2h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Bắc Ninh",
        seatsAvailable: "19 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/NX-PHU-QUY-2.jpg" 
      },{
        time: 8,
        price: 250000,
        name: "Xe Phú Quý",
        rating: "4.5",
        ratingCount: "• 21 Đánh giá",
        type: "Xe 40 chỗ",
        departureTime: "08:00",
        arrivalTime: "10:00",
        duration: "2h00'",
        departureStation: "Hà Nội",
        arrivalStation: "Bắc Ninh",
        seatsAvailable: "19 Chỗ Trống",
        discount: false,
        vip: true,
        image: "https://vivutoday.com/wp-content/uploads/2023/08/NX-PHU-QUY-2.jpg" 
      },
    ];
    localStorage.setItem("tickets", JSON.stringify(defaultTickets));
  } else {
    // Cập nhật ảnh cho các nhà xe cụ thể nếu đã có dữ liệu
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    // Cập nhật cho Xuân Tráng Limousine

  }

  renderTicketsFromLocalStorage();
  updateRouteTitle();
  
  updateTimeLabel(document.getElementById("departure-time"));
  updatePriceLabel(document.getElementById("price-range"));
  filterTickets();

  // Xử lý khi nhấn "Xác nhận" trong Modal nhập số điện thoại
  document.getElementById("submitPhoneBtn").addEventListener("click", function () {
    const phone = document.getElementById("phone").value;

    if (!phone || !/^[0-9]{10}$/.test(phone)) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Vui lòng nhập số điện thoại hợp lệ (10 chữ số)!",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    const from = localStorage.getItem("from") || "Điểm Khởi Hành";
    const to = localStorage.getItem("to") || "Điểm Đến";
    const date = localStorage.getItem("date") || "";

    if (!from || !to || !date) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Vui lòng chọn điểm đi, điểm đến và ngày đi!",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    const ticketId = `TICKET${Math.floor(Math.random() * 10000).toString().padStart(4, "0")}`;
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const newBooking = {
      ticketId: ticketId,
      phone: phone,
      from: from,
      to: to,
      date: date,
    };
    bookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    const phoneModal = bootstrap.Modal.getInstance(
      document.getElementById("phoneModal")
    );
    phoneModal.hide();

    document.getElementById("ticketId").textContent = ticketId;
    const successMessage = document.querySelector("#successModal .success-message");
    successMessage.innerHTML = `
      Đã đặt vé thành công!<br />
      Mã vé của bạn là: <strong>${ticketId}</strong><br />
      Điểm đi: ${from}<br />
      Điểm đến: ${to}<br />
      Ngày đi: ${date}
    `;
  });
});

// Định nghĩa cityDisplayMap
const cityDisplayMap = {
  hanoi: "Hà Nội",
  danang: "Đà Nẵng",
  hochimin: "Hồ Chí Minh",
  "Hải Phòng": "Hải Phòng",
};
