const hamburgerMenu = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.nav-links');
const searchIcons = document.querySelectorAll('.search-icon');
const pagination = document.querySelector('.pagination');
const listCard = document.querySelector('.list-card');

const originalGarages = [
    {
        title: "Nhà xe Thanh Nhung",
        image: "../asets/images/nha-xe-thanh-nhung-bac-giang-lao-cai-414x297.jpg.png",
        description: "Trụ sở chính: 446 Xương Giang, P. Ngô Quyền, Tp. Bắc Giang,..."
    },
    {
        title: "Nhà xe Xuân Quỳnh",
        image: "../asets/images/nha-xe-xuan-quynh-e1732075961539-414x297.jpg.png",
        description: "Trụ sở chính: 38 Bùi Thị Xuân, P. Lê Thanh Nghị, Hải Phòng"
    },
    {
        title: "Nhà xe Quang Giang (Quang Tuyến)",
        image: "../asets/images/nha-xe-quang-giang-1-414x297.jpg.png",
        description: "Trụ sở chính: 101 Nguyễn Trãi, P. Nguyễn Trãi, TP. Hà Giang,..."
    },
    {
        title: "Nhà xe Văn Năm",
        image: "../asets/images/nha-xe-van-nam-414x298.jpg.png",
        description: "Trụ sở chính: X. Phượng Vĩ, H. Cẩm Khê, Phú Thọ"
    },
    {
        title: "Nhà xe Chí Tâm",
        image: "../asets/images/nha-xe-chi-tam-414x297.jpg.png",
        description: "Trụ sở chính: Thôn Tân Lập 4, X. Pơng Đrang, H. Krông Búk, Đắk Lắk"
    },
    {
        title: "Nhà xe Hồng Thịnh",
        image: "../asets/images/nha-xe-hong-thinh-1-e1732000217142-414x298.jpg.png",
        description: "Trụ sở chính: 62 Phạm Văn Đồng, Tổ 1, P. Hưng Thành, Tuyên Quang"
    },
    {
        title: "Nhà xe Bính Hà",
        image: "../asets/images/nha-xe-binh-ha-nam-dinh-vinh-phuc-414x297.jpg.png",
        description: "Trụ sở chính: Quốc Lộ 21B, X. Hải Quang, H. Hải Hậu, Nam Định"
    },
    {
        title: "Nhà xe Khang Phát",
        image: "../asets/images/nha-xe-van-nam-414x298.jpg (1).png",
        description: "Trụ sở chính: 238 Nguyễn Tất Thành, TT Krông Kmar,..."
    }
];

// Hàm trộn
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Tạo danh sách nhà xe trộn
const itemsPerPage = 8;
const totalPages = 10;
const totalItems = itemsPerPage * totalPages;
let garages = [];
while (garages.length < totalItems) {
    garages = garages.concat(shuffleArray(originalGarages));
}
garages = garages.slice(0, totalItems);

let currentPage = 1;

// 1. Toggle menu
if (hamburgerMenu && navLinks) {
    hamburgerMenu.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}

function renderPagination() {
    let pages = [];
    pages.push(`<li class="prev" ${currentPage === 1 ? 'disabled' : ''}><</li>`);
    let startPage = Math.max(1, currentPage - 1);
    let endPage = Math.min(totalPages - 1, startPage + 3);
    if (endPage === totalPages - 1) {
        startPage = Math.max(1, endPage - 3);
    }
    for (let i = startPage; i <= endPage; i++) {
        pages.push(`<li class="${i === currentPage ? 'active' : ''}">${i}</li>`);
    }
    if (endPage < totalPages - 1) {
        pages.push('<li>...</li>');
    }
    pages.push(`<li class="${currentPage === totalPages ? 'active' : ''}">${totalPages}</li>`);
    pages.push(`<li class="next" ${currentPage === totalPages ? 'disabled' : ''}>></li>`);
    
    // Cập nhật HTML pagination
    if (pagination) {
        pagination.innerHTML = pages.join('');
    }
    // Thêm sự kiện cho các item pagination
    const paginationItems = document.querySelectorAll('.pagination li');
    paginationItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const text = item.textContent;
            
            if (text === '<' && currentPage > 1) {
                currentPage--;
            } else if (text === '>' && currentPage < totalPages) {
                currentPage++;
            } else if (!isNaN(text)) {
                currentPage = parseInt(text);
            }
            loadGarages(currentPage);
            renderPagination();
        });
    });
}

function loadGarages(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const garagesToShow = garages.slice(start, end);
    const html = garagesToShow.map(garage => `
        <div class="card">
            <img src="${garage.image}" alt="${garage.title}">
            <div class="card-content">
                <div class="card-title">${garage.title}</div>
                <div class="card-address">
                    <p><i class="fa-solid fa-map-location-dot" style="color: #3d54a5;"></i>${garage.description}</p>
                </div>
            </div>
        </div>
    `).join('');
    if (listCard) {
        listCard.innerHTML = html || '<p>Không có dữ liệu để hiển thị.</p>';
    }
}
window.addEventListener('load', () => {
    loadGarages(1);
    renderPagination();
});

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