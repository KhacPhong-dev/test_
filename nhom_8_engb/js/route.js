const hamburgerMenu = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.nav-links');
const searchIcons = document.querySelectorAll('.search-icon');
const pagination = document.querySelector('.pagination');
const listCard = document.querySelector('.list-card');

// Danh sách tuyến đường
const originalRoutes = [
    {
        title: "Đặt vé xe tuyến Bến xe Ngã Tư Ga đi Bắc Giang",
        image: "../asets/images/nha-xe-minh-ha-tuyen-ben-xe-nga-tu-ga-di-bac-giang-414x283.jpg.png",
        description: "Bạn đang tìm kiếm một chuyến xe chất lượng cao từ Bến xe Ngã Tư..."
    },
    {
        title: "Đặt vé xe tuyến Sài Gòn đi Rạch Giá - Kiên Giang",
        image: "../asets/images/nha-xe-tu-tien-tuyen-sai-gon-di-kien-rach-gia-kien-giang-414x283.jpg.png",
        description: "Bạn đang tìm kiếm phương tiện di chuyển thuận tiện và nhanh chóng giữa Sài Gòn..."
    },
    {
        title: "Tuyến Sài Gòn đi Cam Ranh Khánh Hòa",
        image: "../asets/images/NX-TRA-LAN-VIEN-e1712287293178.jpg.png",
        description: "Top 10 nhà xe tuyến Sài Gòn đi Cam Ranh Khánh Hòa được đánh giá..."
    },
    {
        title: "Đặt vé xe Bình Thuận đi Cam Ranh - Khánh Hòa",
        image: "../asets/images/nha-xe-phuc-an-express-binh-thuan-cam-ranh.webp-414x297.png",
        description: "Bạn đang tìm kiếm chuyến xe chất lượng trên tuyến đường Bình Thuận..."
    },
    {
        title: "Top 8 nhà xe từ Bến xe Gia Lai đi Sài Gòn",
        image: "../asets/images/nha-xe-tuan-hiep-ben-xe-duc-long-gia-lai-sai-gon.jpg-414x298.jpg.png",
        description: "Bạn đang tìm kiếm một chuyến xe chất lượng cao từ Bến xe Ngã Tư..."
    },
    {
        title: "Vé xe từ bến xe phía nam Buôn Ma Thuột đi Sài Gòn",
        image: "../asets/images/nha-xe-minh-anh-ben-xe-phia-nam-buon-ma-thuot-di-sai-gon-1-414x283.jpg.png",
        description: "Bạn đang tìm kiếm phương tiện di chuyển thuận tiện và nhanh chóng giữa Sài Gòn..."
    },
    {
        title: "Đặt vé xe tuyến Hà Nội đi Vân Đồn - Quảng Ninh",
        image: "../asets/images/NX-PHUC-XUYEN-e1704868882137-414x297.jpg.png",
        description: "Top 10 nhà xe tuyến Sài Gòn đi Cam Ranh Khánh Hòa được đánh giá..."
    },
    {
        title: "Đặt vé xe từ Vũng Tàu đi Sân bay Tân Sơn Nhất",
        image: "../asets/images/NX-VIE.jpg.png",
        description: "Bạn đang tìm kiếm chuyến xe chất lượng trên tuyến đường Bình Thuận..."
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

// Tạo danh sách tuyến đường trộn
const itemsPerPage = 8;
const totalPages = 10;
const totalItems = itemsPerPage * totalPages;
let routes = [];
while (routes.length < totalItems) {
    routes = routes.concat(shuffleArray(originalRoutes));
}
routes = routes.slice(0, totalItems);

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
            loadRoutes(currentPage);
            renderPagination();
        });
    });
}

function loadRoutes(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const routesToShow = routes.slice(start, end);
    const html = routesToShow.map((route, index) => `
        <div class="card" data-title="${encodeURIComponent(route.title)}">
            <img src="${route.image}" alt="${route.title}">
            <div class="card-content">
                <div class="card-title">${route.title}</div>
                <div class="card-address">
                    <p>${route.description}</p>
                </div>
            </div>
        </div>
    `).join('');
    
    if (listCard) {
        listCard.innerHTML = html || '<p>Không có dữ liệu để hiển thị.</p>';
        const cards = listCard.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const title = card.getAttribute('data-title');
                window.location.href = `../html/articleRoute.html?title=${title}`;
            });
        });
    }
}

window.addEventListener('load', () => {
    loadRoutes(1);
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