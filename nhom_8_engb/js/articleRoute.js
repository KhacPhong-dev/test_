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

// Hàm lấy tham số từ URL
function getQueryParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Cập nhật tiêu đề, mô tả và ảnh nền khi trang tải
window.addEventListener('load', () => {
    const title = getQueryParameter('title');
    if (title) {
        const route = originalRoutes.find(r => r.title === decodeURIComponent(title));
        if (route) {
            const bannerTitle = document.querySelector('.banner-content h6');
            const bannerDescription = document.querySelector('.banner-content p');
            const banner = document.querySelector('.banner');
            if (bannerTitle && bannerDescription) {
                bannerTitle.textContent = route.title.toUpperCase();
                bannerDescription.textContent = route.description;
            }
            if (banner && route.image) {
                banner.style.backgroundImage = `url(${route.image})`;
            }
        } else {
            console.error('Không tìm thấy tuyến đường với tiêu đề:', title);
        }
    } else {
        console.error('Không có tham số title trong URL');
    }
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