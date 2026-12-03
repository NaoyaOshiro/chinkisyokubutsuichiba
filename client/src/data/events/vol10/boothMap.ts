/**
 * vol10（BOTANICAL FACTORY）のブース配置図データ。
 *
 * 【方式】
 * vol9 は区画を上から流し込む方式だったが、vol10 は会場（メイクマン ニューマン店
 * 農業資材館まわり）の平面図がそのまま配置になっているため、会場を列×行のマス目に
 * 見立てて座標で置く GridBoothMapData を使う。
 *
 * 【マス目】
 * 列（13列・線番号1〜14）
 *   1〜4   資材館側（細い4列）… 24・3・4番とキッチンカー、休憩エリア
 *   5      通路（他より広い）… 入口の目印が入る
 *   6〜13  ブース側（8列）… 5〜11番の列と、12〜23番の島、建物
 * 行（12行・線番号1〜13）
 *   1〜2   キッチンカー・駐車スペース
 *   3      すき間
 *   4      ブース1列目（24・3・4 / 5〜11番）
 *   5〜6   12〜15番の島
 *   7      島と島のすき間
 *   8〜9   16〜19番の島
 *   10     島と島のすき間
 *   11〜12 20〜23番の島
 *
 * 【編集のしかた】
 * - 区画を動かすときは area の [上, 左, 下, 右] を変える（CSS grid-area と同じ線番号）。
 * - island は「テントのまとまり」。同じ番号で隣り合う区画は枠線を共有してくっつく。
 *   離れた島にしたいときは別の番号にする。
 * - handle は Instagram のハンドル（@不要）。vol10/exhibitors.ts の instagram と
 *   一致すると屋号・アイコン・詳細ダイアログが自動でつながる。
 *
 * 日程名（「12/5（土）」など）はこのファイルではなく vol10/index.ts の days が持つ。
 */
import type {
  GridBooth,
  GridBoothMapData,
  GridDayLayout,
  GridFacility,
  GridMarker,
} from "@/data/events/types";

/** 建物・駐車スペース。両日共通。 */
const facilities: GridFacility[] = [
  { label: "駐車スペース", area: [1, 6, 3, 13], tone: "parking" },
  { label: "休憩エリア", area: [1, 4, 4, 5], tone: "plain", vertical: true },
  { label: "農業資材館", area: [5, 1, 13, 5], tone: "building" },
  { label: "アグリハウス\nにしはら", area: [5, 9, 13, 12], tone: "building" },
  { label: "名護\n鉄工所", area: [5, 12, 13, 14], tone: "plain" },
];

/** 入口。資材館と22番のあいだの通路にある。 */
const markers: GridMarker[] = [{ label: "入口", area: [12, 5, 13, 6], arrow: "up" }];

/* 両日で位置が変わらない区画。中身（handle）だけ日ごとに差し替える。 */
const KITCHEN_1: Omit<GridBooth, "handle" | "no"> = { area: [1, 2, 2, 3], island: 90 };
const KITCHEN_2: Omit<GridBooth, "handle" | "no"> = { area: [2, 1, 3, 2], island: 91 };

/** 5〜11番の列（ブース側の1列目）。7番だけ2ブース分。 */
const ROW_5_11: Omit<GridBooth, "handle">[] = [
  { no: 5, area: [4, 6, 5, 7], island: 3 },
  { no: 6, area: [4, 7, 5, 8], island: 3 },
  { no: 7, area: [4, 8, 5, 10], island: 4 },
  { no: 8, area: [4, 10, 5, 11], island: 5 },
  { no: 9, area: [4, 11, 5, 12], island: 5 },
  { no: 10, area: [4, 12, 5, 13], island: 6 },
  { no: 11, area: [4, 13, 5, 14], island: 6 },
];

/** 12〜23番。2×2の島が3つ、通路を挟んで縦に並ぶ。 */
const ISLANDS_12_23: Omit<GridBooth, "handle">[] = [
  { no: 12, area: [5, 6, 6, 7], island: 7 },
  { no: 13, area: [5, 7, 6, 8], island: 7 },
  { no: 14, area: [6, 6, 7, 7], island: 7 },
  { no: 15, area: [6, 7, 7, 8], island: 7 },
  { no: 16, area: [8, 6, 9, 7], island: 8 },
  { no: 17, area: [8, 7, 9, 8], island: 8 },
  { no: 18, area: [9, 6, 10, 7], island: 8 },
  { no: 19, area: [9, 7, 10, 8], island: 8 },
  { no: 20, area: [11, 6, 12, 7], island: 9 },
  { no: 21, area: [11, 7, 12, 8], island: 9 },
  { no: 22, area: [12, 6, 13, 7], island: 9 },
  { no: 23, area: [12, 7, 13, 8], island: 9 },
];

/**
 * 地図の区画は小さいので、長い屋号はここで短く出す。
 * 出店紹介のカードと詳細ダイアログには exhibitors.ts の正式な屋号が出る。
 */
const LABELS: Record<string, string> = {
  oshiro_factory: "おーしろ製作所",
  taiyo_pharmacyandplants: "Taiyo Pharmacy and Plants",
  "river.labo": "River.Labo",
};

const withLabels = (booths: GridBooth[]): GridBooth[] =>
  booths.map((b) => (LABELS[b.handle] ? { ...b, label: LABELS[b.handle] } : b));

/** 位置の定義に handle を順に当てる。 */
const fill = (slots: Omit<GridBooth, "handle">[], handles: string[]): GridBooth[] =>
  slots.map((s, i) => ({ ...s, handle: handles[i] }));

/** 12月5日（土）。24番（くるみどり）は資材館の右下の角。 */
const day1: GridDayLayout = {
  id: 1,
  booths: withLabels([
    { no: 1, handle: "badu_coffee", ...KITCHEN_1 },
    { no: 2, handle: "28cubano", ...KITCHEN_2 },
    { no: 3, handle: "plantjunkielife", area: [4, 2, 5, 3], island: 1 },
    { no: 4, handle: "bikamori_wife", area: [4, 3, 5, 5], island: 2 },
    ...fill(ROW_5_11, [
      "plants_factory_island",
      "db_nursery_",
      "arakaki_orchid_bikaku",
      "kanekon_plants",
      "zenan.okinawa",
      "190cm_botanical",
      "kz.plants",
    ]),
    ...fill(ISLANDS_12_23, [
      "kiri6590",
      "chipapa_garden",
      "yamashiro",
      "hiroki.t_oki",
      "ambien_2020",
      "ishigaki_jka1995",
      "y.namihira",
      "river.labo",
      "taka_misho",
      "oshiro_factory",
      "chiisana_tanikuyasan",
      "tanikunchu",
    ]),
    { no: 24, handle: "kurumidorichannel", area: [12, 4, 13, 5], island: 92 },
  ]),
};

/** 12月6日（日）。24番（あいぷらんつ）は3番と並んでブース1列目の左端。 */
const day2: GridDayLayout = {
  id: 2,
  booths: withLabels([
    { no: 1, handle: "ribon_sweets_okinawa", ...KITCHEN_1 },
    { no: 2, handle: "rapporti2023", ...KITCHEN_2 },
    { no: 24, handle: "ai_plants_okinawa", area: [4, 1, 5, 2], island: 1 },
    { no: 3, handle: "plantjunkielife", area: [4, 2, 5, 3], island: 1 },
    { no: 4, handle: "bikamori_wife", area: [4, 3, 5, 5], island: 2 },
    ...fill(ROW_5_11, [
      "plants_factory_island",
      "db_nursery_",
      "arakaki_orchid_bikaku",
      "3787record",
      "zenan.okinawa",
      "190cm_botanical",
      "kz.plants",
    ]),
    ...fill(ISLANDS_12_23, [
      "kiri6590",
      "tanikuya.yuimaru",
      "yamashiro",
      "ichitakasasaki",
      "ambien_2020",
      "ishigaki_jka1995",
      "taka.hirogoya",
      "river.labo",
      "chiisana_tanikuyasan",
      "oshiro_factory",
      "taiyo_pharmacyandplants",
      "tanikunchu",
    ]),
  ]),
};

export const boothMap: GridBoothMapData = {
  kind: "grid",
  venueLabel: "MEIKUMAN NEWMAN — NOGYO SHIZAIKAN",
  columns: "repeat(4, minmax(0, 0.75fr)) 1.5fr repeat(8, minmax(0, 1fr))",
  rows: "56px 56px 12px 66px 56px 56px 12px 56px 56px 12px 56px 56px",
  minWidth: "52rem",
  facilities,
  markers,
  dayLayouts: [day1, day2],
};
