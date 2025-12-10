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

    let accountList = JSON.parse(localStorage.getItem('accountList')) || [
        {
            id: "1",
            username: "Nguyễn Văn Huy",
            email: "huyguyen9@gmail.com",
            dob: "30/08/2005",
            phone: "0369852147",
            password: "123456",
            role: "user"
        },
        {
            id: "2",
            username: "Nguyễn Văn Dũng",
            email: "dungnguyen9@gmail.com",
            dob: "30/08/2004",
            phone: "0369852147",
            password: "123456",
            role: "user"
        }
    ];

    function saveToLocalStorage() {
        localStorage.setItem('accountList', JSON.stringify(accountList));
    }

    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        const dobRegex = /^\d{2}\/\d{2}\/\d{4}$/;

        inputs.forEach(input => {
            const fieldName = input.name;
            const value = input.value.trim();
            let errorMessage = '';

            input.classList.remove('error');
            let errorElement = input.nextElementSibling;
            if (!errorElement || !errorElement.classList.contains('error-message')) {
                errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                input.insertAdjacentElement('afterend', errorElement);
            }
            errorElement.textContent = '';
            errorElement.classList.remove('active');

            if (!value) {
                errorMessage = `${fieldName === 'username' ? 'Họ và tên' :
                                fieldName === 'email' ? 'Email' :
                                fieldName === 'dob' ? 'Ngày sinh' :
                                fieldName === 'phone' ? 'Số điện thoại' :
                                'Mật khẩu'} không được để trống`;
            } else {
                switch (fieldName) {
                    case 'email':
                        if (!emailRegex.test(value)) errorMessage = 'Email không hợp lệ';
                        break;
                    case 'dob':
                        if (!dobRegex.test(value)) errorMessage = 'Ngày sinh phải có định dạng dd/mm/yyyy';
                        break;
                    case 'phone':
                        if (!phoneRegex.test(value)) errorMessage = 'Số điện thoại phải là 10 chữ số';
                        break;
                    case 'password':
                        if (value.length < 6) errorMessage = 'Mật khẩu phải có ít nhất 6 ký tự';
                        break;
                }
            }

            if (!errorMessage && (fieldName === 'email' || fieldName === 'phone')) {
                const isEditing = editingIndex !== null;
                const currentIndex = isEditing ? editingIndex : -1;

                const isDuplicate = accountList.some((acc, index) => {
                    if (isEditing && index == currentIndex) return false;
                    return acc[fieldName] === value;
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

    function generateNewId() {
        if (accountList.length === 0) return "1";
        const maxId = Math.max(...accountList.map(acc => parseInt(acc.id, 10)));
        return (maxId + 1).toString();
    }

    function renderTable() {
        const totalPages = Math.ceil(accountList.length / itemsPerPage);
        currentPage = Math.min(currentPage, totalPages || 1);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedList = accountList.slice(startIndex, endIndex);

        tbody.innerHTML = "";
        paginatedList.forEach((acc, index) => {
            const globalIndex = startIndex + index;
            if (acc.role !== "admin") {
                tbody.innerHTML += `
                <tr data-index="${globalIndex}">
                    <td><input type="checkbox"><span class="account-id">${acc.id}</span></td>
                    <td>${acc.username}</td>
                    <td>${acc.email}</td>
                    <td>${acc.dob}</td>
                    <td>${acc.phone}</td>
                    <td><span class="status green">user</span></td>
                    <td><i class="fa-solid fa-trash-can delete-btn"></i></td>
                    <td><i class="fa-solid fa-pen edit-btn"></i></td>
                </tr>`;
            }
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
        const totalPages = Math.ceil(accountList.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTable();
        }
    });

    addBtn.addEventListener("click", () => {
        addModal.style.display = "flex";
        addForm.reset();
        addForm.querySelectorAll('.error-message').forEach(msg => msg.textContent = '');
        addForm.querySelectorAll('input').forEach(input => input.classList.remove('error'));
    });

    addModal.querySelector(".cancel-btn").addEventListener("click", () => {
        addModal.style.display = "none";
    });

    addForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (validateForm(addForm)) {
            const data = Object.fromEntries(new FormData(addForm));
            data.id = generateNewId();
            data.role = "user";
            accountList.push(data);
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
        if (validateForm(editForm) && editingIndex !== null) {
            const updated = Object.fromEntries(new FormData(editForm));
            updated.id = accountList[editingIndex].id;
            updated.role = accountList[editingIndex].role;
            accountList[editingIndex] = updated;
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
            const acc = accountList[index];
            editingIndex = index;

            editForm.username.value = acc.username;
            editForm.email.value = acc.email;
            editForm.dob.value = acc.dob;
            editForm.phone.value = acc.phone;
            editForm.password.value = acc.password;

            editForm.querySelectorAll('.error-message').forEach(msg => msg.textContent = '');
            editForm.querySelectorAll('input').forEach(input => input.classList.remove('error'));

            editModal.style.display = "flex";
        }

        if (e.target.classList.contains("delete-btn")) {
            const acc = accountList[index];
            const modal = document.createElement("div");
            modal.className = "modal";
            modal.innerHTML = `
                <div class="modal-content">
                    <h3>Xác nhận xóa</h3>
                    <p>Bạn có chắc chắn muốn xóa tài khoản "<strong>${acc.username}</strong>" không?</p>
                    <div class="modal-buttons">
                        <button class="confirm-delete">Xóa</button>
                        <button class="cancel-btn">Hủy</button>
                    </div>
                </div>`;
            document.body.appendChild(modal);

            modal.querySelector(".cancel-btn").addEventListener("click", () => modal.remove());
            modal.querySelector(".confirm-delete").addEventListener("click", () => {
                accountList.splice(index, 1);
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
            </div>`;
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
