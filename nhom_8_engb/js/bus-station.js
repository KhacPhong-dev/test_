const hamburgerMenu = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.nav-links');
const searchIcons = document.querySelectorAll('.search-icon');
const pagination = document.querySelector('.pagination');
const listCard = document.querySelector('.list-card');
const mobileSearchInput = document.querySelector('#mobile-search-input');

// Danh sách bến xe
const originalBusStations = [
    {
        title: "Bến xe Gia Lâm",
        image: "../asets/images/BX-GIA-LAM-6-1.jpg.png",
        description: "Hà Nội có nghĩa là được bao quanh bởi các con sông, tên gọi này phản ánh vị trí..."
    },
    {
        title: "Bến xe khách Quảng Bình",
        image: "../asets/images/1.1.png",
        description: "Đây là tỉnh thuộc vùng Duyên Hải Bắc Trung Bộ, được nhiều người biết đến qua..."
    },
    {
        title: "Bến xe Cần Thơ",
        image: "../asets/images/BX-CAN-THO-MOI-1.jpg.png",
        description: "Cần Thơ đang ngày càng phát triển và thay đổi về mọi mặt, theo đó ngành du lịch..."
    },
    {
        title: "Bến xe Vũng Tàu",
        image: "../asets/images/BX-TP-VUNG-TAU-1.jpg.png",
        description: "Vũng Tàu là thành phố thuộc tỉnh Bà Rịa - Vũng Tàu, nằm ở vùng Đông Nam Bộ với..."
    },
    {
        title: "Danh sách bến xe Hà Nội",
        image: "../asets/images/BX-GIA-LAM-6-1.jpg.png",
        description: "Hà Nội là một thành phố thủ đô sầm uất của Việt Nam, nói về Hà Nội khá nhiều d..."
    },
    {
        title: "Bến xe Thanh Hóa",
        image: "../asets/images/1.1.png",
        description: "Thanh Hóa là vùng đất nổi tiếng với nhiều cảnh đẹp hùng vĩ, cũng là quê hương của..."
    },
    {
        title: "Bến xe tiêu biểu hai miền Nam Bắc",
        image: "../asets/images/BX-CAN-THO-MOI-1.jpg.png",
        description: "Từ lâu “bến xe khách” được biết đến là trung tâm kết nối giao thương giữa các v..."
    },
    {
        title: "Bến xe Quy Nhơn - Bình Định",
        image: "../asets/images/BX-TP-VUNG-TAU-1.jpg.png",
        description: "Bình Định thuộc vùng Duyên hải Nam Trung bộ có diện tích tự nhiên rộng lớn..."
    }
];

//trộn card
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Tạo danh sách bến xe trộn
const itemsPerPage = 8;
const totalPages = 10;
const totalItems = itemsPerPage * totalPages;
let busStations = [];
while (busStations.length < totalItems) {
    busStations = busStations.concat(shuffleArray(originalBusStations));
}
busStations = busStations.slice(0, totalItems);
let currentPage = 1;
function getQueryParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

//Toggle menu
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
    if (pagination) {
        pagination.innerHTML = pages.join('');
    }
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
            loadBusStations(currentPage);
            renderPagination();
        });
    });
}
function loadBusStations(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const stationsToShow = busStations.slice(start, end);

    const html = stationsToShow.map(station => `
        <div class="card" data-title="${station.title}">
            <img src="${station.image}" alt="${station.title}">
            <div class="card-content">
                <div class="card-title">${station.title}</div>
                <div class="card-address">
                    <p>${station.description}</p>
                </div>
            </div>
        </div>
    `).join('');

    if (listCard) {
        listCard.innerHTML = html || '<p>Không có dữ liệu để hiển thị.</p>';

        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const title = card.getAttribute('data-title');
                window.location.href = `../html/article.html?title=${encodeURIComponent(title)}`;
            });
        });
    }
}

window.addEventListener('load', () => {
    loadBusStations(1);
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