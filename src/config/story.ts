/**
 * BẢNG ĐIỀU KHIỂN & CẤU HÌNH DỰ ÁN: FISCH & MINOU - OUR FIRST 100 DAYS
 * ---------------------------------------------------------------------
 * Bạn có thể chỉnh sửa mọi thông tin cá nhân, ngày tháng, nội dung thư,
 * ảnh kỷ niệm và lời chúc ngay tại tệp này một cách dễ dàng.
 */

export interface PhotoItem {
  id: string;
  placeholderKey: string; // e.g. [PHOTO_1]
  imageSrc: string;        // Đường dẫn ảnh thực tế (/images/photo-1.jpg)
  fallbackIllustration?: string; // Tranh khắc minh họa thực vật cổ điển hiển thị khi chưa có ảnh cá nhân
  title: string;
  caption: string;
  date?: string;
  rotationDeg?: number;    // Góc xoay nhẹ phong cách Polaroid (-2.5 đến 2.5 độ)
}

export interface StoryConfig {
  couple: {
    senderNickname: string;    // "Minou" (người viết thư - chú mèo nhỏ)
    senderMeaning: string;     // "Tiếng Pháp nghĩa là mèo con thân mật"
    recipientNickname: string; // "Fisch" (người nhận thư - chú cá nhỏ)
    recipientMeaning: string;  // "Tiếng Đức nghĩa là chú cá nhỏ"
    themeTitle: string;        // "A Little Christmas Letter"
  };
  dates: {
    startDate: string;              // YYYY-MM-DD: Ngày bắt đầu yêu nhau (14/09/2026)
    countStartDayAsDayOne: boolean; // true: Ngày bắt đầu tính là ngày thứ 1
    day100Date: string;             // YYYY-MM-DD: Ngày thứ 100 (22/12/2026)
    christmasDate: string;          // YYYY-MM-DD: Giáng sinh (25/12/2026)
  };
  audio: {
    src: string;          // Mặc định: "/music/christmas-piano.mp3"
    title: string;
    artist: string;
  };
  envelope: {
    salutation: string;
    subtitle: string;
    authorNote: string;
    buttonText: string;
  };
  letter: {
    heading: string;
    dateLabel: string;
    openingGreeting: string;
    paragraphs: string[];
    customMemoryPlaceholder: string;
    closingGreeting: string;
    signature: string;
  };
  timeline: {
    quote: string;
    milestones: Array<{
      date: string;
      label: string;
      title: string;
      description: string;
      iconType: 'beginning' | 'hundred' | 'christmas';
    }>;
  };
  photos: PhotoItem[];
  christmas: {
    title: string;
    subtitle: string;
    cardMessage: string[];
    wishes: string;
  };
  secretGift: {
    teaserTitle: string;
    teaserPrompt: string;
    openButtonText: string;
    secretNoteTitle: string;
    secretMessage: string;
    secretPlaceholderTag: string; // [SECRET_MESSAGE]
    signOff: string;
  };
}

/**
 * Hàm tính toán số ngày yêu nhau tự động dựa vào startDate
 */
export function calculateDaysTogether(
  startDateStr: string,
  countStartAsOne: boolean = true,
  currentDate?: Date
): number {
  const start = new Date(startDateStr);
  const now = currentDate || new Date();
  
  // Chuẩn hóa về 00:00:00 UTC để tính số ngày nguyên
  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcNow = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  
  const diffTime = utcNow - utcStart;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  return countStartAsOne ? diffDays + 1 : diffDays;
}

/**
 * Hàm tính ngày thứ 100 dựa vào startDate
 */
export function calculate100thDate(startDateStr: string, countStartAsOne: boolean = true): string {
  const start = new Date(startDateStr);
  const targetDays = countStartAsOne ? 99 : 100;
  start.setDate(start.getDate() + targetDays);
  return start.toISOString().split('T')[0];
}

export const STORY_CONFIG: StoryConfig = {
  couple: {
    senderNickname: "Minou",
    senderMeaning: "Tiếng Pháp mang nghĩa thân mật như một chú mèo nhỏ",
    recipientNickname: "Fisch",
    recipientMeaning: "Tiếng Đức mang nghĩa là một chú cá nhỏ an nhiên",
    themeTitle: "A Little Christmas Letter",
  },
  dates: {
    startDate: "2026-09-14",
    countStartDayAsDayOne: false,
    day100Date: "2026-12-23",
    christmasDate: "2026-12-25",
  },
  audio: {
    src: "/music/christmas-piano.mp3",
    title: "Silent Night & Warm Winter Piano",
    artist: "Acoustic Piano & Music Box",
  },
  envelope: {
    salutation: "To my dearest Fisch",
    subtitle: "100 days, a thousand little feelings, and one Christmas letter.",
    authorNote: "Written with love, by Minou.",
    buttonText: "Open the letter",
  },
  letter: {
    heading: "A letter for Fisch",
    dateLabel: "Ngày 23 tháng 12 năm 2026 · Mùa đông",
    openingGreeting: "Gửi Fisch của mình,",
    paragraphs: [
      "Những ngày cuối năm đôi khi lại là những ngày dài nhất, mà cũng là những ngày ngắn nhất. Nếu mỗi mùa đều có một sứ mệnh của nó thì chác hẳn mùa đông là để t nhìn lại một năm. Một năm, chiếu theo đời người thì cũng chẳng dài, nhưng mỗi một năm đều có những dấu ấn, những thành tựu, mà hơn cả, chính là lúc chúng ta đến với nhau, và ngay tại đây, ta lại có thời gian để nhìn lại một hành trình.",

      "Nếu ai đó hỏi rằng một trăm ngày có đủ để tạo ra ảnh hưởng không, mình chắc sẽ trả lời là không. Nhưng một trăm ngày đầu tiên mình quen nhau thật lại chứa nhiều cảm xúc. Một hành trình mà mình không nghĩ sẽ có ngày bắt đầu, lại đã trọn vẹn kết thúc vào hôm nay. Những ngày đâu tiên chắc là những ngày tuyệt vời nhất. Lần đầu tiên, mình có một người để chờ đợi, để nhung nhớ. Mình trân trọng từng phút giây được ở bên bạn, quý trọng từng lần ôm, từng nụ hôn. Rồi cũng có những lần mình giận nhau, mặc dù chưa đến mức, nhưng mỗi lần như thế lại là một lần để mình hoàn thiện bản thân hơn. Dù mình vẫn chưa làm được gì nhiều, nhưng chắc chắn sau này sẽ có những \"món quà\" lớn hơn nhiều.",

      "Đối với mình mà nói, cá vẫn là một người rất đặc biệt. Mặc dù đã gặp gỡ nhiều người, có những người giỏi hơn, tốt hơn, nhưng chỉ duy nhất cá là khiến mình rung động. Có những đêm mình thực sự suy nghĩ, liệu đó có phải là lựa chọn đúng không, nhưng mình hiểu, đã là yêu thì chắc chắn, không thể suy nghĩ lí trí được. Cá là một người dễ tổn thương, dễ giận dữ, nhưng chính vì vậy mà mình là yêu thương, trân trọng bạn hơn. Đừng bao giờ tự hỏi tại sao mình thích bạn, bản thân mình cũng không biết rõ, có lẽ vì đấy là người mà con tim mình chọn.",

      "\"Hi vọng càng lớn, thất vọng càng cao\". Một trăm ngày vẫn là quãng đường dài, nhưng không là gì so với một cuộc đời. Những lời hứa lớn lao cũng không chắc có được thực hiện, chi bằng ta hãy hứa với nhau những điều nhỏ nhoi trước. Mình mong bạn hãy tiếp tục tiếp về phía trước, dẫu vấp ngã vẫn đứng lên, duy trì một niềm tin vào cuộc sống. Những chuyện đã rồi thì bỏ qua nhé, cứ níu kéo cũng chẳng được gì. Và, hãy sống tiếp thế nhé, vậy mới là chính mình.",

      "Giáng sinh cũng đã đến trước cửa rồi. Để cho bạn kịp đón Giáng sinh, mình chỉ viết ngắn gọn thôi. Mình chúc bạn một mùa Giáng sinh vui vẻ, mạnh khỏe, ít gặp phiền phức. Chúc cho điểm cuối kì của bạn cũng được như ý, coi như là \"Cầu dừa đủ xoài\" nha. Nếu có vấn đề gì khó quá thì cứ nhờ ChatGPT nè, khá là tốt.",
    ],
    customMemoryPlaceholder: "Bạn nhớ không, lần đầu tiên ôm nhau ấy, ấm áp vô cùng.",
    closingGreeting: "With all my love,",
    signature: "Minou.",
  },
  timeline: {
    quote: "100 days may be just a number, but every little moment made it ours.",
    milestones: [
      {
        date: "14.09.2026",
        label: "Day 1",
        title: "The beginning of our little story.",
        description: "Ngày đầu tiên hai cuộc đời đan xen vào nhau.",
        iconType: "beginning",
      },
      {
        date: "23.12.2026",
        label: "Day 100",
        title: "One hundred days together.",
        description: "Tròn một trăm ngày đồng hành qua những điều nhỏ bé, giản dị nhưng đầy tình yêu thương.",
        iconType: "hundred",
      },
      {
        date: "25.12.2026",
        label: "Christmas",
        title: "Another beautiful reason to celebrate.",
        description: "Mùa Giáng sinh đầu tiên của chúng mình bên nhau.",
        iconType: "christmas",
      },
    ],
  },
  photos: [
    {
      id: "photo-1",
      placeholderKey: "[PHOTO_1]",
      imageSrc: "/images/photo-1.jpg",
      fallbackIllustration: "/src/assets/images/botanical_pine_engraving_1794060894027.jpg",
      title: "Lần nắm tay đầu tiên",
      caption: "A little moment worth keeping.",
      date: "Tháng 09, 2026",
      rotationDeg: -2,
    },
    {
      id: "photo-2",
      placeholderKey: "[PHOTO_2]",
      imageSrc: "/images/photo-2.jpg",
      fallbackIllustration: "/src/assets/images/botanical_rosehip_winter_1794060909015.jpg",
      title: "Kết thúc kì thi giữa kì",
      caption: "One of my favorite memories.",
      date: "Tháng 10, 2026",
      rotationDeg: 1.8,
    },
    {
      id: "photo-3",
      placeholderKey: "[PHOTO_3]",
      imageSrc: "/images/photo-3.jpg",
      fallbackIllustration: "/src/assets/images/botanical_pine_engraving_1794060894027.jpg",
      title: "Cá trong bộ áo dài",
      caption: "Just another reason to smile.",
      date: "Tháng 11, 2026",
      rotationDeg: -1.2,
    },
    {
      id: "photo-4",
      placeholderKey: "[PHOTO_4]",
      imageSrc: "/images/photo-4.jpg",
      fallbackIllustration: "/src/assets/images/botanical_rosehip_winter_1794060909015.jpg",
      title: "Một bức chụp chung",
      caption: "The quiet comfort of being with you.",
      date: "Tháng 11, 2026",
      rotationDeg: 2.2,
    },
    {
      id: "photo-5",
      placeholderKey: "[PHOTO_5]",
      imageSrc: "/images/photo-5.jpg",
      fallbackIllustration: "/src/assets/images/botanical_pine_engraving_1794060894027.jpg",
      title: "Ai đang thổi sáo nhỉ",
      caption: "Cozy and peaceful.",
      date: "Tháng 11, 2026",
      rotationDeg: -1.8,
    },
  ],
  christmas: {
    title: "Merry Christmas, Fisch!",
    subtitle: "A Season of Peace and Warmth",
    cardMessage: [
      "Chúc cá một mùa Giáng sinh vui vẻ và hạnh phúc.",
      "Cảm ơn cá vì đã luôn ở bên, đồng hành qua những khó khăn của cả hai ta.",
      "Mong rằng mùa đông này, dù Sài Gòn trở gió, cá vẫn luôn giữ nụ cười ấm áp ấy trên môi.",
      "Hy vọng đây chỉ là mùa Giáng sinh đầu tiên trong rất nhiều mùa Giáng sinh mà ta sẽ cùng nhau chia sẻ.",
    ],
    wishes: "Wishing you peaceful nights, warm tea, cozy bed, and sweet dreams.",
  },
  secretGift: {
    teaserTitle: "A little something, just for you.",
    teaserPrompt: "Một bất ngờ nho nhỏ Minou chuẩn bị riêng cho Fisch, hãy chạm nhẹ vào chiếc nơ để mở nhé.",
    openButtonText: "Open your little gift",
    secretNoteTitle: "Điều thầm kín dành riêng cho Fisch",
    secretPlaceholderTag: "",
    secretMessage: "Cảm ơn cá vì đã là mảnh ghép hạnh phúc của mình trong 100 ngày qua. Dù sau này có thế nào, mình vẫn mong được đồng hành và cùng cá vui vẻ, yêu thương mỗi ngày. Giáng sinh ấm áp nhé, cá nhỏ!",
    signOff: "Always your Minou.",
  },
};
