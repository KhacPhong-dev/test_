const navItems = document.querySelectorAll('.nav-links ul li');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const text = item.textContent.trim();
        let targetPage;

        switch (text) {
            case 'TRANG CHỦ':
                targetPage = '../html/homePage.html';
                break;
            case 'GIỚI THIỆU':
                targetPage = '../html/Tittle.html';
                break;
            case 'THÔNG TIN NHÀ XE':
                targetPage = '../html/garage.html';
                break;
            case 'BẾN XE':
                targetPage = '../html/bus-station.html';
                break;
            case 'TUYẾN ĐƯỜNG':
                targetPage = '../html/route.html';
                break;
            case 'KIỂM TRA VÉ':
                targetPage = '../html/check_ticket.html';
                break;
            default:
                targetPage = '../html/index.html';
        }
        window.location.href = targetPage;
    });
});
const booking = JSON.parse(localStorage.getItem("bookings")) || [];
const checkBtn = document.querySelector(".check_ticket");
const resultBox = document.querySelector(".result");
const ticketCodeInput = document.getElementById("ticketCode");
const phoneInput = document.getElementById("phoneNumber");
const ticketCodeError = document.getElementById("ticketCodeError");
const phoneNumberError = document.getElementById("phoneNumberError");

checkBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const ticketCode = ticketCodeInput.value.trim();
  const phone = phoneInput.value.trim();
  let valid = true;

  // Xóa thông báo cũ
  ticketCodeError.textContent = "";
  phoneNumberError.textContent = "";

  // Kiểm tra mã vé
  if (!ticketCode) {
    ticketCodeError.textContent = "Vui lòng nhập mã vé.";
    valid = false;
  }

  // Kiểm tra số điện thoại
  const phoneRegex = /^[0-9]{10}$/;
  if (!phone) {
    phoneNumberError.textContent = "Vui lòng nhập số điện thoại.";
    valid = false;
  } else if (!phoneRegex.test(phone)) {
    phoneNumberError.textContent = "Số điện thoại không hợp lệ (10 chữ số).";
    valid = false;
  }

  // Nếu hợp lệ thì hiện modal kết quả
  if (valid) {
    resultBox.classList.add("active");
   const check_ticket = booking.some(
     (ticket) => ticket.ticketId === ticketCode && ticket.phone === phone
   );
   const ticketInfo = booking.find(
     (ticket) => ticket.ticketId === ticketCode && ticket.phone === phone
    );


   if (check_ticket) {
     resultBox.querySelector(".result-content").innerHTML = `
      <h2>Kết quả kiểm tra vé</h2>
      <p>Mã vé: ${ticketCode}</p>
      <p>Số điện thoại: ${phone}</p>
      <p>Điểm đi:${ticketInfo.from}</p>
      <p>Điểm đến:${ticketInfo.to}</p>
      <p>Khởi hành ngày:${ticketInfo.date}</p>
      <p>Trạng thái: Vé hợp lệ</p>
      <button class="closeModal" onclick="closeModal()">Đóng</button>
    `;
     resultBox.querySelector(".result-content").style.display = "block";
     resultBox.querySelector(".result-content").style.color = "green";
     resultBox.querySelector(".result-content").style.fontSize = "20px";
     resultBox.querySelector(".result-content").style.textAlign = "center";
     resultBox.querySelector(".result-content").style.fontWeight = "bold";
     resultBox.querySelector(".result-content").style.marginTop = "20px";
     resultBox.querySelector(".result-content").style.padding = "20px";
     resultBox.querySelector(".result-content").style.border =
       "2px solid green";
     resultBox.querySelector(".result-content").style.borderRadius = "10px";
     resultBox.querySelector(".result-content").style.backgroundColor =
       "#f0fff0";
     resultBox.querySelector(".result-content").style.boxShadow =
       "0 0 10px rgba(0, 255, 0, 0.5)";
   } else {
     resultBox.querySelector(
       ".result-content"
     ).innerHTML = `<p>Không tìm thấy thông tin vé.</p>
      <p>Mã vé: ${ticketCode}</p>
      <p>Số điện thoại: ${phone}</p>
      <p>Trạng thái: Vé không hợp lệ</p>
    <button class="closeModal" onclick="closeModal()">Đóng</button>`;
     resultBox.querySelector(".result-content").style.display = "block";
     resultBox.querySelector(".result-content").style.color = "red";
     resultBox.querySelector(".result-content").style.fontSize = "20px";
     resultBox.querySelector(".result-content").style.textAlign = "center";
     resultBox.querySelector(".result-content").style.fontWeight = "bold";
     resultBox.querySelector(".result-content").style.marginTop = "20px";
     resultBox.querySelector(".result-content").style.padding = "20px";
     resultBox.querySelector(".result-content").style.border = "2px solid red";
     resultBox.querySelector(".result-content").style.borderRadius = "10px";
     resultBox.querySelector(".result-content").style.backgroundColor =
       "#fff0f0";
     resultBox.querySelector(".result-content").style.boxShadow =
       "0 0 10px rgba(255, 0, 0, 0.5)";
   }
    // resultBox.querySelector(".result-content").innerHTML = `
    //   <h2>Kết quả kiểm tra vé</h2>
    //   <p>Mã vé: ${ticketCode}</p>
    //   <p>Số điện thoại: ${phone}</p>
    //   <p>Trạng thái: Vé hợp lệ</p>
    //   <button class="closeModal" onclick="closeModal()">Đóng</button>
    // `;
    // resultBox.querySelector(".result-content").style.display = "block";
    // resultBox.querySelector(".result-content").style.color = "green";
    // resultBox.querySelector(".result-content").style.fontSize = "20px";
    // resultBox.querySelector(".result-content").style.textAlign = "center";
    // resultBox.querySelector(".result-content").style.fontWeight = "bold";
    // resultBox.querySelector(".result-content").style.marginTop = "20px";
    // resultBox.querySelector(".result-content").style.padding = "20px";
    // resultBox.querySelector(".result-content").style.border = "2px solid green";
    // resultBox.querySelector(".result-content").style.borderRadius = "10px";
    // resultBox.querySelector(".result-content").style.backgroundColor = "#f0fff0";
    // resultBox.querySelector(".result-content").style.boxShadow = "0 0 10px rgba(0, 255, 0, 0.5)";
    
    }
});
// const closeBtn = document.querySelector(".cancel");
// closeBtn.addEventListener("click", () => {
//   resultBox.classList.remove("active");
// });
function closeModal() {
  resultBox.classList.remove("active");
}
