// Hồ sơ người chơi: xu, hạng, nhiệm vụ ngày — lưu cục bộ trên máy. © Nguyen Khang MEDIA
(function () {
  const LETTERS = ['K', 'J', 'I', 'H', 'G', 'F', 'E', 'D', 'C', 'B', 'A'];
  const SUBS = ['−', '', '+']; // −, (giữa), +
  const LADDER = [];
  LETTERS.forEach((L) => SUBS.forEach((s) => LADDER.push(L + s)));
  const TOP = LADDER.length - 1;
  let KEY = 'bt-profile-v2-guest', onSave = null;
  const ALL_AVS = [
    { k: 'blue', name: 'Chàng trai', price: 0, tier: 'Cơ bản' },
    { k: 'red', name: 'Cô gái', price: 0, tier: 'Cơ bản' },
    { k: 'green', name: 'Anh râu', price: 0, tier: 'Cơ bản' },
    { k: 'gold', name: 'Tóc vàng', price: 0, tier: 'Cơ bản' },
    { k: 'purple', name: 'Bé gái', price: 0, tier: 'Cơ bản' },
    { k: 'teal', name: 'Cậu bé', price: 0, tier: 'Cơ bản' },
    { k: 'pink', name: 'Bà ngoại', price: 0, tier: 'Cơ bản' },
    { k: 'grey', name: 'Ông nội', price: 0, tier: 'Cơ bản' },
    { k: 's01', name: 'Mèo cam', price: 200, tier: 'Thường', theme: 'Thú cưng' },
    { k: 's02', name: 'Cún con', price: 400, tier: 'Thường', theme: 'Thú cưng' },
    { k: 's03', name: 'Ếch xanh', price: 600, tier: 'Thường', theme: 'Thú cưng' },
    { k: 's04', name: 'Gấu trúc', price: 900, tier: 'Thường', theme: 'Thú cưng' },
    { k: 's05', name: 'Cánh cụt', price: 1300, tier: 'Thường', theme: 'Thú cưng' },
    { k: 's06', name: 'Cáo lửa', price: 1800, tier: 'Thường', theme: 'Thú cưng' },
    { k: 's07', name: 'Hổ vằn', price: 2400, tier: 'Bạc', theme: 'Thú hoang' },
    { k: 's08', name: 'Sư tử', price: 3200, tier: 'Bạc', theme: 'Thú hoang' },
    { k: 's09', name: 'Sói xám', price: 4200, tier: 'Bạc', theme: 'Thú hoang' },
    { k: 's10', name: 'Cú đêm', price: 5500, tier: 'Bạc', theme: 'Thú hoang' },
    { k: 's11', name: 'Khỉ con', price: 7000, tier: 'Bạc', theme: 'Thú hoang' },
    { k: 's12', name: 'Gấu nâu', price: 9000, tier: 'Bạc', theme: 'Thú hoang' },
    { k: 's13', name: 'Cao bồi', price: 11500, tier: 'Vàng', theme: 'Nhân vật' },
    { k: 's14', name: 'Ninja', price: 14500, tier: 'Vàng', theme: 'Nhân vật' },
    { k: 's15', name: 'Phi hành gia', price: 18000, tier: 'Vàng', theme: 'Nhân vật' },
    { k: 's16', name: 'Phù thuỷ', price: 22000, tier: 'Vàng', theme: 'Nhân vật' },
    { k: 's17', name: 'Bá tước', price: 27000, tier: 'Vàng', theme: 'Nhân vật' },
    { k: 's18', name: 'Rô-bốt', price: 33000, tier: 'Kim cương', theme: 'Kỳ ảo' },
    { k: 's19', name: 'Người ngoài hành tinh', price: 40000, tier: 'Kim cương', theme: 'Kỳ ảo' },
    { k: 's20', name: 'Đại bàng', price: 48000, tier: 'Kim cương', theme: 'Kỳ ảo' },
    { k: 's21', name: 'Siêu anh hùng', price: 55000, tier: 'Huyền thoại', theme: 'Kỳ ảo' },
    { k: 's22', name: 'Kỳ lân', price: 62000, tier: 'Huyền thoại', theme: 'Kỳ ảo' },
    { k: 's23', name: 'Thần long', price: 70000, tier: 'Huyền thoại', theme: 'Kỳ ảo' },
    { k: 's24', name: 'Thần đèn', price: 80000, tier: 'Huyền thoại', theme: 'Kỳ ảo' },
    { k: 's25', name: 'Đội trưởng', price: 16000, tier: 'Vàng', theme: 'Siêu anh hùng' },
    { k: 's26', name: 'Nữ siêu nhân', price: 19000, tier: 'Vàng', theme: 'Siêu anh hùng' },
    { k: 's27', name: 'Ác nhân', price: 26000, tier: 'Vàng', theme: 'Siêu anh hùng' },
    { k: 's28', name: 'Nữ phản diện', price: 30000, tier: 'Kim cương', theme: 'Siêu anh hùng' },
    { k: 's29', name: 'Chiến binh lửa', price: 36000, tier: 'Kim cương', theme: 'Siêu anh hùng' },
    { k: 's30', name: 'Nhà vua', price: 58000, tier: 'Huyền thoại', theme: 'Vua chúa' },
    { k: 's31', name: 'Hoàng hậu', price: 52000, tier: 'Huyền thoại', theme: 'Vua chúa' },
    { k: 's32', name: 'Hoàng tử', price: 38000, tier: 'Kim cương', theme: 'Vua chúa' },
    { k: 's33', name: 'Công chúa', price: 38000, tier: 'Kim cương', theme: 'Vua chúa' },
    { k: 's34', name: 'Cận vệ hoàng gia', price: 24000, tier: 'Vàng', theme: 'Vua chúa' },
    { k: 's35', name: 'Bố già', price: 66000, tier: 'Huyền thoại', theme: 'Mafia' },
    { k: 's36', name: 'Thám tử ngầm', price: 21000, tier: 'Vàng', theme: 'Mafia' },
    { k: 's37', name: 'Trùm kim cương', price: 45000, tier: 'Kim cương', theme: 'Mafia' },
    { k: 's38', name: 'Nữ sát thủ', price: 42000, tier: 'Kim cương', theme: 'Mafia' },
    { k: 's39', name: 'Tay chơi bài', price: 28000, tier: 'Vàng', theme: 'Mafia' }
  ];
  // khung ảnh đại diện: anim = có hiệu ứng động; tour = chỉ có từ giải đấu
  const FRAMES = [
    { k: 'bac', name: 'Viền Bạc', price: 3000, tier: 'Thường' },
    { k: 'vang', name: 'Viền Vàng', price: 8000, tier: 'Bạc' },
    { k: 'ngoc', name: 'Ngọc Lục Bảo', price: 15000, tier: 'Vàng', anim: true },
    { k: 'lua', name: 'Hoả Ngục', price: 30000, tier: 'Kim cương', anim: true },
    { k: 'bang', name: 'Băng Tinh', price: 32000, tier: 'Kim cương', anim: true },
    { k: 'cauvong', name: 'Cầu Vồng', price: 50000, tier: 'Huyền thoại', anim: true },
    { k: 'dien', name: 'Lôi Điện', price: 65000, tier: 'Huyền thoại', anim: true },
    { k: 'thienha', name: 'Thiên Hà', price: 90000, tier: 'Huyền thoại', anim: true },
    // 2.1: khung Siêu VIP chỉ ra từ hòm cùng chủ đề
    { k: 'vf-fire', name: 'Vòng Lửa Địa Ngục', price: 0, tier: 'Siêu VIP', anim: true, vip: 'fire', chest: 'fire' },
    { k: 'vf-ice', name: 'Vương Miện Băng', price: 0, tier: 'Siêu VIP', anim: true, vip: 'ice', chest: 'ice' },
    { k: 'vf-bolt', name: 'Lò Phản Ứng Sấm', price: 0, tier: 'Siêu VIP', anim: true, vip: 'bolt', chest: 'bolt' },
    { k: 'vf-star', name: 'Cổng Vũ Trụ', price: 0, tier: 'Siêu VIP', anim: true, vip: 'star', chest: 'star' },
    { k: 'vf-gold', name: 'Huy Hiệu Hoàng Gia', price: 0, tier: 'Siêu VIP', anim: true, vip: 'gold', chest: 'gold' },
  ];
  // 5 hòm vật phẩm (2.1)
  const CHESTS = [
    { id: 'fire', name: 'HỎA NGỤC', price: 5000, c: '#ff6a1a' },
    { id: 'ice', name: 'BĂNG GIÁ', price: 5000, c: '#57d4ff' },
    { id: 'bolt', name: 'SẤM SÉT', price: 8000, c: '#b07cff' },
    { id: 'star', name: 'THIÊN HÀ', price: 12000, c: '#6f8cff' },
    { id: 'gold', name: 'HOÀNG KIM', price: 20000, c: '#ffcc3a', vip: true },
  ];
  const RATE = [72, 20, 7, 1], PITY = 60, FRAME_RATE = 0.2, FRAME_PITY = 200;
  const SELLB = [300, 800, 3000, 10000], FRAME_DUP = 10000;
  // 2.1: thưởng xu khi vô địch theo số thứ tự giải (1..100)
  function tourCoins(n) { const seg = [[1, 20, 5000, 8000], [21, 50, 8000, 20000], [51, 80, 20000, 50000], [81, 100, 50000, 100000]].find((g) => n >= g[0] && n <= g[1]);
    return Math.round((seg[2] + (seg[3] - seg[2]) * (n - seg[0]) / Math.max(1, seg[1] - seg[0])) / 500) * 500; }
  const MILESTONE = { 25: 'fire', 50: 'bolt', 75: 'star', 100: 'gold' };
  // 100 giải đấu loại trực tiếp, trải từ hạng K− đến A+ (không chia đều: hạng càng cao càng nhiều giải)
  // thưởng vô địch: cúp riêng + xu + khung động riêng (+ ảnh địa danh động với 25 giải gốc). Khung/ảnh giải không bán bằng xu.
  const RN5 = ['VÒNG 1/16', 'VÒNG 1/8', 'TỨ KẾT', 'BÁN KẾT', 'CHUNG KẾT'];
  // id|tên giải|chữ trên đế|dòng cúp|chất liệu|viền|biểu tượng|bi|danh hiệu|quốc tế|ảnh địa danh|tên ảnh|tên khung
  const TDEF = [
    // K (4)
    'hoguom|Giải Hồ Gươm|HỒ GƯƠM|guom|jade|gold|tower|9|Vua Hồ Gươm|0|thaprua|Tháp Rùa|Ngọc Hồ Gươm',
    'tayho|Giải Hồ Tây|HỒ TÂY|shell|pearl|silver|lotus|9|Lãng Khách Hồ Tây|0',
    'motcot|Cúp Chùa Một Cột|MỘT CỘT|tulip|rose|gold|lotus|2|Liên Hoa Cơ Thủ|0|chuamotcot|Chùa Một Cột|Sen Hồng',
    'vanmieu|Giải Văn Miếu|VĂN MIẾU|non|bronze|gold|gate|9|Trạng Nguyên Bida|0',
    // J (5)
    'cotco|Giải Cột Cờ Hà Nội|CỘT CỜ|guom|ruby|gold|star|9|Hào Khí Thủ Đô|0|cotco|Cột Cờ Hà Nội|Cờ Đỏ Sao Vàng',
    'longbien|Cúp Cầu Long Biên|LONG BIÊN|cau|bronze|silver|bridge|9|Người Gác Cầu|0',
    'hoalu|Giải Cố Đô Hoa Lư|HOA LƯ|non|jade|gold|crown|9|Vương Triều Hoa Lư|0',
    'trangan|Cúp Tràng An|TRÀNG AN|shell|jade|gold|mountain|9|Kiếm Khách Tràng An|0|trangan|Tràng An|Song Kiếm Tràng An',
    'tamcoc|Giải Tam Cốc|TAM CỐC|tulip|emerald|gold|leaf|6|Lữ Khách Tam Cốc|0',
    // I (6)
    'sapa|Giải Ruộng Bậc Thang Sa Pa|SA PA|guom|emerald|gold|leaf|9|Cơ Thủ Vùng Cao|0|sapa|Ruộng Bậc Thang|Lúa Vàng Sa Pa',
    'fansipan|Cúp Đỉnh Fansipan|FANSIPAN|flute|crystal|silver|mountain|1|Nóc Nhà Đông Dương|0',
    'halong|Giải Vịnh Hạ Long|HẠ LONG|shell|gold|crystal|mountain|9|Chúa Tể Vịnh Rồng|0|halong|Vịnh Hạ Long|Ngọc Bích Hạ Long',
    'catba|Giải Đảo Cát Bà|CÁT BÀ|shell|sapphire|gold|palm|9|Thuỷ Thủ Cát Bà|0',
    'mocchau|Giải Cao Nguyên Mộc Châu|MỘC CHÂU|tulip|pearl|gold|flower|5|Hoa Mận Mộc Châu|0',
    'hagiang|Cúp Hà Giang|HÀ GIANG|guom|bronze|gold|mountain|9|Phượt Thủ Hà Giang|0',
    // H (7)
    'codo|Cúp Cố Đô Huế|CỐ ĐÔ HUẾ|non|amethyst|gold|gate|9|Hoàng Gia Cố Đô|0|ngomon|Ngọ Môn Huế|Vương Miện Cố Đô',
    'langco|Giải Vịnh Lăng Cô|LĂNG CÔ|shell|crystal|silver|wave|9|Sóng Lăng Cô|0',
    'songhan|Cúp Sông Hàn|ĐÀ NẴNG|cau|gold|gold||9|Rồng Sông Hàn|0|caurong|Cầu Rồng|Sóng Sông Hàn',
    'hoian|Giải Phố Hội|HỘI AN|cau|ruby|gold|lantern|9|Đèn Lồng Phố Hội|0|hoian|Phố Hội An|Đèn Lồng Hội An',
    'nguhanh|Cúp Ngũ Hành Sơn|NGŨ HÀNH|guom|silver|gold|mountain|9|Đạo Sĩ Ngũ Hành|0',
    'myson|Giải Thánh Địa Mỹ Sơn|MỸ SƠN|non|bronze|bronze|pagoda|9|Thánh Địa Cơ Thủ|0',
    'bana|Cúp Bà Nà|BÀ NÀ|cau|gold|silver|bridge|9|Mây Ngàn Bà Nà|0',
    // G (8)
    'quynhon|Giải Quy Nhơn|QUY NHƠN|shell|pearl|gold|wave|9|Biển Xanh Quy Nhơn|0',
    'nhatrang|Cúp Nha Trang|NHA TRANG|shell|sapphire|silver|anchor|9|Ngọn Hải Đăng|0',
    'phuyen|Giải Gành Đá Đĩa|PHÚ YÊN|guom|obsidian|gold|column|9|Bàn Tay Đá|0',
    'dalat|Cúp Phố Núi Đà Lạt|ĐÀ LẠT|tulip|amethyst|gold|flower|4|Lãng Tử Cao Nguyên|0|dalat|Đà Lạt Mộng Mơ|Hoa Đà Lạt',
    'buonma|Cúp Buôn Ma Thuột|BUÔN MA THUỘT|non|bronze|gold|leaf|9|Hương Cà Phê|0',
    'pleiku|Giải Phố Núi Pleiku|PLEIKU|guom|emerald|silver|mountain|9|Lãng Tử Phố Núi|0',
    'muine|Cúp Đồi Cát Mũi Né|MŨI NÉ|tulip|gold|gold|sun|5|Nắng Gió Mũi Né|0|muine|Đồi Cát Mũi Né|Mặt Trời Mũi Né',
    'phanrang|Cúp Tháp Chàm|PHAN RANG|non|ruby|gold|pagoda|9|Vũ Nữ Chăm Pa|0',
    // F (9)
    'benthanh|Giải Chợ Bến Thành|BẾN THÀNH|cau|ruby|gold|star|9|Hiệp Sĩ Sài Gòn|0|benthanh|Chợ Bến Thành|Sao Vàng Bến Thành',
    'ducba|Giải Nhà Thờ Đức Bà|ĐỨC BÀ|flute|pearl|gold|column|1|Thiên Thần Sài Gòn|0|nhatho|Nhà Thờ Đức Bà|Cánh Thiên Thần',
    'landmark|Cúp Landmark 81|LANDMARK 81|neon|crystal|gold|city|9|Đỉnh Cao Thành Phố|0|landmark|Landmark 81|Neon Landmark',
    'nhahat|Giải Nhà Hát Thành Phố|NHÀ HÁT|flute|rose|gold|column|4|Danh Ca Sài Gòn|0',
    'cuchi|Cúp Địa Đạo Củ Chi|CỦ CHI|guom|bronze|silver|star|9|Chiến Binh Củ Chi|0',
    'vungtau|Giải Vũng Tàu|VŨNG TÀU|shell|silver|gold|anchor|9|Gió Biển Vũng Tàu|0',
    'condao|Cúp Côn Đảo|CÔN ĐẢO|shell|emerald|gold|palm|9|Đảo Ngọc Côn Sơn|0',
    'phuongnam|Giải Chợ Nổi Phương Nam|CÁI RĂNG|cau|crystal|gold|wave|9|Thần Cơ Phương Nam|0|chonoi|Chợ Nổi Cái Răng|Kim Cương Phương Nam',
    'phuquoc|Giải Đảo Ngọc Phú Quốc|PHÚ QUỐC|shell|pearl|gold|sun|9|Hoàng Hôn Phú Quốc|0',
    // E (10)
    'camau|Cúp Mũi Cà Mau|CÀ MAU|guom|emerald|gold|star|9|Cực Nam Tổ Quốc|0',
    'vientiane|Giải Vientiane|VIENTIANE|non|gold|gold|pagoda|9|Hoa Chăm Pa|1',
    'angkor|Cúp Angkor Wat|ANGKOR|non|obsidian|gold|pagoda|9|Thần Vương Angkor|1',
    'bangkok|Cúp Bangkok|BANGKOK|non|gold|gold|crown|9|Hổ Vàng Đông Nam Á|1|bangkok|Chùa Thái|Hoàng Kim Xiêm La',
    'kualalumpur|Giải Kuala Lumpur|KUALA LUMPUR|neon|silver|silver|city|9|Song Tháp Kuala Lumpur|1',
    'singapore|Cúp Singapore|SINGAPORE|neon|crystal|silver|city|9|Sư Tử Biển|1|singapore|Marina Bay|Đêm Marina',
    'bali|Cúp Bali|BALI|tulip|emerald|gold|flower|6|Thiên Đường Bali|1',
    'manila|Giải Manila|MANILA|cau|sapphire|gold|sun|9|Vua Cơ Manila|1',
    'yangon|Cúp Yangon|YANGON|non|gold|ruby|pagoda|9|Chùa Vàng Yangon|1',
    'brunei|Giải Brunei|BRUNEI|guom|gold|gold|crown|9|Hoàng Gia Brunei|1',
    // D (11)
    'hongkong|Cúp Hồng Kông|HỒNG KÔNG|neon|ruby|gold|city|9|Ánh Đèn Victoria|1',
    'macau|Giải Macau|MACAU|neon|gold|gold|star|9|Vua Sòng Macau|1',
    'taipei|Cúp Đài Bắc|ĐÀI BẮC|neon|sapphire|silver|city|9|Đỉnh Đài Bắc|1',
    'shanghai|Giải Thượng Hải|THƯỢNG HẢI|flute|ruby|gold|city|3|Bến Thượng Hải|1',
    'beijing|Cúp Bắc Kinh|BẮC KINH|non|ruby|gold|gate|9|Tử Cấm Thành|1',
    'seoul|Giải Seoul|SEOUL|tulip|amethyst|silver|flower|4|Ngôi Sao Seoul|1|seoul|Tháp Namsan|Cánh Tím Seoul',
    'busan|Giải Busan|BUSAN|shell|sapphire|silver|wave|9|Cảng Busan|1',
    'tokyo|Giải Tokyo|TOKYO|tulip|rose|gold|flower|3|Samurai Tokyo|1|tokyo|Tháp Tokyo|Anh Đào Tokyo',
    'kyoto|Giải Cố Đô Kyoto|KYOTO|non|rose|gold|pagoda|9|Thiền Sư Kyoto|1',
    'fuji|Cúp Núi Phú Sĩ|PHÚ SĨ|flute|crystal|silver|mountain|3|Đỉnh Phú Sĩ|1|fuji|Núi Phú Sĩ|Tuyết Phú Sĩ',
    'osaka|Cúp Osaka|OSAKA|guom|gold|ruby|gate|9|Lâu Đài Osaka|1',
    // C (12)
    'delhi|Giải New Delhi|NEW DELHI|non|pearl|gold|gate|9|Hoàng Đế Ấn Độ|1',
    'tajmahal|Cúp Taj Mahal|TAJ MAHAL|flute|pearl|gold|column|7|Ngọc Ấn Độ|1',
    'dubai|Giải Dubai|DUBAI|neon|gold|gold|city|9|Tỷ Phú Dubai|1',
    'abudhabi|Cúp Abu Dhabi|ABU DHABI|flute|pearl|gold|star|2|Trăng Sa Mạc|1',
    'doha|Giải Doha|DOHA|neon|sapphire|gold|city|9|Ngọc Trai Vùng Vịnh|1',
    'cairo|Cúp Kim Tự Tháp|CAIRO|guom|gold|gold|pyramid|9|Pharaoh Bida|1',
    'istanbul|Giải Istanbul|ISTANBUL|non|sapphire|gold|gate|9|Sultan Istanbul|1',
    'athens|Cúp Athens|ATHENS|guom|pearl|gold|column|9|Thần Olympus|1',
    'rome|Giải Rome|ROME|flute|bronze|gold|column|6|Đấu Sĩ La Mã|1',
    'venice|Cúp Venice|VENICE|shell|sapphire|gold|wave|9|Gondola Venice|1',
    'milan|Giải Milan|MILAN|flute|obsidian|gold|star|8|Quý Ông Milan|1',
    'barcelona|Cúp Barcelona|BARCELONA|tulip|ruby|gold|flower|5|Nghệ Sĩ Barcelona|1',
    // B (13)
    'madrid|Giải Madrid|MADRID|cau|ruby|gold|crown|9|Hoàng Gia Madrid|1',
    'lisbon|Cúp Lisbon|LISBON|cau|sapphire|gold|anchor|9|Thuỷ Thủ Lisbon|1',
    'paris|Giải Paris|PARIS|flute|crystal|silver|eiffel|9|Quý Ông Paris|1|paris|Tháp Eiffel|Cánh Hồng Paris',
    'monaco|Giải Monaco|MONACO|neon|pearl|gold|crown|9|Hoàng Tử Monaco|1',
    'amsterdam|Cúp Amsterdam|AMSTERDAM|tulip|pearl|silver|flower|6|Hoa Tulip Hà Lan|1',
    'berlin|Giải Berlin|BERLIN|guom|obsidian|gold|gate|9|Cổng Brandenburg|1',
    'vienna|Cúp Vienna|VIENNA|flute|pearl|gold|flower|2|Bản Giao Hưởng Vienna|1',
    'praha|Giải Praha|PRAHA|non|bronze|gold|tower|9|Lâu Đài Praha|1',
    'zurich|Cúp Alps Zurich|ZURICH|flute|crystal|silver|snow|7|Đỉnh Alps|1',
    'oslo|Giải Bắc Âu Oslo|OSLO|shell|crystal|silver|snow|9|Cực Quang Bắc Âu|1',
    'london|Cúp London|LONDON|guom|sapphire|gold|crown|9|Hiệp Sĩ Hoàng Gia|1|london|Tháp Big Ben|Hoàng Gia Anh',
    'moscow|Cúp Moscow|MOSCOW|non|ruby|silver|star|9|Quảng Trường Đỏ|1',
    'sydney|Giải Sydney|SYDNEY|shell|pearl|silver|column|9|Nhà Hát Con Sò|1',
    // A (15)
    'rio|Cúp Rio de Janeiro|RIO|tulip|emerald|gold|sun|4|Vũ Công Samba|1',
    'buenosaires|Giải Buenos Aires|BUENOS AIRES|cau|sapphire|silver|sun|9|Vũ Điệu Tango|1',
    'mexico|Cúp Mexico City|MEXICO|non|bronze|gold|sun|9|Mặt Trời Aztec|1',
    'toronto|Giải Toronto|TORONTO|neon|ruby|silver|leaf|9|Lá Phong Đỏ|1',
    'chicago|Cúp Chicago|CHICAGO|neon|obsidian|silver|city|9|Gió Chicago|1',
    'newyork|Giải New York|NEW YORK|neon|jade|gold|star|9|Ông Trùm New York|1|newyork|Tượng Nữ Thần|Ngọn Đuốc Tự Do',
    'losangeles|Giải Los Angeles|LOS ANGELES|flute|rose|gold|star|1|Ngôi Sao Hollywood|1',
    'lasvegas|Cúp Las Vegas|LAS VEGAS|neon|crystal|gold|star|9|Vua Las Vegas|1',
    'hawaii|Giải Hawaii|HAWAII|shell|crystal|gold|palm|9|Lướt Sóng Hawaii|1',
    'asia|Cúp Vô Địch Châu Á|CHÂU Á|legend|jade|gold|pagoda|9|Bá Chủ Châu Á|1',
    'europe|Giải Vô Địch Châu Âu|CHÂU ÂU|legend|sapphire|silver|column|9|Hiệp Sĩ Châu Âu|1',
    'america|Giải Mở Rộng Châu Mỹ|CHÂU MỸ|legend|ruby|silver|star|9|Đế Vương Châu Mỹ|1',
    'masters|Giải Các Nhà Vô Địch|MASTERS|legend|amethyst|gold|crown|9|Bậc Thầy Bida|1',
    'thegioi|Giải Vô Địch Thế Giới|THẾ GIỚI|legend|sapphire|gold|sun|9|Nhà Vô Địch Thế Giới|1|world|Địa Cầu|Thiên Sứ Thế Giới',
    'huyenthoai|Siêu Cúp Huyền Thoại|HUYỀN THOẠI|legend|gold|gold||9|Huyền Thoại Bất Tử|1|legend|Rồng Vàng Huyền Thoại|Huyền Thoại Bất Bại',
  ].map((s) => s.split('|'));
  // số giải mỗi bậc chữ K → A
  const PER = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15];
  const GROUP = []; PER.forEach((n, g) => { for (let k = 0; k < n; k++) GROUP.push([g, k, n]); });
  const TOURS = TDEF.map((d, i) => {
    const [g, k, n] = GROUP[i];
    const minTier = Math.max(0, Math.min(TOP, g * 3 + Math.floor(k * 3 / n)));
    const base = 0.76 + i * 0.0018;
    return { id: d[0], idx: i, name: d[1], group: g, minTier, intl: d[9] === '1',
      fee: Math.round(300 * Math.pow(1.045, i) / 100) * 100, race: 3 + Math.floor(i / 20), table: i % 3,
      skill: RN5.map((_, r) => Math.min(0.97, base + r * 0.012)), coins: tourCoins(i + 1), chest: MILESTONE[i + 1] || null, rounds: RN5,
      reward: { frame: 't-' + d[0], av: d[10] ? 'g-' + d[10] : null },
      cup: { f: d[3], m: d[4], a: d[5], e: d[6], b: +d[7] || 9, plate: d[2] }, title: d[8] };
  });
  TDEF.forEach((d, i) => {
    const t = TOURS[i];
    FRAMES.push({ k: 't-' + d[0], name: d[12] || d[1].replace(/^(Giải|Cúp|Siêu Cúp)\s+/, ''), price: 0, tier: 'Giải đấu', anim: true, tour: d[0], svg: t.cup });
    if (d[10]) ALL_AVS.push({ k: 'g-' + d[10], name: d[11], price: 0, tier: 'Giải đấu', theme: d[1], tour: d[0], anim: true });
  });
  const RANK_TITLES = [[0, 'Tân binh'], [6, 'Cơ thủ phong trào'], [12, 'Cơ thủ bán chuyên'], [18, 'Cơ thủ chuyên nghiệp'], [24, 'Cao thủ'], [30, 'Đại cao thủ'], [32, 'Huyền thoại bida']];
  ALL_AVS.forEach((a) => { if (a.tier === 'Kim cương' || a.tier === 'Huyền thoại') a.anim = true; });
  const BASIC = ALL_AVS.filter((a) => a.tier === 'Cơ bản').map((a) => a.k);
  const CARD_PRICE = 5555;
  const today = () => new Date().toISOString().slice(0, 10);

  const DEF = () => ({ name: '', av: 'blue', frame: '', drills: {}, cue: 0, cueLv: {}, cards: 0, st: {}, streak: 0, best: 0, cups: {}, run: null, titleSel: '', titlesX: [], own: { cues: [0], avs: BASIC.slice(), frames: [] }, chests: {}, pity: {}, fpity: {}, copies: {}, mailDone: [], coins: 500, tier: 6, pts: 0, wins: 0, games: 0, mis: null });
  function freshMis() { return { date: today(), win: 0, nine: 0, played: 0, claimed: [false, false, false] }; }

  let P = DEF();
  function load(remote) {
    P = DEF();
    try { const j = remote || JSON.parse(localStorage.getItem(KEY)); if (j && typeof j === 'object') P = Object.assign(DEF(), j); } catch (e) {}
    if (!P.mis || P.mis.date !== today()) P.mis = freshMis();
    if (!P.own) P.own = { cues: [0], avs: BASIC.slice() };
    BASIC.forEach((k) => { if (!P.own.avs.includes(k)) P.own.avs.push(k); });
    if (!P.own.cues.includes(0)) P.own.cues.unshift(0);
    if (!P.own.frames) P.own.frames = [];
    P.own.frames = P.own.frames.filter((k) => FRAMES.some((x) => x.k === k)); P.own.avs = P.own.avs.filter((k) => ALL_AVS.some((a) => a.k === k));
    if (P.frame && !P.own.frames.includes(P.frame)) P.frame = '';
    if (!P.st) P.st = {}; if (!P.cups) P.cups = {}; if (!P.titlesX) P.titlesX = [];
    ['chests', 'pity', 'fpity', 'copies'].forEach((k) => { if (!P[k] || typeof P[k] !== 'object') P[k] = {}; }); if (!Array.isArray(P.mailDone)) P.mailDone = [];
    const NC = window.BTGame ? window.BTGame.CUES.length : 999; P.own.cues = P.own.cues.filter((i) => i >= 0 && i < NC);
    if (!P.own.cues.includes(P.cue)) P.cue = 0;
    if (!P.own.avs.includes(P.av)) P.av = 'blue';
    save();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} if (onSave) onSave(P); }
  // 2.0: mỗi tài khoản một bản dữ liệu; bản trên máy chủ là bản chính, bản trên máy là bản sao để chơi offline
  function bindAccount(uid, remote, cb) {
    onSave = null; KEY = 'bt-profile-v2-' + uid;
    let local = null; try { local = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    // lấy bản mới hơn (theo thời điểm ghi cuối)
    const pick = remote && (!local || (remote._t || 0) >= (local._t || 0)) ? remote : local;
    load(pick || null); onSave = (p) => { p._t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} cb && cb(p); };
    if (pick === local && local && cb) cb(P);
  }
  function unbind() { onSave = null; KEY = 'bt-profile-v2-guest'; load(); }

  const MIS = [
    { name: 'Thắng 3 trận', goal: 3, reward: 100, k: 'win' },
    { name: 'Thắng bằng bi 9', goal: 1, reward: 100, k: 'nine' },
    { name: 'Chơi 5 ván bất kỳ', goal: 5, reward: 100, k: 'played' },
  ];

  function rankName(tier) { return 'Hạng ' + LADDER[tier == null ? P.tier : tier]; }
  function nextName() { return P.tier >= TOP ? 'tối đa' : LADDER[P.tier + 1]; }

  // cập nhật nhiệm vụ, tự thưởng xu khi đạt
  function bumpMis(k, n) {
    if (!P.mis || P.mis.date !== today()) P.mis = freshMis();
    P.mis[k] = (P.mis[k] || 0) + (n || 1);
    MIS.forEach((m, i) => {
      if (m.k === k && !P.mis.claimed[i] && P.mis[k] >= m.goal) { P.mis.claimed[i] = true; P.coins += m.reward; }
    });
  }

  // kết thúc một ván: mode 'ranked' | 'quick' | 'friend' | 'local' | 'solo'
  // trả về chi tiết phần thưởng để hiện lên màn kết quả
  function finishMatch(mode, won) {
    const out = { coins: 0, rankDelta: 0, promoted: false, demoted: false, oldRank: LADDER[P.tier], newRank: LADDER[P.tier], ranked: false };
    P.games++;
    bumpMis('played', 1);
    if (won) { P.wins++; bumpMis('win', 1); bumpMis('nine', 1); }
    const s = P.st[mode] || (P.st[mode] = { g: 0, w: 0 }); s.g++; if (won) s.w++;
    if (won) { P.streak = (P.streak || 0) + 1; if (P.streak > (P.best || 0)) P.best = P.streak; } else P.streak = 0;
    if (mode === 'ranked') {
      out.ranked = true;
      const d = won ? 20 + Math.floor(Math.random() * 14) : -(14 + Math.floor(Math.random() * 11));
      out.rankDelta = d; out.oldPts = P.pts; P.pts += d;
      if (!won && (P.shield || 0) > 0) { P.shield--; out.shieldLeft = P.shield; if (P.pts < 0) { P.pts = 0; out.shielded = true; out.rankDelta = -out.oldPts; } }
      while (P.pts >= 100 && P.tier < TOP) { P.pts -= 100; P.tier++; out.promoted = true; }
      if (out.promoted) { P.shield = 3; P.coins += 500; out.promoBonus = 500; }
      while (P.pts < 0) { if (P.tier > 0) { P.tier--; P.pts += 100; out.demoted = true; } else { P.pts = 0; break; } }
      if (P.tier >= TOP && P.pts > 100) P.pts = 100;
      out.newRank = LADDER[P.tier];
      out.coins = won ? 120 : 35;
    } else if (mode === 'quick') {
      out.coins = won ? 80 : 20;
    } else if (mode === 'friend') {
      out.coins = won ? 60 : 15;
    } else if (mode === 'tour') {
      out.coins = won ? 150 : 40;
    } else {
      out.coins = 0; // local hotseat / solo thưởng riêng
    }
    P.coins += out.coins;
    save();
    return out;
  }

  function drillDone(id) { if (!P.drills) P.drills = {}; const first = !P.drills[id]; P.drills[id] = 1; if (first) P.coins += 30; bumpMis('played', 1); save(); return first; }
  function soloRack() { P.coins += 40; bumpMis('played', 0); save(); }

  // ---------- giải đấu ----------
  const VN_HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Đinh', 'Mai', 'Trịnh', 'Lâm'];
  const VN_TEN = ['Minh Quân', 'Tuấn Anh', 'Bảo Long', 'Hoàng Nam', 'Gia Huy', 'Đức Thịnh', 'Phúc Khang', 'Thành Đạt', 'Hải Đăng', 'Quốc Bảo', 'Nhật Minh', 'Trọng Nghĩa', 'Văn Toàn', 'Khánh Duy', 'Anh Khoa', 'Trường Sơn', 'Mạnh Hùng', 'Thế Vinh', 'Đình Trọng', 'Quang Hải', 'Văn Hậu', 'Duy Mạnh', 'Hữu Thắng', 'Thanh Tùng', 'Công Danh', 'Tiến Linh', 'Xuân Trường', 'Hồng Sơn', 'Minh Tuấn', 'Phi Long', 'Đăng Khoa', 'Bá Duy', 'Tấn Tài', 'Kim Ngân', 'Thu Trang', 'Ngọc Ánh', 'Mỹ Linh', 'Phương Thảo', 'Bảo Ngọc', 'Hà My'];
  const INTL = ['Takeshi Yamada', 'Kenji Sato', 'Hiroshi Tanaka', 'Min-jun Park', 'Ji-hoon Kim', 'Seo-yeon Lee', 'Somchai Wong', 'Anan Chai', 'Wei Zhang', 'Jian Li', 'Chen Hao', 'Rizal Santos', 'Carlo Reyes', 'Arjun Mehta', 'Daniel Ng', 'Luca Rossi', 'Pierre Martin', 'Hans Müller', 'Joshua Smith', 'Ryan Walker', 'Diego Garcia', 'Mateo López', 'Ivan Petrov', 'Omar Haddad', 'Liam O’Brien', 'Noah Johnson', 'Emma Clark', 'Sofia Novak', 'Ali Karimi', 'Tom Andersen'];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function foeNames(n, intl) {
    const out = new Set(); const hs = shuffle(VN_HO), ts = shuffle(VN_TEN), is = shuffle(INTL); let k = 0;
    while (out.size < n && k < 200) { const useIntl = intl > 0 && Math.random() < intl; out.add(useIntl ? is[k % is.length] : (Math.random() < 0.5 ? hs[k % hs.length] + ' ' : '') + ts[k % ts.length]); k++; }
    return [...out];
  }
  function tourEnter(id) {
    const t = TOURS.find((x) => x.id === id); if (!t) return { ok: false, error: 'Không có giải này.' };
    if (P.run) return { ok: false, error: 'Bạn đang thi đấu một giải khác.' };
    if (P.tier < t.minTier) return { ok: false, error: 'Cần đạt hạng ' + LADDER[t.minTier] + ' để tham gia.' };
    if (P.coins < t.fee) return { ok: false, error: 'Không đủ xu lệ phí (' + t.fee.toLocaleString('vi-VN') + ').' };
    P.coins -= t.fee;
    const ti = TOURS.indexOf(t), pool = foeNames(t.skill.length, t.intl ? (ti < 70 ? 0.6 : 0.85) : 0.05), avs = shuffle(ALL_AVS.filter((a) => a.price && !a.tour).map((a) => a.k));
    P.run = { id, round: 0, foes: t.skill.map((sk, i) => ({ name: pool[i], av: avs[i], tier: Math.max(0, Math.min(TOP, t.minTier + i + Math.floor(Math.random() * 4) - 1)), frame: i === t.skill.length - 1 ? FRAMES[3 + Math.floor(Math.random() * 5)].k : i === t.skill.length - 2 ? FRAMES[Math.floor(Math.random() * 3)].k : '' })) };
    save(); return { ok: true };
  }
  function tourResult(won) {
    const r = P.run; if (!r) return null; const t = TOURS.find((x) => x.id === r.id);
    const out = { tour: t, round: r.round, roundName: t.rounds[r.round] };
    if (!won) { P.run = null; out.out = true; save(); return out; }
    r.round++;
    if (r.round < t.skill.length) { out.next = true; out.nextName = t.rounds[r.round]; save(); return out; }
    // vô địch
    P.run = null; P.cups[t.id] = (P.cups[t.id] || 0) + 1; out.champion = true; out.first = P.cups[t.id] === 1;
    out.coins = out.first ? t.coins : Math.round(t.coins / 2 / 100) * 100; out.half = !out.first; P.coins += out.coins;
    if (t.chest && out.first) { addChest(t.chest, 1); out.chest = t.chest; }
    if (t.reward.frame) { if (!P.own.frames.includes(t.reward.frame)) { P.own.frames.push(t.reward.frame); out.frame = t.reward.frame; } else { P.coins += 5000; out.dupCoins = 5000; } }
    if (t.reward.av) { if (!P.own.avs.includes(t.reward.av)) { P.own.avs.push(t.reward.av); out.av = t.reward.av; } }
    if (t.reward.cue != null) { if (!P.own.cues.includes(t.reward.cue)) { P.own.cues.push(t.reward.cue); out.cue = t.reward.cue; } else { out.dupCoins = 8000; P.coins += 8000; } }
    save(); return out;
  }
  // ---------- hòm vật phẩm ----------
  const GC = () => window.BTGame.CUES, SN = () => window.BTGame.SHOP_N;
  const chestCue = (theme, k) => SN() + window.BTCues.CUES.findIndex((x) => x.id === theme + k);
  function addChest(id, n) { if (!CHESTS.some((c) => c.id === id)) return; P.chests[id] = Math.max(0, (P.chests[id] || 0) + (n | 0)); }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const TIER_K = [[0, 1, 2], [3, 4], [5, 6], [7, 8, 9, 10, 11]];
  function rollOne(id) {
    P.pity[id] = (P.pity[id] || 0) + 1; P.fpity[id] = (P.fpity[id] || 0) + 1;
    const fk = 'vf-' + id;
    if (!P.own.frames.includes(fk) && (Math.random() * 100 < FRAME_RATE || P.fpity[id] >= FRAME_PITY)) { P.fpity[id] = 0; P.own.frames.push(fk); return { frame: fk, tier: 3 }; }
    if (P.own.frames.includes(fk) && Math.random() * 100 < FRAME_RATE) { P.coins += FRAME_DUP; return { frame: fk, tier: 3, dup: true, coins: FRAME_DUP }; }
    let tier; const r = Math.random() * 100;
    if (P.pity[id] >= PITY) tier = 3; else tier = r < RATE[3] ? 3 : r < RATE[3] + RATE[2] ? 2 : r < RATE[3] + RATE[2] + RATE[1] ? 1 : 0;
    if (tier === 3) P.pity[id] = 0;
    const k = pick(TIER_K[tier]), ci = chestCue(id, k), out = { cue: ci, k, tier };
    if (!P.own.cues.includes(ci)) { P.own.cues.push(ci); out.isNew = true; }
    else if ((P.cueLv[ci] || 0) >= CUE_MAX) { const c = SELLB[tier]; P.coins += c; out.coins = c; out.dup = true; }
    else { P.copies[ci] = (P.copies[ci] || 0) + 1; out.dup = true; }
    return out;
  }
  // mở n hòm (1 hoặc 10): dùng hòm có sẵn nếu đủ, nếu không trả xu (mở 10 = giá 9 hòm)
  function openChest(id, n) {
    const ch = CHESTS.find((c) => c.id === id); if (!ch) return { ok: false, error: 'Không có hòm này.' };
    n = n === 10 ? 10 : 1; if (!P.cueLv) P.cueLv = {};
    const have = P.chests[id] || 0, cost = have >= n ? 0 : ch.price * (n === 10 ? 9 : 1);
    if (cost && P.coins < cost) return { ok: false, error: 'Không đủ xu. Cần ' + cost.toLocaleString('vi-VN') + ' xu.' };
    if (cost) P.coins -= cost; else P.chests[id] = have - n;
    const res = []; for (let i = 0; i < n; i++) res.push(rollOne(id));
    save(); return { ok: true, res, cost, used: cost ? 0 : n };
  }
  // nâng cấp: cơ hòm dùng bản trùng (cần lv+1 bản), cơ cửa hàng dùng xu; tối đa cấp 8 (lv 7)
  const CUE_MAX = 7;
  const isChestCue = (i) => i >= SN();
  const isLim = (i) => { const c = GC()[i]; return !!(c && c.chest && c.chest.lim); }; // cơ LIMITED: admin tặng, cấp tối đa, không bán
  function needCopies(i) { if (isLim(i)) return 0; const lv = (P.cueLv && P.cueLv[i]) || 0; return lv >= CUE_MAX ? 0 : lv + 1; }
  function sellPrice(i) {
    const c = GC()[i]; if (!c || !i || isLim(i)) return 0; const lv = (P.cueLv && P.cueLv[i]) || 0;
    if (c.chest) return SELLB[c.chest.tier] * (lv + 1) + SELLB[c.chest.tier] * (P.copies[i] || 0);
    let spent = 0; for (let k = 0; k < lv; k++) spent += upCost(k, c.price);
    return Math.round((c.price + spent) * 0.5 / 100) * 100;
  }
  function sellCue(i) {
    if (!P.own.cues.includes(i)) return { ok: false, error: 'Bạn chưa có cơ này.' };
    if (!i) return { ok: false, error: 'Không bán được cơ mặc định.' };
    if (isLim(i)) return { ok: false, error: 'Cơ Limited không bán được.' };
    if (P.cue === i) return { ok: false, error: 'Không bán được cơ đang dùng.' };
    const v = sellPrice(i); P.own.cues = P.own.cues.filter((x) => x !== i); delete P.copies[i]; if (P.cueLv) delete P.cueLv[i]; P.coins += v; save(); return { ok: true, coins: v };
  }
  const upCost = (lv, price) => { const base = Math.max(3000, price || 0); return Math.round(base * (0.8 + 0.6 * lv) / 100) * 100; };
  // ---------- hòm thư (quà admin gửi) ----------
  const MAIL_KINDS = ['coins', 'chest', 'cue', 'shopcue', 'frame', 'card'];
  function claimMail(id, m) {
    if (!m || P.mailDone.includes(id)) return { ok: false, error: 'Thư đã nhận.' };
    const got = []; if (!P.cueLv) P.cueLv = {};
    (Array.isArray(m.items) ? m.items : []).forEach((it) => {
      if (!it || !MAIL_KINDS.includes(it.k)) return; const n = Math.max(1, Math.min(1000000000, it.n | 0 || 1));
      if (it.k === 'coins') { P.coins = Math.max(0, P.coins + (it.n | 0)); got.push(it); }
      else if (it.k === 'chest') { addChest(it.id, Math.min(100, n)); got.push(it); }
      else if (it.k === 'card') { P.cards = (P.cards || 0) + Math.min(100, n); got.push(it); }
      else if (it.k === 'frame') { const fk = 'vf-' + it.id; if (FRAMES.some((f) => f.k === fk)) { if (!P.own.frames.includes(fk)) P.own.frames.push(fk); else P.coins += FRAME_DUP; got.push(it); } }
      else if (it.k === 'cue' || it.k === 'shopcue') {
        const ci = it.k === 'cue' ? SN() + window.BTCues.CUES.findIndex((x) => x.id === it.id) : it.i | 0;
        if (ci < 0 || ci >= GC().length || (it.k === 'cue' && ci < SN())) return;
        if (!P.own.cues.includes(ci)) P.own.cues.push(ci); else if (isChestCue(ci) && !isLim(ci)) P.copies[ci] = (P.copies[ci] || 0) + 1;
        got.push(it);
      }
    });
    P.mailDone.push(id); if (P.mailDone.length > 500) P.mailDone = P.mailDone.slice(-500); save(); return { ok: true, got };
  }
  function tourAbandon() { if (P.run) { P.run = null; save(); } }
  // ---------- thành tựu & danh hiệu ----------
  const cupCount = () => Object.values(P.cups || {}).reduce((a, b) => a + b, 0);
  const cupKinds = () => Object.keys(P.cups || {}).filter((k) => P.cups[k] > 0).length;
  const maxLv = () => Object.values(P.cueLv || {}).reduce((a, b) => Math.max(a, b), 0);
  const ACH = [
    { k: 'first', name: 'Ra mắt', desc: 'Chơi trận đầu tiên', f: () => [P.games, 1] },
    { k: 'win1', name: 'Chiến thắng đầu', desc: 'Thắng 1 trận', f: () => [P.wins, 1] },
    { k: 'win10', name: 'Cơ thủ chăm chỉ', desc: 'Thắng 10 trận', f: () => [P.wins, 10] },
    { k: 'win50', name: 'Lão luyện', desc: 'Thắng 50 trận', f: () => [P.wins, 50] },
    { k: 'win200', name: 'Bậc thầy', desc: 'Thắng 200 trận', f: () => [P.wins, 200] },
    { k: 'str5', name: 'Nóng tay', desc: 'Thắng 5 trận liên tiếp', f: () => [P.best || 0, 5] },
    { k: 'str10', name: 'Bất khả chiến bại', desc: 'Thắng 10 trận liên tiếp', f: () => [P.best || 0, 10] },
    { k: 'rkF', name: 'Lên hạng F', desc: 'Đạt hạng F−', f: () => [P.tier, 15] },
    { k: 'rkC', name: 'Lên hạng C', desc: 'Đạt hạng C−', f: () => [P.tier, 24] },
    { k: 'rkA', name: 'Đỉnh cao', desc: 'Đạt hạng A+', f: () => [P.tier, TOP] },
    { k: 'cup1', name: 'Cúp đầu tiên', desc: 'Vô địch 1 giải đấu', f: () => [cupCount(), 1] },
    { k: 'cup5', name: 'Tủ cúp', desc: 'Giành 5 chiếc cúp', f: () => [cupCount(), 5] },
    { k: 'cup10', name: 'Nhà sưu tập cúp', desc: 'Vô địch 10 giải khác nhau', f: () => [cupKinds(), 10] },
    { k: 'cup50', name: 'Bộ sưu tập vàng', desc: 'Vô địch 50 giải khác nhau', f: () => [cupKinds(), 50] },
    { k: 'cupall', name: 'Đại vô địch', desc: 'Vô địch đủ 100 giải', f: () => [cupKinds(), TOURS.length] },
    { k: 'rich', name: 'Đại gia', desc: 'Có 100.000 xu', f: () => [P.coins, 100000] },
    { k: 'cues10', name: 'Nhà sưu tầm', desc: 'Sở hữu 10 cây cơ', f: () => [P.own.cues.length, 10] },
    { k: 'up4', name: 'Thợ cả', desc: 'Nâng 1 cây cơ lên cấp 4', f: () => [maxLv(), 4] },
    { k: 'bet', name: 'Tay chơi', desc: 'Lãi từ cược 100.000 xu', f: () => [Math.max(0, P.betNet || 0), 100000] },
    { k: 'drill20', name: 'Học trò giỏi', desc: 'Hoàn thành 20 bài luyện tập', f: () => [Object.keys(P.drills || {}).length, 20] },
  ];
  function achievements() { return ACH.map((a) => { const [c, g] = a.f(); return { k: a.k, name: a.name, desc: a.desc, cur: Math.min(c, g), goal: g, done: c >= g }; }); }
  function rankTitle() { let t = RANK_TITLES[0][1]; RANK_TITLES.forEach(([m, n]) => { if (P.tier >= m) t = n; }); return t; }
  function titles() {
    const list = [{ k: '', name: rankTitle(), src: 'Theo hạng' }];
    TOURS.forEach((t) => { if (P.cups[t.id]) list.push({ k: 'tour-' + t.id, name: t.title, src: 'Vô địch ' + t.name }); });
    if ((P.best || 0) >= 10) list.push({ k: 'ach-str10', name: 'Bất khả chiến bại', src: 'Thành tựu' });
    if (cupKinds() >= TOURS.length) list.push({ k: 'ach-all', name: 'Đại vô địch', src: 'Thành tựu' });
    return list;
  }
  function title() { const l = titles(); const t = l.find((x) => x.k === P.titleSel); return (t || l[0]).name; }

  window.BTProfile = {
    bindAccount, unbind,
    LADDER, TOP,
    load, save,
    get: () => P,
    name: () => (P.name || '').trim() || 'Người chơi',
    setName(n) { P.name = String(n || '').slice(0, 16); save(); },
    hasName: () => !!(P.name || '').trim(),
    ALL_AVS, CARD_PRICE,
    get AVS() { return ALL_AVS.filter((a) => P.own.avs.includes(a.k)).map((a) => a.k); },
    isAv: (k) => ALL_AVS.some((a) => a.k === k),
    ownsAv: (k) => P.own.avs.includes(k),
    ownsCue: (i) => P.own.cues.includes(i),
    ownedCues: () => P.own.cues.slice().sort((a, b) => a - b),
    cue: () => P.cue,
    setCue(i) { if (P.own.cues.includes(i)) { P.cue = i; save(); } },
    cards: () => P.cards || 0,
    buy(kind, id, price) {
      if (kind === 'cue' && P.own.cues.includes(id)) return { ok: false, error: 'Bạn đã có cơ này.' };
      if (kind === 'av' && P.own.avs.includes(id)) return { ok: false, error: 'Bạn đã có ảnh này.' };
      if (kind === 'frame' && P.own.frames.includes(id)) return { ok: false, error: 'Bạn đã có khung này.' };
      if (P.coins < price) return { ok: false, error: 'Không đủ xu. Cần thêm ' + (price - P.coins).toLocaleString('vi-VN') + ' xu.' };
      P.coins -= price;
      if (kind === 'cue') P.own.cues.push(id);
      else if (kind === 'av') P.own.avs.push(id);
      else if (kind === 'card') P.cards = (P.cards || 0) + 1;
      else if (kind === 'frame') P.own.frames.push(id);
      save(); return { ok: true };
    },
    // nâng cấp cơ: 8 cấp (lv 0..7). Cơ hòm: dùng bản trùng (lv+1 bản). Cơ cửa hàng: dùng xu.
    CUE_MAX_LV: 7,
    cueLv: (i) => (isLim(i) ? CUE_MAX : (P.cueLv && P.cueLv[i]) || 0),
    copies: (i) => P.copies[i] || 0,
    needCopies, isChestCue, isLim, sellPrice, sellCue,
    upgradeCost(i, price) { const lv = (P.cueLv && P.cueLv[i]) || 0; if (lv >= CUE_MAX || isChestCue(i)) return 0; return upCost(lv, price); },
    upgradeCue(i, price) {
      if (!P.own.cues.includes(i)) return { ok: false, error: 'Bạn chưa có cơ này.' };
      if (!P.cueLv) P.cueLv = {}; const lv = P.cueLv[i] || 0; if (lv >= CUE_MAX) return { ok: false, error: 'Cơ đã đạt cấp tối đa.' };
      if (isChestCue(i)) { const need = lv + 1; if ((P.copies[i] || 0) < need) return { ok: false, error: 'Cần ' + need + ' bản trùng để lên cấp ' + (lv + 2) + '.' }; P.copies[i] -= need; P.cueLv[i] = lv + 1; save(); return { ok: true, lv: lv + 1, cost: 0 }; }
      const cost = upCost(lv, price); if (P.coins < cost) return { ok: false, error: 'Không đủ xu. Cần ' + cost.toLocaleString('vi-VN') + ' xu.' };
      P.coins -= cost; P.cueLv[i] = lv + 1; save(); return { ok: true, lv: lv + 1, cost };
    },
    CHESTS, RATE, PITY, FRAME_RATE, FRAME_PITY, SELLB,
    chests: (id) => P.chests[id] || 0,
    pity: (id) => P.pity[id] || 0,
    openChest, addChest: (id, n) => { addChest(id, n); save(); },
    claimMail, mailDone: (id) => P.mailDone.includes(id),
    // tiền cược chơi với bạn: giữ cược lúc vào trận, trả 2 lần cược cho người thắng
    stake(n) { n = Math.max(0, Math.floor(n || 0)); if (!n) return { ok: true }; if (P.coins < n) return { ok: false, error: 'Không đủ xu để cược.' }; P.coins -= n; P.betHeld = n; save(); return { ok: true }; },
    settleBet(won) { const n = P.betHeld || 0; P.betHeld = 0; if (won && n) P.coins += n * 2; if (n) { P.betNet = (P.betNet || 0) + (won ? n : -n); } save(); return won ? n : -n; },
    betHeld: () => P.betHeld || 0,
    shields: () => P.shield || 0,
    FRAMES, TOURS,
    frame: () => P.frame || '',
    ownsFrame: (k) => P.own.frames.includes(k),
    setFrame(k) { if (!k || P.own.frames.includes(k)) { P.frame = k || ''; save(); } },
    tourEnter, tourResult, tourAbandon,
    run: () => P.run,
    cups: () => Object.assign({}, P.cups),
    achievements, titles, title, rankTitle,
    setTitle(k) { P.titleSel = k; save(); },
    role: () => 'User',
    stats: () => ({ games: P.games, wins: P.wins, st: P.st || {}, best: P.best || 0, streak: P.streak || 0, betNet: P.betNet || 0, cups: cupCount() }),
    useCard(n) { n = String(n || '').trim(); if ((P.cards || 0) < 1) return { ok: false, error: 'Bạn chưa có thẻ đổi tên.' }; if (n.length < 2) return { ok: false, error: 'Tên cần ít nhất 2 ký tự.' }; P.cards--; P.name = n.slice(0, 16); save(); return { ok: true }; },
    av: () => 'assets/av-' + (P.av || 'blue') + '.webp',
    avKey: () => P.av || 'blue',
    setAv(k) { P.av = k; save(); },
    addCoins(n) { P.coins += n; save(); },
    // xu admin cộng/trừ: mỗi lệnh chỉ áp dụng một lần trên tài khoản
    applyGrants(g) { if (!g) return 0; P.grantsDone = P.grantsDone || []; let sum = 0; for (const [id, v] of Object.entries(g)) { if (P.grantsDone.includes(id)) continue; P.grantsDone.push(id); sum += v.coins | 0; } if (P.grantsDone.length > 300) P.grantsDone = P.grantsDone.slice(-300); if (sum) { P.coins = Math.max(0, P.coins + sum); } save(); return sum; },
    rank: () => LADDER[P.tier],
    rankName, nextName,
    pct: () => Math.max(0, Math.min(100, P.pts)),
    missions() {
      return MIS.map((m, i) => ({ name: m.name, goal: m.goal, cur: Math.min(m.goal, P.mis[m.k] || 0), done: P.mis.claimed[i], reward: m.reward }));
    },
    reset() { P = DEF(); P.mis = freshMis(); save(); },
    finishMatch, soloRack, drillDone,
    isDrillDone: (id) => !!(P.drills && P.drills[id]),
    tier: () => P.tier,
  };
})();
