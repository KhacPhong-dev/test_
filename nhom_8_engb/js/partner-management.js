document.addEventListener("DOMContentLoaded", function () {
    const tbody = document.querySelector("table tbody");
    const addBtn = document.querySelector(".function button:last-child");
    const addModal = document.getElementById("add-modal");
    const addForm = document.getElementById("add-account-form");
    const editModal = document.getElementById("edit-modal");
    const editForm = document.getElementById("edit-account-form");
    const logoutBtn = document.querySelector(".account i.fa-arrow-right-from-bracket");
    const prevBtn = document.querySelector(".pagination button:first-child");
    const nextBtn = document.querySelector(".pagination button:last-child");
    const pageSpan = document.querySelector(".pagination span");
    const successMessage = document.getElementById("success-message");
    let editingIndex = null;
    let currentPage = 1;
    const itemsPerPage = 5;

    let partnerList = JSON.parse(localStorage.getItem('partnerList')) || [
        {
            company: "Công ty TNHH Du lịch Ánh Sao",
            contact: "Trần Văn Hùng",
            email: "anhsaotour@gmail.com",
            phone: "0987654321",
            status: "Đang hợp tác"
        },
        {
            company: "Công ty CP Lữ hành Việt",
            contact: "Nguyễn Thị Mai",
            email: "luhanhviet@gmail.com",
            phone: "0912345678",
            status: "Tạm dừng"
        },
        {
            company: "Công ty TNHH Vận tải Nam Phong",
            contact: "Lê Minh Tuấn",
            email: "namphong@gmail.com",
            phone: "0935123456",
            status: "Đang hợp tác"
        },
        {
            company: "Công ty Du lịch Biển Xanh",
            contact: "Phạm Hồng Anh",
            email: "bienxanh@gmail.com",
            phone: "0978123456",
            status: "Đang hợp tác"
        }
    ];

    function saveToLocalStorage() {
        localStorage.setItem('partnerList', JSON.stringify(partnerList));
    }

    // Hàm validate form
    function validatePartnerForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll("input, select");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{10}$/;

        inputs.forEach(input => {
            const fieldName = input.name;
            const value = input.value.trim();
            let errorMessage = '';

            // Xóa trạng thái lỗi trước đó
            input.classList.remove('error');
            let errorElement = input.nextElementSibling;
            if (!errorElement || !errorElement.classList.contains('error-message')) {
                errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                input.insertAdjacentElement('afterend', errorElement);
            }
            errorElement.textContent = '';
            errorElement.classList.remove('active');

            // Kiểm tra các điều kiện cơ bản
            if (!value) {
                errorMessage = `${fieldName === 'name' ? 'Tên công ty' : 
                               fieldName === 'contact' ? 'Người liên hệ' : 
                               fieldName === 'email' ? 'Email' : 
                               fieldName === 'phone' ? 'Số điện thoại' : 'Trạng thái'} không được để trống`;
            } else if (fieldName === 'email' && !emailRegex.test(value)) {
                errorMessage = 'Email không hợp lệ';
            } else if (fieldName === 'phone' && !phoneRegex.test(value)) {
                errorMessage = 'Số điện thoại phải là 10 chữ số';
            } else if (fieldName === 'status' && !['Đang hợp tác', 'Tạm dừng'].includes(value)) {
                errorMessage = 'Vui lòng chọn trạng thái hợp lệ';
            }

            // Kiểm tra trùng email hoặc phone
            if (!errorMessage && (fieldName === 'email' || fieldName === 'phone')) {
                const isEditing = editingIndex !== null;
                const currentIndex = isEditing ? editingIndex : -1;

                // Kiểm tra xem email hoặc phone đã tồn tại trong partnerList chưa
                const isDuplicate = partnerList.some((partner, index) => {
                    if (isEditing && index === currentIndex) return false;
                    return partner[fieldName === 'email' ? 'email' : 'phone'] === value;
                });

                if (isDuplicate) {
                    errorMessage = `${fieldName === 'email' ? 'Email' : 'Số điện thoại'} đã tồn tại`;
                }
            }

            if (errorMessage) {
                input.classList.add('error');
                errorElement.textContent = errorMessage;
                errorElement.classList.add('active');
                isValid = false;
            }
        });

        return isValid;
    }

    function renderTable() {
        const totalPages = Math.ceil(partnerList.length / itemsPerPage);
        currentPage = Math.min(currentPage, totalPages || 1);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedList = partnerList.slice(startIndex, endIndex);

        tbody.innerHTML = "";
        paginatedList.forEach((partner, index) => {
            const globalIndex = startIndex + index;
            tbody.innerHTML += `
                <tr data-index="${globalIndex}">
                    <td>${partner.company}</td>
                    <td>${partner.contact}</td>
                    <td>${partner.email}</td>
                    <td>${partner.phone}</td>
                    <td><span class="status ${partner.status === 'Đang hợp tác' ? 'green' : 'orange'}">${partner.status}</span></td>
                    <td><i class="fa-solid fa-trash-can delete-btn"></i></td>
                    <td><i class="fa-solid fa-pen edit-btn"></i></td>
                </tr>
            `;
        });

        pageSpan.textContent = `Trang ${currentPage} / ${totalPages || 1}`;
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    }

    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
        }
    });

    nextBtn.addEventListener("click", () => {
        const totalPages = Math.ceil(partnerList.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTable();
        }
    });

    addBtn.addEventListener("click", () => {
        addModal.style.display = "flex";
        addForm.reset();
        // Reset các thông báo lỗi
        addForm.querySelectorAll('.error-message').forEach(msg => {
            msg.textContent = '';
            msg.classList.remove('active');
        });
        addForm.querySelectorAll('input, select').forEach(input => input.classList.remove('error'));
    });

    addModal.querySelector(".cancel-btn").addEventListener("click", () => {
        addModal.style.display = "none";
    });

    addForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (validatePartnerForm(addForm)) {
            const data = Object.fromEntries(new FormData(addForm));
            partnerList.push({
                company: data.name,
                contact: data.contact,
                email: data.email,
                phone: data.phone,
                status: data.status
            });
            saveToLocalStorage();
            addModal.style.display = "none";
            renderTable();
            showSuccess("Thêm thành công!");
        }
    });

    editModal.querySelector(".cancel-btn").addEventListener("click", () => {
        editModal.style.display = "none";
        editingIndex = null;
    });

    editForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (editingIndex === null) return;
        if (validatePartnerForm(editForm)) {
            const updated = Object.fromEntries(new FormData(editForm));
            partnerList[editingIndex] = {
                company: updated.name,
                contact: updated.contact,
                email: updated.email,
                phone: updated.phone,
                status: updated.status
            };
            saveToLocalStorage();
            editModal.style.display = "none";
            editingIndex = null;
            renderTable();
            showSuccess("Sửa thành công!");
        }
    });

    tbody.addEventListener("click", function (e) {
        const row = e.target.closest("tr");
        if (!row) return;
        const index = row.dataset.index;

        if (e.target.classList.contains("edit-btn")) {
            const partner = partnerList[index];
            editingIndex = index;

            editForm.name.value = partner.company;
            editForm.contact.value = partner.contact;
            editForm.email.value = partner.email;
            editForm.phone.value = partner.phone;
            editForm.status.value = partner.status;

            // Reset các thông báo lỗi
            editForm.querySelectorAll('.error-message').forEach(msg => {
                msg.textContent = '';
                msg.classList.remove('active');
            });
            editForm.querySelectorAll('input, select').forEach(input => input.classList.remove('error'));

            editModal.style.display = "flex";
        }

        if (e.target.classList.contains("delete-btn")) {
            const partner = partnerList[index];
            const modal = document.createElement("div");
            modal.className = "modal";
            modal.innerHTML = `
                <div class="modal-content">
                    <h3>Xác nhận xóa</h3>
                    <p>Bạn có chắc chắn muốn xóa đối tác "<strong>${partner.company}</strong>" không?</p>
                    <div class="modal-buttons">
                        <button class="confirm-delete">Xóa</button>
                        <button class="cancel-btn">Hủy</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            modal.querySelector(".cancel-btn").addEventListener("click", () => modal.remove());
            modal.querySelector(".confirm-delete").addEventListener("click", () => {
                partnerList.splice(index, 1);
                saveToLocalStorage();
                modal.remove();
                renderTable();
                showSuccess("Xóa thành công!");
            });
        }
    });

    logoutBtn.addEventListener("click", () => {
        const modal = document.createElement("div");
        modal.className = "modal";
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Xác nhận đăng xuất</h3>
                <p>Bạn có chắc chắn muốn đăng xuất không?</p>
                <div class="modal-buttons">
                    <button class="confirm-logout">Đăng xuất</button>
                    <button class="cancel-btn">Hủy</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector(".cancel-btn").addEventListener("click", () => modal.remove());
        modal.querySelector(".confirm-logout").addEventListener("click", () => {
            window.location.href = "../html/login.html";
        });
    });

    renderTable();

    function showSuccess(message) {
        successMessage.textContent = message;
        successMessage.style.display = "block";
        setTimeout(() => {
            successMessage.style.display = "none";
        }, 2000);
    }
});