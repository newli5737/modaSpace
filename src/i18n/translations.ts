import { ProductCategory } from '../types/showroom';

export type Language = 'en' | 'vi';

export const CATEGORY_LABELS: Record<Language, Record<ProductCategory, string>> = {
  en: {
    'Living Room': 'Living Room',
    'Dining Room': 'Dining Room',
    Bedroom: 'Bedroom',
    Lighting: 'Lighting',
    Accessories: 'Accessories',
  },
  vi: {
    'Living Room': 'Phòng Khách',
    'Dining Room': 'Phòng Ăn',
    Bedroom: 'Phòng Ngủ',
    Lighting: 'Đèn Chiếu Sáng',
    Accessories: 'Phụ Kiện',
  },
};

export interface Translations {
  meta: {
    title: string;
  };
  layout: {
    skipToContent: string;
  };
  nav: {
    home: string;
    virtualExperience: string;
    collections: string;
    about: string;
    contact: string;
    exploreShowroom: string;
    openMenu: string;
    closeMenu: string;
    languageSelectorLabel: string;
    mainNavLabel: string;
    mobileNavLabel: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    demoInfoHeading: string;
    demoBrand: string;
    sampleContact: string;
    currencyNote: string;
    sendInquiry: string;
    copyrightSuffix: string;
    panoramaAttribution: string;
  };
  home: {
    heroEyebrow: string;
    heroHeadline: string;
    heroDescription: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    featuredEyebrow: string;
    featuredHeadline: string;
    featuredDescription: string;
    featuredBadge: string;
    featuredImageAlt: string;
    featuredRoomTitle: string;
    featuredRoomDesc: string;
    featuredCta: string;
    collectionsEyebrow: string;
    collectionsHeadline: string;
    viewAllCollections: string;
    catLivingDesc: string;
    catDiningDesc: string;
    catBedroomDesc: string;
    philosophyEyebrow: string;
    philosophyHeadline: string;
    philosophyP1: string;
    philosophyP2: string;
    philosophyCta: string;
  };
  viewer: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    pageTitle: string;
    pageInstruction: string;
    currentRoomLabel: string;
    loadingRoom: string;
    errorTitle: string;
    retryScene: string;
    returnLivingRoom: string;
    sourcePrefix: string;
    roomsHeading: string;
    loadingStatus: string;
    viewingNow: string;
    selectRoomLabel: string;
    inspectProductPrefix: string;
    controls: {
      toolbarLabel: string;
      zoomIn: string;
      zoomOut: string;
      resetView: string;
      enterFullscreen: string;
      exitFullscreen: string;
      toggleHelp: string;
    };
    productPanel: {
      closeLabel: string;
      demoPriceLabel: string;
      dimensionsLabel: string;
      materialsLabel: string;
      viewInCollections: string;
      returnToView: string;
    };
    help: {
      eyebrow: string;
      title: string;
      closeLabel: string;
      lookTitle: string;
      lookDesc: string;
      zoomTitle: string;
      zoomDesc: string;
      productTitle: string;
      productDesc: string;
      roomTitle: string;
      roomDesc: string;
      resetTitle: string;
      resetDescBefore: string;
      resetDescAfter: string;
      continueExploring: string;
    };
  };
  collections: {
    eyebrow: string;
    title: string;
    description: string;
    allCategory: string;
    filterLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    showingPrefix: string;
    pieceSingular: string;
    piecePlural: string;
    inCategoryPrefix: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
    viewDetails: string;
    viewDetailsFor: string;
    modal: {
      closeLabel: string;
      demoPriceLabel: string;
      dimensionsLabel: string;
      materialsLabel: string;
      viewInShowroom: string;
      closeButton: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    craftEyebrow: string;
    craftTitle: string;
    craftP1: string;
    craftP2: string;
    craftImageAlt: string;
    principlesHeading: string;
    principles: { title: string; description: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    noticeTitle: string;
    noticeBody: string;
    noticeContact: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodyMiddle: string;
    successBodySuffix: string;
    submitAnother: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      optional: string;
      subject: string;
      message: string;
      submit: string;
    };
    errors: {
      name: string;
      emailRequired: string;
      emailInvalid: string;
      subject: string;
      message: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    meta: {
      title: 'MODA SPACE — 360° Virtual Furniture Showroom',
    },
    layout: {
      skipToContent: 'Skip to main content',
    },
    nav: {
      home: 'Home',
      virtualExperience: 'Virtual Experience',
      collections: 'Collections',
      about: 'About',
      contact: 'Contact',
      exploreShowroom: 'Explore Showroom',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSelectorLabel: 'Language selector',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
    },
    footer: {
      tagline:
        'Explore Every Space. Experience Every Detail. A contemporary furniture and interior showroom demonstration featuring an interactive 360° virtual experience.',
      navigationHeading: 'Navigation',
      demoInfoHeading: 'Showroom Demo Info',
      demoBrand: 'Demo Brand: MODA SPACE Contemporary Interiors',
      sampleContact: 'Sample Contact: showroom@modaspace.example',
      currencyNote: 'Currency: USD (fictional demonstration pricing)',
      sendInquiry: 'Send an Inquiry',
      copyrightSuffix: 'MODA SPACE. Fictional commercial showcase demo.',
      panoramaAttribution:
        '360° equirectangular panoramas sourced from Poly Haven (Greg Zaal, CC0).',
    },
    home: {
      heroEyebrow: 'Contemporary Living',
      heroHeadline: 'Spaces Designed to Be Experienced.',
      heroDescription:
        'Discover thoughtfully curated interiors, timeless furniture and inspiring living spaces. Explore our showroom from anywhere through an immersive 360° experience.',
      heroPrimaryCta: 'Explore Virtual Showroom',
      heroSecondaryCta: 'Discover Collections',
      heroImageAlt:
        'Sunlit MODA SPACE contemporary furniture showroom with modular sofa and travertine coffee table',
      featuredEyebrow: '360° Virtual Showroom',
      featuredHeadline: 'Your Next Space, Just a Click Away.',
      featuredDescription:
        'Walk through our showroom, discover every corner and experience the details before your visit.',
      featuredBadge: '360° Interactive Tour',
      featuredImageAlt:
        'Interactive 360-degree showroom preview spanning living and dining zones',
      featuredRoomTitle: 'Four Curated Rooms',
      featuredRoomDesc:
        'Look around the Living Room, Dining Room, Master Bedroom, and Main Showroom in full 360 degrees. Select furniture markers inside each space to inspect materials, dimensions, and demo pricing.',
      featuredCta: 'Enter 360° Showroom',
      collectionsEyebrow: 'Curated Catalog',
      collectionsHeadline: 'Collections by Room',
      viewAllCollections: 'View All Collections',
      catLivingDesc: 'Modular seating, sculptural tables, and calm lounge proportions.',
      catDiningDesc: 'Solid white oak tables and sculpted chairs crafted for gathering.',
      catBedroomDesc: 'Low architectural timber frames, linen upholstery, and soft light.',
      philosophyEyebrow: 'Brand Philosophy',
      philosophyHeadline: 'Thoughtful Design. Meaningful Living.',
      philosophyP1:
        'MODA SPACE pairs tactile natural materials—solid white oak, honed travertine, undyed wool, and Belgian linen—with architectural proportions meant to endure everyday living.',
      philosophyP2:
        'By presenting each piece within full-scale, navigable rooms rather than isolated product thumbnails, our virtual showroom lets you evaluate scale, sightlines, and material harmony before stepping inside.',
      philosophyCta: 'Read Our Design Approach',
    },
    viewer: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Virtual Experience',
      pageTitle: '360° Virtual Showroom',
      pageInstruction:
        'Drag to look around, zoom in on materials, and select markers to inspect pieces or move between rooms.',
      currentRoomLabel: 'Current room:',
      loadingRoom: 'Loading',
      errorTitle: 'Unable to Load Room Panorama',
      retryScene: 'Retry Scene',
      returnLivingRoom: 'Return to Living Room',
      sourcePrefix: 'Panorama source:',
      roomsHeading: 'Showroom Rooms',
      loadingStatus: 'Loading room…',
      viewingNow: 'Viewing now',
      selectRoomLabel: 'Select showroom room',
      inspectProductPrefix: 'Inspect product:',
      controls: {
        toolbarLabel: 'Panorama viewer controls',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        resetView: 'Reset camera view',
        enterFullscreen: 'Enter fullscreen',
        exitFullscreen: 'Exit fullscreen',
        toggleHelp: 'Toggle interaction guide',
      },
      productPanel: {
        closeLabel: 'Close product details',
        demoPriceLabel: 'Demo price:',
        dimensionsLabel: 'Dimensions',
        materialsLabel: 'Materials',
        viewInCollections: 'View in Collections',
        returnToView: 'Return to 360° View',
      },
      help: {
        eyebrow: 'Interaction Guide',
        title: 'Navigating the Showroom',
        closeLabel: 'Close interaction guide',
        lookTitle: 'Look around:',
        lookDesc:
          'Click and drag (or swipe on touch devices) to pan 360° horizontally and vertically.',
        zoomTitle: 'Zoom:',
        zoomDesc: 'Use the + and − controls or scroll your mouse wheel to inspect furniture details.',
        productTitle: 'Product markers:',
        productDesc:
          'Select any light circular pin (+) to open piece specifications and demo pricing.',
        roomTitle: 'Room markers:',
        roomDesc:
          'Select dark arrow pins or use the room strip below to move between spaces.',
        resetTitle: 'Reset & Fullscreen:',
        resetDescBefore: "Reset restores the room's starting view;",
        resetDescAfter: 'enters fullscreen (press Esc to exit).',
        continueExploring: 'Continue Exploring',
      },
    },
    collections: {
      eyebrow: 'Furniture & Lighting Catalog',
      title: 'Collections',
      description:
        'Curated showroom pieces featuring natural oak, travertine, brushed bronze, and woven textiles. All prices shown are fictional demonstration figures in USD.',
      allCategory: 'All',
      filterLabel: 'Filter collections by category',
      searchLabel: 'Search furniture catalog',
      searchPlaceholder: 'Search pieces or materials...',
      clearSearch: 'Clear search',
      showingPrefix: 'Showing',
      pieceSingular: 'piece',
      piecePlural: 'pieces',
      inCategoryPrefix: 'in',
      emptyTitle: 'No matching pieces found',
      emptyDesc: 'Try clearing your search term or switching back to all categories.',
      resetFilters: 'Reset Filters',
      viewDetails: 'View Details',
      viewDetailsFor: 'View details for',
      modal: {
        closeLabel: 'Close product details',
        demoPriceLabel: 'Demo price:',
        dimensionsLabel: 'Dimensions',
        materialsLabel: 'Materials',
        viewInShowroom: 'View in 360° Showroom',
        closeButton: 'Close',
      },
    },
    about: {
      eyebrow: 'About MODA SPACE',
      title: 'Contemporary Furniture Presented Within Living Architecture.',
      lead: 'MODA SPACE is a contemporary furniture and interior design showroom concept built around calm spatial composition and remote 360° exploration.',
      craftEyebrow: 'Materials & Craftsmanship',
      craftTitle: 'Tactile Surfaces That Age with Grace.',
      craftP1:
        'From kiln-dried oak joinery to unglazed stoneware and matte-sealed travertine, our curated collection emphasizes natural grain, mineral variation, and breathable woven upholstery.',
      craftP2:
        'In our 360° virtual showroom, visitors can inspect how light moves across these surfaces and review exact dimensions before arranging an in-person consultation.',
      craftImageAlt: 'Natural white oak joinery, travertine stone, and linen fabric material study',
      principlesHeading: 'Design Principles',
      principles: [
        {
          title: 'Spatial Context First',
          description:
            'Furniture belongs in architectural light and proportion. Our virtual showroom presents each object inside full rooms rather than detached white-box cutouts.',
        },
        {
          title: 'Honest Material Palette',
          description:
            'Solid European white oak, honed travertine, undyed wool, and raw Belgian flax bring warmth without synthetic coatings or visual noise.',
        },
        {
          title: 'Quiet Utility',
          description:
            'Every piece is shaped around daily use—generous seating depth, balanced table clearings, and soft ambient illumination.',
        },
      ],
      ctaTitle: 'Step Inside the Virtual Showroom',
      ctaDesc: 'Move across four connected rooms and inspect curated furniture pieces in 360°.',
      ctaButton: 'Explore Virtual Showroom',
    },
    contact: {
      eyebrow: 'Showroom Inquiries',
      title: 'Contact',
      lead: 'Interested in commissioning an interactive 360° showroom experience or requesting sample specifications? Use the inquiry form to test the client contact workflow.',
      noticeTitle: 'Frontend Demonstration Notice',
      noticeBody:
        'This site is a frontend commercial demonstration. Submitting the form validates your input locally and displays a preview confirmation—no email is sent unless a backend or email service is connected.',
      noticeContact: 'Demo contact: showroom@modaspace.example',
      successTitle: 'Inquiry Validated (Demo Preview)',
      successBodyPrefix: 'Thank you,',
      successBodyMiddle: 'Your inquiry regarding',
      successBodySuffix:
        'passed client-side validation. Because this is a static frontend demonstration, no email was actually transmitted.',
      submitAnother: 'Submit Another Demo Inquiry',
      fields: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        optional: '(optional)',
        subject: 'Subject',
        message: 'Message',
        submit: 'Send Demo Inquiry',
      },
      errors: {
        name: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address (for example, name@domain.com).',
        subject: 'Please enter a subject for your inquiry.',
        message: 'Please enter a message of at least 10 characters.',
      },
    },
  },
  vi: {
    meta: {
      title: 'MODA SPACE — Showroom Nội Thất Ảo 360°',
    },
    layout: {
      skipToContent: 'Chuyển tới nội dung chính',
    },
    nav: {
      home: 'Trang Chủ',
      virtualExperience: 'Trải Nghiệm 360°',
      collections: 'Bộ Sưu Tập',
      about: 'Giới Thiệu',
      contact: 'Liên Hệ',
      exploreShowroom: 'Khám Phá Showroom',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
      languageSelectorLabel: 'Chọn ngôn ngữ',
      mainNavLabel: 'Điều hướng chính',
      mobileNavLabel: 'Điều hướng di động',
    },
    footer: {
      tagline:
        'Khám phá từng không gian. Cảm nhận từng chi tiết. Bản trình diễn showroom nội thất đương đại tích hợp trải nghiệm tham quan ảo 360° tương tác trực tiếp.',
      navigationHeading: 'Điều Hướng',
      demoInfoHeading: 'Thông Tin Bản Demo',
      demoBrand: 'Thương hiệu demo: MODA SPACE Contemporary Interiors',
      sampleContact: 'Email mẫu: showroom@modaspace.example',
      currencyNote: 'Đơn vị tiền tệ: USD (giá minh họa giả định)',
      sendInquiry: 'Gửi Yêu Cầu Tư Vấn',
      copyrightSuffix: 'MODA SPACE. Bản trình diễn thương mại giả định.',
      panoramaAttribution:
        'Ảnh toàn cảnh 360° equirectangular từ Poly Haven (Greg Zaal, giấy phép CC0).',
    },
    home: {
      heroEyebrow: 'Không Gian Đương Đại',
      heroHeadline: 'Không Gian Được Tạo Ra Để Trải Nghiệm.',
      heroDescription:
        'Khám phá những không gian nội thất được tuyển chọn tinh tế, thiết kế vượt thời gian và đầy cảm hứng. Tham quan showroom của chúng tôi từ bất cứ đâu qua trải nghiệm 360° sống động.',
      heroPrimaryCta: 'Khám Phá Showroom Ảo',
      heroSecondaryCta: 'Xem Bộ Sưu Tập',
      heroImageAlt:
        'Showroom nội thất đương đại MODA SPACE tràn ngập ánh sáng với sofa mô-đun và bàn trà đá travertine',
      featuredEyebrow: 'Showroom Ảo 360°',
      featuredHeadline: 'Không Gian Mơ Ước, Chỉ Cách Một Cú Nhấp.',
      featuredDescription:
        'Dạo bước quanh showroom, khám phá từng góc nhỏ và cảm nhận chi tiết vật liệu trước khi ghé thăm trực tiếp.',
      featuredBadge: 'Tham Quan 360° Tương Tác',
      featuredImageAlt:
        'Hình xem trước showroom tương tác 360 độ kết nối khu vực phòng khách và phòng ăn',
      featuredRoomTitle: 'Bốn Không Gian Tuyển Chọn',
      featuredRoomDesc:
        'Xoay nhìn toàn cảnh 360° tại Phòng Khách, Phòng Ăn, Phòng Ngủ Master và Showroom Chính. Chọn các điểm đánh dấu trên đồ nội thất để xem chất liệu, kích thước và giá demo.',
      featuredCta: 'Vào Showroom 360°',
      collectionsEyebrow: 'Danh Mục Tuyển Chọn',
      collectionsHeadline: 'Bộ Sưu Tập Theo Phòng',
      viewAllCollections: 'Xem Tất Cả Bộ Sưu Tập',
      catLivingDesc: 'Sofa mô-đun, bàn trà điêu khắc và tỷ lệ thư giãn cân bằng.',
      catDiningDesc: 'Bàn gỗ sồi nguyên khối và ghế uốn cong cho những bữa sum vầy.',
      catBedroomDesc: 'Giường gỗ dáng thấp, vải lanh tự nhiên và ánh sáng dịu nhẹ.',
      philosophyEyebrow: 'Triết Lý Thương Hiệu',
      philosophyHeadline: 'Thiết Kế Tinh Tế. Trải Nghiệm Sống Sâu Sắc.',
      philosophyP1:
        'MODA SPACE kết hợp vật liệu tự nhiên giàu xúc cảm—gỗ sồi trắng nguyên khối, đá travertine mài mờ, len chưa tẩy nhuộm và vải lanh Bỉ—cùng tỷ lệ kiến trúc bền vững theo năm tháng.',
      philosophyP2:
        'Thay vì đặt từng món đồ trên nền trắng tách biệt, showroom ảo đặt sản phẩm vào đúng bối cảnh không gian thực tế để bạn đánh giá tỷ lệ, hướng nhìn và sự hài hòa chất liệu.',
      philosophyCta: 'Tìm Hiểu Tư Duy Thiết Kế',
    },
    viewer: {
      breadcrumbHome: 'Trang Chủ',
      breadcrumbCurrent: 'Trải Nghiệm 360°',
      pageTitle: 'Showroom Ảo 360°',
      pageInstruction:
        'Kéo để xoay góc nhìn, cuộn hoặc dùng nút để phóng to, và chọn các điểm ghim để xem sản phẩm hoặc chuyển phòng.',
      currentRoomLabel: 'Phòng hiện tại:',
      loadingRoom: 'Đang tải',
      errorTitle: 'Không Thể Tải Ảnh Toàn Cảnh',
      retryScene: 'Thử Lại Phòng Này',
      returnLivingRoom: 'Quay Về Phòng Khách',
      sourcePrefix: 'Nguồn ảnh 360°:',
      roomsHeading: 'Các Phòng Showroom',
      loadingStatus: 'Đang tải phòng…',
      viewingNow: 'Đang xem',
      selectRoomLabel: 'Chọn phòng showroom',
      inspectProductPrefix: 'Xem sản phẩm:',
      controls: {
        toolbarLabel: 'Công cụ điều khiển trình xem 360°',
        zoomIn: 'Phóng to',
        zoomOut: 'Thu nhỏ',
        resetView: 'Đặt lại góc nhìn',
        enterFullscreen: 'Toàn màn hình',
        exitFullscreen: 'Thoát toàn màn hình',
        toggleHelp: 'Bật/tắt hướng dẫn thao tác',
      },
      productPanel: {
        closeLabel: 'Đóng chi tiết sản phẩm',
        demoPriceLabel: 'Giá demo:',
        dimensionsLabel: 'Kích thước',
        materialsLabel: 'Chất liệu',
        viewInCollections: 'Xem Trong Bộ Sưu Tập',
        returnToView: 'Quay Lại Góc Nhìn 360°',
      },
      help: {
        eyebrow: 'Hướng Dẫn Tương Tác',
        title: 'Cách Tham Quan Showroom',
        closeLabel: 'Đóng hướng dẫn thao tác',
        lookTitle: 'Xoay nhìn xung quanh:',
        lookDesc:
          'Nhấn giữ và kéo chuột (hoặc vuốt trên màn hình cảm ứng) để xoay 360° theo chiều ngang và dọc.',
        zoomTitle: 'Phóng to / Thu nhỏ:',
        zoomDesc:
          'Dùng nút + / − hoặc con lăn chuột để quan sát kỹ bề mặt và chi tiết nội thất.',
        productTitle: 'Điểm ghim sản phẩm:',
        productDesc:
          'Chọn nút tròn sáng (+) để mở bảng thông tin thông số và giá demo của món đồ.',
        roomTitle: 'Điểm ghim chuyển phòng:',
        roomDesc:
          'Chọn nút mũi tên tối hoặc thanh chọn phòng bên dưới để di chuyển sang không gian khác.',
        resetTitle: 'Đặt lại & Toàn màn hình:',
        resetDescBefore: 'Nút Đặt lại đưa góc nhìn về vị trí ban đầu;',
        resetDescAfter: 'bật chế độ toàn màn hình (nhấn Esc để thoát).',
        continueExploring: 'Tiếp Tục Khám Phá',
      },
    },
    collections: {
      eyebrow: 'Danh Mục Nội Thất & Đèn',
      title: 'Bộ Sưu Tập',
      description:
        'Các thiết kế tuyển chọn sử dụng gỗ sồi tự nhiên, đá tự nhiên, đồng xước và vải dệt thủ công. Mọi mức giá hiển thị bằng USD chỉ mang tính chất minh họa cho bản demo.',
      allCategory: 'Tất Cả',
      filterLabel: 'Lọc bộ sưu tập theo danh mục',
      searchLabel: 'Tìm kiếm danh mục nội thất',
      searchPlaceholder: 'Tìm tên sản phẩm hoặc chất liệu...',
      clearSearch: 'Xóa tìm kiếm',
      showingPrefix: 'Đang hiển thị',
      pieceSingular: 'sản phẩm',
      piecePlural: 'sản phẩm',
      inCategoryPrefix: 'thuộc mục',
      emptyTitle: 'Không tìm thấy sản phẩm phù hợp',
      emptyDesc: 'Hãy thử xóa từ khóa tìm kiếm hoặc chuyển về xem tất cả danh mục.',
      resetFilters: 'Đặt Lại Bộ Lọc',
      viewDetails: 'Xem Chi Tiết',
      viewDetailsFor: 'Xem chi tiết cho',
      modal: {
        closeLabel: 'Đóng chi tiết sản phẩm',
        demoPriceLabel: 'Giá demo:',
        dimensionsLabel: 'Kích thước',
        materialsLabel: 'Chất liệu',
        viewInShowroom: 'Xem Trong Showroom 360°',
        closeButton: 'Đóng',
      },
    },
    about: {
      eyebrow: 'Về MODA SPACE',
      title: 'Nội Thất Đương Đại Trong Bối Cảnh Kiến Trúc Sống.',
      lead: 'MODA SPACE là mô hình showroom nội thất và thiết kế không gian đương đại xoay quanh bố cục tĩnh tại và trải nghiệm khám phá 360° từ xa.',
      craftEyebrow: 'Vật Liệu & Chế Tác',
      craftTitle: 'Bề Mặt Mộc Mạc Đẹp Dần Theo Thời Gian.',
      craftP1:
        'Từ mộng gỗ sồi sấy khô đến gốm mộc không men và đá hoàn thiện mờ, bộ sưu tập đề cao vân gỗ tự nhiên, sắc đá nguyên bản và chất vải dệt thoáng khí.',
      craftP2:
        'Trong showroom ảo 360°, khách tham quan có thể quan sát ánh sáng tương tác trên từng bề mặt và kiểm tra kích thước thực tế trước khi đặt lịch tư vấn.',
      craftImageAlt: 'Nghiên cứu vật liệu gỗ sồi tự nhiên, đá và vải dệt thủ công',
      principlesHeading: 'Nguyên Tắc Thiết Kế',
      principles: [
        {
          title: 'Bối Cảnh Không Gian Là Trước Hết',
          description:
            'Nội thất chỉ bộc lộ hết vẻ đẹp khi đặt trong ánh sáng và tỷ lệ kiến trúc thực tế. Showroom ảo trình bày từng sản phẩm trọn vẹn trong căn phòng thay vì ảnh tách nền rời rạc.',
        },
        {
          title: 'Bảng Vật Liệu Trung Thực',
          description:
            'Gỗ sồi trắng châu Âu, đá tự nhiên mài mờ, len nguyên bản và vải lanh Bỉ mang lại sự ấm áp mà không cần lớp phủ nhân tạo hay chi tiết thừa.',
        },
        {
          title: 'Công Năng Điềm Tĩnh',
          description:
            'Mỗi thiết kế đều phục vụ sinh hoạt hằng ngày—độ sâu mặt ngồi thoải mái, khoảng thoáng bàn ăn cân đối và nguồn sáng dịu mắt.',
        },
      ],
      ctaTitle: 'Bước Vào Showroom Ảo 360°',
      ctaDesc:
        'Di chuyển qua bốn không gian liên thông và xem chi tiết từng sản phẩm ở góc nhìn 360°.',
      ctaButton: 'Khám Phá Showroom Ảo',
    },
    contact: {
      eyebrow: 'Liên Hệ Showroom',
      title: 'Liên Hệ',
      lead: 'Bạn muốn tìm hiểu giải pháp website tích hợp showroom ảo 360° hoặc xem mẫu thông số sản phẩm? Hãy thử biểu mẫu liên hệ bên dưới.',
      noticeTitle: 'Thông Báo Bản Demo Frontend',
      noticeBody:
        'Đây là trang trình diễn frontend thương mại. Khi gửi biểu mẫu, hệ thống chỉ kiểm tra hợp lệ tại trình duyệt và hiển thị xác nhận mô phỏng—không có email nào được gửi đi trừ khi tích hợp backend.',
      noticeContact: 'Email demo: showroom@modaspace.example',
      successTitle: 'Đã Xác Nhận Biểu Mẫu (Bản Demo)',
      successBodyPrefix: 'Cảm ơn',
      successBodyMiddle: 'Yêu cầu của bạn về chủ đề',
      successBodySuffix:
        'đã vượt qua bước kiểm tra dữ liệu phía client. Vì đây là bản trình diễn frontend tĩnh nên không có email thực tế nào được gửi đi.',
      submitAnother: 'Gửi Thêm Yêu Cầu Demo',
      fields: {
        name: 'Họ và tên',
        email: 'Email',
        phone: 'Số điện thoại',
        optional: '(không bắt buộc)',
        subject: 'Chủ đề',
        message: 'Nội dung tin nhắn',
        submit: 'Gửi Yêu Cầu Demo',
      },
      errors: {
        name: 'Vui lòng nhập họ và tên của bạn.',
        emailRequired: 'Vui lòng nhập địa chỉ email.',
        emailInvalid: 'Vui lòng nhập email hợp lệ (ví dụ: ten@domain.com).',
        subject: 'Vui lòng nhập chủ đề liên hệ.',
        message: 'Vui lòng nhập nội dung tối thiểu 10 ký tự.',
      },
    },
  },
};
