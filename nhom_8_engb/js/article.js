 // Hàm lấy tham số từ URL
 function getQueryParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

const busStationsData = [
    {
        title: "Bến xe Gia Lâm",
        bannerTitle: "BẾN XE GIA LÂM",
        bannerDescription: "Bến xe Gia Lâm - thông tin địa điểm, giá vé 16 hãng xe đi từ bến",
        bannerImage: "../asets/images/BX-GIA-LAM-6-2.jpg.png"
    },
    {
        title: "Bến xe Vũng Tàu",
        bannerTitle: "BẾN XE VŨNG TÀU",
        bannerDescription: "Bến xe Vũng Tàu - thông tin địa điểm, giá vé các hãng xe đi từ bến",
        bannerImage: "../asets/images/BX-TP-VUNG-TAU-1.jpg.png"
    },
    {
        title: "Bến xe Cần Thơ",
        bannerTitle: "BẾN XE CẦN THƠ",
        bannerDescription: "Bến xe Cần Thơ - thông tin địa điểm, lịch trình các nhà xe",
        bannerImage: "../asets/images/BX-CAN-THO-MOI-1.jpg.png"
    },
    {
        title: "Bến xe Thanh Hóa",
        bannerTitle: "BẾN XE THANH HÓA",
        bannerDescription: "Bến xe Thanh Hóa - thông tin địa điểm, giá vé và lịch trình",
        bannerImage: "../asets/images/1.1.png"
    },
    {
        title: "Bến xe Quy Nhơn - Bình Định",
        bannerTitle: "BẾN XE QUY NHƠN - BÌNH ĐỊNH",
        bannerDescription: "Bến xe Quy Nhơn - thông tin địa điểm, các tuyến xe khách",
        bannerImage: "../asets/images/BX-TP-VUNG-TAU-1.jpg.png"
    },
    {
        title: "Bến xe khách Quảng Bình",
        bannerTitle: "BẾN XE KHÁCH QUẢNG BÌNH",
        bannerDescription: "Bến xe Quảng Bình - thông tin địa điểm, lịch trình các tuyến",
        bannerImage: "../asets/images/1.1.png"
    },
    {
        title: "Danh sách bến xe Hà Nội",
        bannerTitle: "DANH SÁCH BẾN XE HÀ NỘI",
        bannerDescription: "Danh sách bến xe Hà Nội - thông tin các bến xe lớn tại thủ đô",
        bannerImage: "../asets/images/BX-GIA-LAM-6-1.jpg.png"
    },
    {
        title: "Bến xe tiêu biểu hai miền Nam Bắc",
        bannerTitle: "BẾN XE TIÊU BIỂU HAI MIỀN NAM BẮC",
        bannerDescription: "Bến xe tiêu biểu - thông tin các bến xe lớn hai miền Nam Bắc",
        bannerImage: "../asets/images/BX-CAN-THO-MOI-1.jpg.png"
    }
];

// Cập nhật tiêu đề, mô tả và ảnh nền khi trang tải
window.addEventListener('load', () => {
    const title = getQueryParameter('title');
    if (title) {
        const station = busStationsData.find(station => station.title === decodeURIComponent(title));
        if (station) {
            const bannerTitle = document.querySelector('.banner-content h6');
            const bannerDescription = document.querySelector('.banner-content p');
            const banner = document.querySelector('.banner');
            if (bannerTitle && bannerDescription) {
                bannerTitle.textContent = station.bannerTitle;
                bannerDescription.textContent = station.bannerDescription;
            }
            if (banner && station.bannerImage) {
                banner.style.backgroundImage = `url(${station.bannerImage})`;
            }
        }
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