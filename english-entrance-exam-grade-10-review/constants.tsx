
import React from 'react';
import { ExerciseGroup } from './types';

export const GRAMMAR_DATA = {
  VERBS: [
    {
      title: "Thì Hiện tại hoàn thành (Present Perfect)",
      content: [
        "Công thức: Have / Has + V3 / Ved",
        "Từ nhận biết: since, for, already, yet, ever, just, lately, recently, many times, several times, up to now, so far, until now, since then, how long, it’s the first time, never … before, since + last / yesterday, for + now, over / during / in the last + thời gian"
      ]
    },
    {
      title: "Hành động tương lai với từ nối",
      content: [
        "Hai hành động ở thì tương lai, động từ bên nào có chứa từ nối như when, as soon as, until thì chia Hiện tại đơn.",
        "Gặp finish thì chia Hiện tại hoàn thành (HTHT)."
      ]
    },
    {
      title: "Hiện tại tiếp diễn (HTTD) đặc biệt",
      content: [
        "Ngày thường làm hành động này nhưng hôm nay/tuần này làm việc khác (today, this week) -> dùng HTTD.",
        "Chỉ sự bực mình, thường đi với từ ALWAYS -> dùng HTTD."
      ]
    },
    {
      title: "Dấu hiệu thời gian quan trọng",
      content: [
        "Now: HTTD.",
        "Up to now, until now, for + now: HTHT.",
        "Up to then: Quá khứ hoàn thành (QKHT).",
        "At that time, then: Quá khứ tiếp diễn (QKTD).",
        "At this time: HTTD."
      ]
    },
    {
      title: "Động từ theo sau bởi To-V / V-ing",
      content: [
        "Stop + To V: ngừng để làm việc khác.",
        "Stop + V-ing: ngừng hẳn công việc đang làm.",
        "Forget / remember + V-ing: đã làm gì (quá khứ).",
        "Forget / remember + To V: chưa làm/phải làm gì."
      ]
    }
  ],
  TRANSFORMATION: [
    {
      title: "Quá khứ ⇔ Hiện tại hoàn thành",
      content: [
        "S + have (not) / has (not) + V3/ed + since/for + time.",
        "S + began / started / stopped + to-V / V-ing + time (ago/when).",
        "It is / has been + time + since + S + last + V2/ed.",
        "The last time + S + V2/ed + was + time.",
        "When + did + S + V(bare)? = How long + have/has + S + V3/ed?",
        "This is the first time + S + have/has + V3/ed = S + have/has + never + V3/ed + before."
      ]
    },
    {
      title: "Cấu trúc Nhờ vả (Causative Form)",
      content: [
        "Chủ động: GET + person + TO V",
        "Chủ động: HAVE + person + V(bare)",
        "Bị động: HAVE / GET + object (vật) + V3/ed"
      ]
    }
  ],
  COMPARISON: [
    {
      title: "So sánh bằng",
      content: ["S + V + as + adj / adv + as + S + V / O"]
    },
    {
      title: "So sánh hơn",
      content: [
        "Tính từ ngắn: S + V + adj-ER + than + S + V / O",
        "Tính từ dài: S + V + more + adj + than + S + V / O"
      ]
    },
    {
      title: "So sánh nhất",
      content: [
        "Tính từ ngắn: S + V + the + adj-EST",
        "Tính từ dài: S + V + the most + adj"
      ]
    }
  ]
};

export const PHRASES_DATA = [
  { key: "a variety of", meaning: "đa dạng về" },
  { key: "according to", meaning: "theo" },
  { key: "account for", meaning: "chiếm, là nguyên nhân" },
  { key: "accuse of", meaning: "buộc tội" },
  { key: "add ... to", meaning: "thêm vào" },
  { key: "agree with", meaning: "đồng ý với" },
  { key: "aim at", meaning: "nhắm vào" },
  { key: "all over the world", meaning: "khắp thế giới" },
  { key: "apologize to sb for sth", meaning: "xin lỗi ai về điều gì" },
  { key: "apply for", meaning: "xin việc" },
  { key: "apply to", meaning: "xin ai / công ty việc làm" },
  { key: "approve of", meaning: "chấp nhận" },
  { key: "around the world", meaning: "vòng quanh thế giới" },
  { key: "arrive at", meaning: "tới (nơi chốn nhỏ)" },
  { key: "arrive in", meaning: "tới (nơi chốn lớn)" },
  { key: "arrive on", meaning: "lên đảo" },
  { key: "at last", meaning: "cuối cùng" },
  { key: "at night / midnight", meaning: "vào ban đêm" },
  { key: "at noon", meaning: "giữa trưa" },
  { key: "at present", meaning: "hiện nay" },
  { key: "at the age of", meaning: "ở độ tuổi" },
  { key: "at the end", meaning: "cuối" },
  { key: "at the entrance", meaning: "ở lối ra vào" },
  { key: "at the seaside", meaning: "ở bãi biển" },
  { key: "at weekend", meaning: "vào cuối tuần" },
  { key: "at work", meaning: "ở sở làm" },
  { key: "base on", meaning: "dựa trên" },
  { key: "believe in", meaning: "tin tưởng" },
  { key: "belong to", meaning: "thuộc về" },
  { key: "blame for sth", meaning: "khiển trách về việc gì" },
  { key: "blow out", meaning: "thổi" },
  { key: "borrow from", meaning: "mượn" },
  { key: "break down", meaning: "hư xe" },
  { key: "break into", meaning: "đột nhập" },
  { key: "by bus/ bike/ plane", meaning: "bằng xe buýt" },
  { key: "by chance", meaning: "tình cờ" },
  { key: "by means of e-mail", meaning: "qua phương tiện e-mail" },
  { key: "calm down", meaning: "bình tĩnh" },
  { key: "care for", meaning: "quan tâm" },
  { key: "carry on", meaning: "tham dự, tiến hành" },
  { key: "carry out", meaning: "thực hiện" },
  { key: "clear up", meaning: "dọn dẹp" },
  { key: "close to", meaning: "gần gũi, thân thiện" },
  { key: "come across", meaning: "gặp qua" },
  { key: "come from", meaning: "xuất sứ" },
  { key: "comment on", meaning: "bình luận" },
  { key: "communicate with", meaning: "liên lạc với" },
  { key: "compare with", meaning: "so sánh với" },
  { key: "complain to sb about sth", meaning: "than phiền ai về" },
  { key: "compliment on", meaning: "khen ngợi" },
  { key: "concentrate on", meaning: "tập trung" },
  { key: "confide in", meaning: "chia sẻ tâm sự" },
  { key: "congratulate s/o on", meaning: "chúc mừng ... về" },
  { key: "consist of", meaning: "bao gồm" },
  { key: "correspond with", meaning: "trao đổi thư tín" },
  { key: "cover with", meaning: "bao phủ" },
  { key: "cut down", meaning: "cắt giảm" },
  { key: "days off", meaning: "ngày nghỉ" },
  { key: "depend on", meaning: "lệ thuộc" },
  { key: "derive from", meaning: "rút ra được từ cái gì" },
  { key: "disagree with", meaning: "không đồng ý với" },
  { key: "disapprove of", meaning: "phản đối" },
  { key: "distinguish ... from", meaning: "phân biệt với" },
  { key: "divide into", meaning: "chia thành" },
  { key: "do harm to", meaning: "gây hại cho" },
  { key: "dream of", meaning: "mơ ước về" },
  { key: "due to", meaning: "là do" },
  { key: "effect on", meaning: "ảnh hưởng tới" },
  { key: "experiment on animals", meaning: "thí nghiệm trên thú" },
  { key: "explain to sb", meaning: "giải thích" },
  { key: "find out", meaning: "khám phá, tìm ra" },
  { key: "for a long time = for ages", meaning: "đã lâu rồi" },
  { key: "free ... from", meaning: "giải phóng khỏi" },
  { key: "get access to", meaning: "tiếp cận với" },
  { key: "get on with", meaning: "sống hòa thuận với" },
  { key: "get over", meaning: "vượt qua, khắc phục" },
  { key: "get up", meaning: "thức dậy" },
  { key: "give s/o advice on", meaning: "cho ai lời khuyên" },
  { key: "give sth to someone", meaning: "đưa cho ai cái gì" },
  { key: "give out", meaning: "đưa ra" },
  { key: "give up = get rid of", meaning: "từ bỏ" },
  { key: "glance at", meaning: "liếc" },
  { key: "go up", meaning: "tăng giá" },
  { key: "go on", meaning: "tiếp tục, xảy ra" },
  { key: "go out", meaning: "tắt, cúp điện" },
  { key: "go on a picnic", meaning: "đi dã ngoại" },
  { key: "go on a trip", meaning: "đi du lịch" },
  { key: "go on an excursion", meaning: "đi du ngoạn" },
  { key: "graduate from", meaning: "tốt nghiệp trường" },
  { key: "have difficulty in", meaning: "gặp khó khăn" },
  { key: "help sb with", meaning: "giúp ai với điều gì" },
  { key: "hundreds of", meaning: "hàng trăm" },
  { key: "influence on", meaning: "ảnh hưởng" },
  { key: "in advance", meaning: "làm trước" },
  { key: "in a word", meaning: "nói tóm lại" },
  { key: "in case", meaning: "phòng khi" },
  { key: "in common", meaning: "chung" },
  { key: "in conclusion", meaning: "nói tóm lại" },
  { key: "in English", meaning: "bằng tiếng Anh" },
  { key: "in free time", meaning: "trong thời gian rảnh" },
  { key: "in many ways", meaning: "theo nhiều cách" },
  { key: "in one's car", meaning: "đi xe hơi" }
];

export const EXERCISE_DATA: ExerciseGroup[] = [
  {
    title: "PHẦN 1: CÁC THÌ VÀ SỰ PHỐI HỢP THÌ",
    items: [
      { id: "p1-1", question: "This is the first time she (see) ________ such a beautiful flower.", answer: "has seen", type: "fill" },
      { id: "p1-2", question: "Viết lại câu: I have never met him before. ➔ This is the first time...", answer: "I have met him", type: "rewrite" },
      { id: "p1-3", question: "We (not/see) ________ each other since we left school.", answer: "have not seen", type: "fill" },
      { id: "p1-4", question: "When I (come) ________ tomorrow, I will give you the book.", answer: "come", type: "fill" },
      { id: "p1-5", question: "We will wait here until the rain (stop) ________.", answer: "stops", type: "fill" },
      { id: "p1-6", question: "While I (watch) ________ TV last night, the power went out.", answer: "was watching", type: "fill" },
      { id: "p1-7", question: "Normally I go to school by bus, but today I (go) ________ by bike.", answer: "am going", type: "fill" },
      { id: "p1-8", question: "You (always / lose) ________ your keys! It’s so annoying.", answer: "are always losing", type: "fill" },
      { id: "p1-9", question: "My father usually drinks coffee, but this week he (drink) ________ tea.", answer: "is drinking", type: "fill" }
    ]
  },
  {
    title: "PHẦN 2: CÁC CẤU TRÚC ĐỘNG TỪ",
    items: [
      { id: "p2-1", question: "She is interested in (learn) ________ English.", answer: "learning", type: "fill" },
      { id: "p2-2", question: "My teacher advised us (study) ________ hard for the exam.", answer: "to study", type: "fill" },
      { id: "p2-3", question: "Would you mind (open) ________ the window?", answer: "opening", type: "fill" },
      { id: "p2-4", question: "I spend 30 minutes watching TV every day. ➔ It takes...", answer: "me 30 minutes to watch TV every day", type: "rewrite" },
      { id: "p2-5", question: "It took him all day to repair the car. ➔ He spent...", answer: "all day repairing the car", type: "rewrite" },
      { id: "p2-6", question: "We spent a lot of time (clean) ________ the house.", answer: "cleaning", type: "fill" },
      { id: "p2-7", question: "My parents didn't let me (go) ________ out late.", answer: "go", type: "fill" },
      { id: "p2-8", question: "I am used to (drive) ________ on the left.", answer: "driving", type: "fill" },
      { id: "p2-9", question: "He used to (smoke) ________ a lot, but now he stops.", answer: "smoke", type: "fill" },
      { id: "p2-10", question: "I stopped (buy) ________ a newspaper on the way to work. (Dừng lại để mua)", answer: "to buy", type: "fill" },
      { id: "p2-11", question: "Please remember (turn) ________ off the lights before leaving.", answer: "to turn", type: "fill" },
      { id: "p2-12", question: "I will never forget (meeting) ________ her for the first time.", answer: "meeting", type: "fill" },
      { id: "p2-13", question: "I need (work) ________ harder.", answer: "to work", type: "fill" },
      { id: "p2-14", question: "Your shirt is dirty. It needs (wash) ________.", answer: ["washing", "to be washed"], type: "fill" },
      { id: "p2-15", question: "I would rather you (go) ________ home now.", answer: "went", type: "fill" }
    ]
  },
  {
    title: "PHẦN 3: CÁC CẤU TRÚC VIẾT LẠI CÂU ĐẶC BIỆT",
    items: [
      { id: "p3-1", question: "It's time we (go) ________ home.", answer: "went", type: "fill" },
      { id: "p3-2", question: "I get my brother (fix) ________ the computer.", answer: "to fix", type: "fill" },
      { id: "p3-3", question: "We are going to have our house (paint) ________ next week.", answer: "painted", type: "fill" },
      { id: "p3-4", question: "The bag was heavy. I couldn't lift it. (Dùng So...that) ➔ The bag was...", answer: "so heavy that I couldn't lift it", type: "rewrite" },
      { id: "p3-5", question: "It was such a good film that I watched it twice. ➔ The film was...", answer: "so good that I watched it twice", type: "rewrite" },
      { id: "p3-6", question: "The question is too difficult for me to answer. (Dùng So...that) ➔ The question is...", answer: "so difficult that I can't answer it", type: "rewrite" },
      { id: "p3-7", question: "This car is (expensive) ________ than that one.", answer: "more expensive", type: "fill" },
      { id: "p3-8", question: "He is the (intelligent) ________ student in my class.", answer: "most intelligent", type: "fill" },
      { id: "p3-9", question: "Viết lại câu: No one in the group plays soccer as well as Tom. ➔ Tom plays...", answer: "soccer the best in the group", type: "rewrite" }
    ]
  },
  {
    title: "PHẦN 4: CÁC DẠNG NGỮ PHÁP KHÁC",
    items: [
      { id: "p4-1", question: "Let's go for a picnic, ________?", answer: "shall we", type: "fill" },
      { id: "p4-2", question: "Don't make noise, ________?", answer: "will you", type: "fill" },
      { id: "p4-3", question: "She hardly ever goes to the cinema, ________?", answer: "does she", type: "fill" },
      { id: "p4-4", question: "The book (write) ________ by To Hoai is interesting.", answer: "written", type: "fill" },
      { id: "p4-5", question: "He was the last person (leave) ________ the room.", answer: "to leave", type: "fill" },
      { id: "p4-6", question: "Do you know the woman (talk) ________ to the teacher?", answer: "talking", type: "fill" },
      { id: "p4-7", question: "Her knowledge of English (be) ________ very wide.", answer: "is", type: "fill" },
      { id: "p4-8", question: "Look! The cattle (graze) ________ in the field.", answer: "are grazing", type: "fill" },
      { id: "p4-9", question: "He gave me some good (advice / advices) ________.", answer: "advice", type: "fill" }
    ]
  }
];
