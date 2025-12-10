let posts = [
  {
    title: "Xe giường nằm cao cấp Cà Mau-Kon Tum",
    desc: "Số 76, tổ 11, P. Tân Thanh, Tp. Điện Biên Phủ, Điện Biên",
    img: "/image/nha-xe-an-hoa-hiep-ca-mau-kon-tum.jpg.png",
    author: "Nguyễn Thị Lệ",
    date: "06/05/2025"
  },
  {
    title: "Nhà xe Vũ Linh Limousine chất lượng",
    desc: "522 Hoàng Văn Thụ, P. 4, Q. Tân Bình,<br>TP. Hồ Chí Minh.",
    img: "/image/nha-xe-vu-linh-limousine-chat-luong.png.png",
    author: "Vũ Trường Linh",
    date: "01/04/2025"
  },
  {
    title: "Nhà xe Đại Duy tuyến 215",
    desc: "08 Đoàn Thị Điểm, Tp. PR - TC,Ninh Thuận (gần Cafe Dư Âm)",
    img: "/image/tuyen-sai-gon-nha-trang.webp.png",
    author: "Lê Hồng Sơn",
    date: "24/04/2024"
  },
  {
    title: "Nhà xe Toàn Thắng",
    desc: "X. Sơn Tây, H. Hương Sơn, Hà Tĩnh",
    img: "/image/nha-xe-toan-thang-vung-tau.jpg.png",
    author: "Đinh Quang Huy",
    date: "10/03/2025"
  },
  {
    title: "Nhà xe Futa Hà Sơn",
    desc: "1 Đường Tô Hiến Thành, Phường 3, Thành phố Đà Lạt, Lâm Đồng, Việt Nam",
    img: "/image/nha-xe-futa-ha-son.jpg.png",
    author: "Nguyễn Thành Long",
    date: "30/4/1975"
  }
];

localStorage.setItem("posts", JSON.stringify(posts));
// Chuyển "dd/mm/yyyy" -> "yyyy-mm-dd" (cho input type=date)
function formatDMYToYMD(dateStr) {
  let [day, month, year] = dateStr.split('/');
  return `${year}-${month.padStart(2,'0')}-${day.padStart(2,'0')}`;
}

// Chuyển "yyyy-mm-dd" -> "dd/mm/yyyy" (cho hiển thị)
function formatYMDToDMY(dateStr) {
  let [year, month, day] = dateStr.split('-');
  return `${day.padStart(2,'0')}/${month.padStart(2,'0')}/${year}`;
}


// Lưu vào localStorage
let editingRow = null;

function renderTable() {
  let tbody = document.querySelector("tbody");
  tbody.innerHTML = ""; // Xóa hết nội dung cũ

  let storedPosts = localStorage.getItem("posts");
  if (!storedPosts) return;

  let postsArray = JSON.parse(storedPosts);

  postsArray.forEach(post => {
    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${post.title}</td>
      <td>${post.desc}</td>
      <td><img src="${post.img}" alt="" style="max-width:100px; max-height:60px;"></td>
      <td>${post.author}</td>
      <td>${post.date}</td>
      <td class="actions">
        <i class="fa-solid fa-pen-to-square"></i>
        <i class="fa-solid fa-trash"></i>
      </td>
    `;

    tbody.appendChild(tr);
  });

  // Gắn lại sự kiện cho các nút sửa/xóa
  getAllRows().forEach(attachActionEvents);

  showPage(currentPage);
}

document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("posts")) {
    localStorage.setItem("posts", JSON.stringify(posts));
  }
  renderTable();

  let dateInput = document.getElementById("date");
  let today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
});

document.getElementById("searchInput").addEventListener("input", function () {
  let keyword = this.value.toLowerCase().trim();
  let tableRows = document.querySelectorAll("table tbody tr");

  tableRows.forEach(row => {
    let author = row.cells[3].textContent.toLowerCase();
    row.style.display = author.includes(keyword) ? "" : "none";
  });
});

let logoutBtn = document.getElementById('logoutBtn');
let logoutConfirm = document.getElementById('logoutConfirm');
let confirmLogout = document.getElementById('confirmLogout');
let cancelLogout = document.getElementById('cancelLogout');

logoutBtn.addEventListener('click', () => {
  logoutConfirm.style.display = 'flex';
});

cancelLogout.addEventListener('click', () => {
  logoutConfirm.style.display = 'none';
});

confirmLogout.addEventListener('click', () => {
  window.location.href = "/html/login.html"; 
});

let postsPerPage = 4;
let currentPage = 1;

function getAllRows() {
  return Array.from(document.querySelectorAll("tbody tr"));
}

function showPage(page) {
  let rows = getAllRows();
  let totalPages = Math.ceil(rows.length / postsPerPage);
  currentPage = Math.max(1, Math.min(page, totalPages)); 

  let start = (currentPage - 1) * postsPerPage;
  let end = start + postsPerPage;

  rows.forEach((row, index) => {
    row.style.display = index >= start && index < end ? '' : 'none';
  });

  document.getElementById("pageNum").textContent = `Trang ${currentPage}`;
  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = currentPage === totalPages;
}

document.getElementById("prevBtn").addEventListener("click", () => showPage(currentPage - 1));
document.getElementById("nextBtn").addEventListener("click", () => showPage(currentPage + 1));
showPage(currentPage);

document.querySelector(".btn").addEventListener("click", () => {
  document.getElementById("formTitle").textContent = "Thêm bài viết";
  document.getElementById("postForm").reset();
  editingRow = null;
  document.getElementById("modal").style.display = "flex";
});

document.getElementById("cancelBtn").addEventListener("click", () => {
  document.getElementById("modal").style.display = "none";
});

document.getElementById("postForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Xóa lỗi cũ
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  let isValid = true;

    // Lấy dữ liệu từ form
  let title = document.getElementById("title").value.trim();
  let desc = document.getElementById("desc").value.trim();
  let img = document.getElementById("img").value.trim();
  let author = document.getElementById("author").value.trim();
  let dateInput = document.getElementById("date").value; // 'yyyy-mm-dd'

  // Chuyển dateInput về format 'dd/mm/yyyy' để lưu và hiển thị
  let date = formatYMDToDMY(dateInput);

  if (!title) {
    document.getElementById("titleError").textContent = "Tiêu đề không được để trống.";
    isValid = false;
  }

  if (!desc) {
    document.getElementById("descError").textContent = "Mô tả không được để trống.";
    isValid = false;
  }

  if (!img) {
    document.getElementById("imgError").textContent = "URL hình ảnh không được để trống.";
    isValid = false;
  }

  if (!author) {
    document.getElementById("authorError").textContent = "Người đăng không được để trống.";
    isValid = false;
  }

  if (!date) {
    document.getElementById("dateError").textContent = "Vui lòng chọn ngày đăng.";
    isValid = false;
  }
  if (date) {
    let selectedDate = new Date(date);
    let now = new Date();
    now.setHours(0, 0, 0, 0);

    if (selectedDate < now) {
      document.getElementById("dateError").textContent = "Ngày đăng không được là quá khứ.";
      isValid = false;
    }
  }

  if (!isValid) return;

  let today = new Date().toLocaleDateString("vi-VN");

  // Lấy mảng posts từ localStorage
  let postsArray = JSON.parse(localStorage.getItem("posts")) || [];

  if (editingRow) {
    // Sửa bài viết
    document.getElementById("addModal").style.display = "flex";

    document.getElementById("confirmAdd").onclick = () => {
      editingRow.children[0].textContent = title;
      editingRow.children[1].textContent = desc;
      editingRow.children[2].querySelector("img").src = img;
      editingRow.children[3].textContent = author;
      editingRow.children[4].textContent = date;  // dùng date chuẩn dd/mm/yyyy

     let index = getAllRows().indexOf(editingRow);
      if (index > -1) {
        let postsArray = JSON.parse(localStorage.getItem("posts")) || [];
        postsArray[index] = { title, desc, img, author, date };
        localStorage.setItem("posts", JSON.stringify(postsArray));
      }

      editingRow = null;
      document.getElementById("modal").style.display = "none";
      document.getElementById("addModal").style.display = "none";

      // Hiện modal thành công
      let successModalEdit = document.getElementById("successModalEdit");
      successModalEdit.style.display = "block";
      setTimeout(() => { successModalEdit.style.display = "none"; }, 2000);

      renderTable();
    };

    document.getElementById("cancelAdd").onclick = () => {
      document.getElementById("addModal").style.display = "none";
    };

  } else {
    // Thêm bài viết mới
    let postsArray = JSON.parse(localStorage.getItem("posts")) || [];
    postsArray.push({ title, desc, img, author, date }); // date chuẩn dd/mm/yyyy
    localStorage.setItem("posts", JSON.stringify(postsArray));

    // Thêm hàng mới vào bảng
    let newRow = document.createElement("tr");
    newRow.innerHTML = `
      <td>${title}</td>
      <td>${desc}</td>
      <td><img src="${img}" alt="" style="max-width:100px; max-height:60px;"></td>
      <td>${author}</td>
      <td>${date}</td>
      <td class="actions">
        <i class="fa-solid fa-pen-to-square"></i>
        <i class="fa-solid fa-trash"></i>
      </td>
    `;
    document.querySelector("tbody").appendChild(newRow);
    attachActionEvents(newRow);
    showPage(currentPage);
  }

  document.getElementById("modal").style.display = "none";
});

function attachActionEvents(row) {
  row.querySelector(".fa-trash").addEventListener("click", () => {
    let deleteModal = document.getElementById("deleteModal");
    deleteModal.style.display = "flex";

    document.getElementById("cancelDelete").onclick = () => {
      deleteModal.style.display = "none";
    };

    document.getElementById("confirmDelete").onclick = () => {
      // Xóa dữ liệu trong localStorage
      let index = getAllRows().indexOf(row);
      if (index > -1) {
        let postsArray = JSON.parse(localStorage.getItem("posts")) || [];
        postsArray.splice(index, 1);
        localStorage.setItem("posts", JSON.stringify(postsArray));
      }

      row.remove();
      deleteModal.style.display = "none";
      showPage(currentPage);

      // Hiện modal xoá thành công
      let successModal = document.getElementById("successModal");
      successModal.style.display = "block";
      setTimeout(() => { successModal.style.display = "none"; }, 2000);
    };
  });

  row.querySelector(".fa-pen-to-square").addEventListener("click", () => {
    editingRow = row;
    document.getElementById("formTitle").textContent = "Sửa bài viết";
    document.getElementById("title").value = row.children[0].textContent;
    document.getElementById("desc").value = row.children[1].textContent;
    document.getElementById("img").value = row.children[2].querySelector("img").src;
    document.getElementById("author").value = row.children[3].textContent;
    document.getElementById("date").value = formatDMYToYMD(row.children[4].textContent);
    document.getElementById("modal").style.display = "flex";
  });
}

// Gắn sự kiện cho các hàng đã có khi load trang
getAllRows().forEach(attachActionEvents);
