/**
 * 珍奇植物市場 Vol.10「BOTANICAL FACTORY」 — 2026年12月5日(土)・6日(日)
 * 公開URL: /chinkisyokubutsuichiba/vol10/
 *
 * 【まだ入っていないもの】
 * - boothMap : ブースマップが出来たら ./boothMap.ts を作って import する
 * - logo     : イベントロゴ（images/vol10/ 配下）。null の間はナビ・フッターに文字だけ出る
 * - photo    : 会場写真。null の間はイベント情報の写真カードが出ない
 */
import type { EventData } from "@/data/events/types";
import { exhibitors } from "./exhibitors";

export const vol10: EventData = {
  slug: "vol10",
  vol: 10,
  name: "BOTANICAL FACTORY",
  nameLines: ["BOTANICAL", "FACTORY"],
  subtitle: "珍奇植物市場 Vol.10",
  year: 2026,
  days: [
    {
      id: 1,
      date: "2026-12-05",
      label: "12/5（土）",
      short: "12/5",
      display: "12.5",
      weekday: "SAT",
      long: "12月5日（土）",
    },
    {
      id: 2,
      date: "2026-12-06",
      label: "12/6（日）",
      short: "12/6",
      display: "12.6",
      weekday: "SUN",
      long: "12月6日（日）",
    },
  ],
  dateTbd: null,
  hours: { value: "10:00 – 16:00", note: "両日共通" },
  venue: {
    name: "メイクマン ニューマン店 農業資材館",
    note: "沖縄県中頭郡西原町小那覇1565",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E3%83%A1%E3%82%A4%E3%82%AF%E3%83%9E%E3%83%B3%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%9E%E3%83%B3%E5%BA%97",
  },
  details: [
    { label: "入場", value: "無料", note: "どなたでもご来場いただけます" },
    { label: "グルメ", value: "キッチンカー出店", note: "フード・ドリンク・スイーツ" },
  ],
  lead: {
    heading: ["珍奇植物市場、10回目。", "今回の舞台は、植物をつくる場所。"],
    body: "資材と道具が並ぶメイクマン ニューマン店 農業資材館に、県内の植物店・作家28組とキッチンカー4台が集結。アガベ、ビカクシダ、塊根植物から、一点ものの鉢や園芸雑貨まで。お気に入りの1株も、育てるための道具も、その場で揃う2日間です。",
  },
  notice: null,
  imageDir: "vol10",
  logo: null,
  thumbnail: "flyer-sp.jpg",
  flyer: {
    pc: "flyer-pc.jpg",
    sp: "flyer-sp.jpg",
    alt: "BOTANICAL FACTORY 珍奇植物市場 Vol.10 フライヤー。2026年12月5日（土）・6日（日）10:00〜16:00、メイクマン ニューマン店 農業資材館にて開催。",
    aspectSp: "1122/1402",
    aspectPc: "1672/941",
  },
  photo: null,
  faqs: [
    {
      q: "入場料はかかりますか？",
      a: "入場は無料です。どなたでもお気軽にご来場いただけます。初めての方も、植物に詳しくない方も大歓迎です！",
    },
    {
      q: "駐車場はありますか？",
      a: "メイクマン ニューマン店の駐車場をご利用いただけます。ただし、混雑が予想されますので、お時間に余裕をもってお越しください。",
    },
    {
      q: "雨天の場合はどうなりますか？",
      a: "雨天でも開催予定です。荒天の場合は主催者のInstagram（@tanikunchu）にてお知らせいたします。当日の朝にご確認ください。",
    },
    {
      q: "ペットを連れて入場できますか？",
      a: "ペット同伴でのご来場は、他のお客様や植物への影響を考慮し、ご遠慮いただいております。ご理解のほどよろしくお願いいたします。",
    },
    {
      q: "出店に興味があるのですが、どうすればよいですか？",
      a: "出店のお問い合わせは、主催者のInstagram（@tanikunchu）のDMよりご連絡ください。次回以降のイベントへのご参加についてもお気軽にご相談ください。",
    },
  ],
  exhibitors,
  boothMap: null,
  description:
    "メイクマン ニューマン × たにくんちゅ。2026年12月5日（土）・6日（日）10:00〜16:00、メイクマン ニューマン店 農業資材館にて開催。入場無料。",
};
