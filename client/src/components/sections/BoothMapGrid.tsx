/**
 * BoothMapGrid — 座標で置くブース配置図（vol10〜）
 *
 * vol9 の BoothMapSection が「上から流し込む」方式なのに対し、こちらは会場を
 * 列×行のマス目に見立てて、区画を grid-area で置く。資材館・通路・島の位置関係が
 * そのまま図になるので、実際の会場と見比べやすい。
 *
 * 島（テントのまとまり）は、同じ island 番号の区画が隣り合っているかを見て
 * 枠線と角丸を落とし、くっついた1つの島として描く。囲み線を足さずに
 * 「どこからどこまでが同じ島か」が分かるようにしている。
 */
import React, { useMemo, useState } from "react";
import type { Exhibitor, GridArea, GridBooth, GridBoothMapData } from "@/data/events/types";
import { useEvent } from "@/contexts/EventContext";
import { iconSrc, noImage } from "@/lib/exhibitor";

/** 区画どうしのすき間（px）。島の中はこのぶんだけ食い込ませて詰める。 */
const GAP = 6;
const RADIUS = 7;

const TILE_BG = "oklch(0.99 0.012 85)";
const TILE_LINE = "oklch(0.86 0.045 80)";
const TILE_INK = "oklch(0.28 0.04 60)";
const BADGE_BG = "oklch(0.47 0.08 60)";
const BUILDING_INK = "oklch(0.93 0.03 85)";
const SOFT_INK = "oklch(0.50 0.05 75)";
const SOFT_BG = "oklch(0.92 0.035 85)";
const SOFT_LINE = "oklch(0.84 0.045 80)";

const css = (a: GridArea) => `${a[0]} / ${a[1]} / ${a[2]} / ${a[3]}`;

/** 線番号どうしが重なっているか（区画が辺を接しているかの判定に使う）。 */
const overlaps = (aStart: number, aEnd: number, bStart: number, bEnd: number) =>
  aStart < bEnd && aEnd > bStart;

type Joins = { left: boolean; right: boolean; up: boolean; down: boolean };

/** 同じ島の区画と接している辺を調べる。 */
function joinsOf(booth: GridBooth, booths: GridBooth[]): Joins {
  const [r1, c1, r2, c2] = booth.area;
  const mates = booths.filter((b) => b !== booth && b.island === booth.island);
  return {
    left: mates.some((b) => b.area[3] === c1 && overlaps(r1, r2, b.area[0], b.area[2])),
    right: mates.some((b) => b.area[1] === c2 && overlaps(r1, r2, b.area[0], b.area[2])),
    up: mates.some((b) => b.area[2] === r1 && overlaps(c1, c2, b.area[1], b.area[3])),
    down: mates.some((b) => b.area[0] === r2 && overlaps(c1, c2, b.area[1], b.area[3])),
  };
}

/**
 * 接している辺の枠線・角丸・影を落として、島がひと続きに見えるようにする。
 *
 * すき間は両側から半分ずつ詰める。片側だけを伸ばすと、そのぶん隣の区画が
 * 狭く見えてしまう（マス目の幅は同じなのに、くっついた側だけ広くなる）。
 */
function joinStyle(j: Joins): React.CSSProperties {
  const r = (cut: boolean) => (cut ? "0" : `${RADIUS}px`);
  const half = GAP / 2;
  return {
    borderRadius: `${r(j.left || j.up)} ${r(j.right || j.up)} ${r(j.right || j.down)} ${r(j.left || j.down)}`,
    ...(j.left ? { marginLeft: -half } : null),
    ...(j.right ? { marginRight: -half, borderRightWidth: 0 } : null),
    ...(j.up ? { marginTop: -half } : null),
    ...(j.down
      ? { marginBottom: -half, borderBottomWidth: 0, boxShadow: "none" }
      : { boxShadow: "0 2px 0 oklch(0.47 0.08 60 / 0.16)" }),
  };
}

/** ブース1区画。押すと詳細ダイアログが開く。 */
function BoothTile({
  booth,
  joins,
  onOpen,
}: {
  booth: GridBooth;
  joins: Joins;
  onOpen: (e: Exhibitor) => void;
}) {
  const { event, findByHandle } = useEvent();
  const exhibitor = findByHandle(booth.handle);
  const fullName = exhibitor?.name ?? booth.handle;
  // 区画が小さいので、長い屋号は boothMap.ts の label で短く出す
  const name = booth.label ?? fullName;

  const style: React.CSSProperties = {
    gridArea: css(booth.area),
    backgroundColor: TILE_BG,
    borderColor: TILE_LINE,
    color: TILE_INK,
    ...joinStyle(joins),
  };

  const inner = (
    <>
      <span
        className="absolute top-0.5 left-0.5 flex size-[14px] items-center justify-center rounded-full text-[8px] leading-none font-extrabold"
        style={{ backgroundColor: BADGE_BG, color: "oklch(0.97 0.02 85)" }}
      >
        {booth.no}
      </span>
      <img
        src={exhibitor ? (iconSrc(exhibitor, event.imageDir) ?? noImage) : noImage}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-7 rounded-full object-cover ring-2 ring-white/70"
      />
      <span className="text-center text-[8px] leading-tight font-bold [overflow-wrap:anywhere]">
        {name}
      </span>
    </>
  );

  const base =
    "relative flex flex-col items-center justify-center gap-[3px] overflow-hidden border px-[3px] pt-2 pb-[5px]";

  // データに無い区画は押せないので静的に出す
  if (!exhibitor) {
    return (
      <div className={base} style={style}>
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(exhibitor)}
      className={`${base} cursor-pointer transition-transform hover:-translate-y-0.5`}
      style={style}
      aria-label={`${booth.no}番 ${fullName} の詳細を開く`}
    >
      {inner}
    </button>
  );
}

const ARROW_PATH: Record<string, string> = {
  up: "m6 15 6-6 6 6",
  down: "m6 9 6 6 6-6",
  left: "m15 18-6-6 6-6",
  right: "m9 18 6-6-6-6",
};

/** 1日ぶんの会場図。設備・建物・目印は日程で変わらない。 */
function MapSheet({
  map,
  booths,
  onOpen,
}: {
  map: GridBoothMapData;
  booths: GridBooth[];
  onOpen: (e: Exhibitor) => void;
}) {
  const joins = useMemo(() => booths.map((b) => joinsOf(b, booths)), [booths]);

  return (
    <div className="map-paper overflow-x-auto rounded-2xl p-4 shadow-xl sm:p-5">
      <div style={{ minWidth: map.minWidth }}>
        <div
          className="grid"
          style={{
            gridTemplateColumns: map.columns,
            gridTemplateRows: map.rows,
            gap: GAP,
          }}
        >
          {map.facilities.map((f) => {
            const building = f.tone === "building";
            const parking = f.tone === "parking";
            return (
              <div
                key={f.label}
                className={`flex items-center justify-center rounded-lg text-center text-[11px] leading-relaxed font-bold tracking-[0.18em] whitespace-pre-line ${
                  f.vertical ? "[writing-mode:vertical-rl] tracking-[0.14em]" : ""
                }`}
                style={{
                  gridArea: css(f.area),
                  ...(building
                    ? {
                        // 資材館・アグリハウスは建物。波板の壁に見えるよう細い縞を入れる
                        backgroundImage:
                          "repeating-linear-gradient(180deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 5px), repeating-linear-gradient(180deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 9px), linear-gradient(180deg, oklch(0.42 0.05 60), oklch(0.34 0.045 60))",
                        color: BUILDING_INK,
                      }
                    : parking
                      ? {
                          // 駐車帯は白線を等間隔に
                          backgroundColor: SOFT_BG,
                          backgroundImage:
                            "repeating-linear-gradient(90deg, oklch(0.55 0.05 70 / 0.22) 0 1px, transparent 1px 34px)",
                          border: `1px solid ${SOFT_LINE}`,
                          color: SOFT_INK,
                          letterSpacing: "0.2em",
                        }
                      : {
                          backgroundColor: SOFT_BG,
                          border: `1px solid ${SOFT_LINE}`,
                          color: SOFT_INK,
                        }),
                }}
              >
                {f.label}
              </div>
            );
          })}

          {map.markers.map((m) => (
            <div
              key={m.label}
              className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold tracking-[0.18em]"
              style={{ gridArea: css(m.area), color: SOFT_INK }}
            >
              {m.arrow && (
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={ARROW_PATH[m.arrow]} />
                </svg>
              )}
              {m.label}
            </div>
          ))}

          {booths.map((b, i) => (
            <BoothTile key={`${b.no}-${b.handle}`} booth={b} joins={joins[i]} onOpen={onOpen} />
          ))}
        </div>

        <div
          className="mt-3 border-t pt-2 text-right text-[9px] tracking-[0.22em]"
          style={{ borderColor: SOFT_LINE, color: SOFT_INK }}
        >
          {map.venueLabel}
        </div>
      </div>
    </div>
  );
}

export default function BoothMapGrid({
  map,
  onOpen,
}: {
  map: GridBoothMapData;
  onOpen: (exhibitor: Exhibitor, dayId: number) => void;
}) {
  const { event } = useEvent();
  const [dayId, setDayId] = useState(map.dayLayouts[0]?.id ?? 1);
  const layout = map.dayLayouts.find((d) => d.id === dayId) ?? map.dayLayouts[0];

  if (!layout) return null;

  return (
    <div className="reveal">
      {/* 日程の切り替え。2日ぶんを縦に並べると図が大きすぎるのでタブにする。 */}
      <div className="mb-4 flex flex-wrap gap-2">
        {map.dayLayouts.map((d) => {
          const day = event.days.find((x) => x.id === d.id);
          const active = d.id === dayId;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setDayId(d.id)}
              aria-pressed={active}
              className="cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-colors"
              style={
                active
                  ? { backgroundColor: `var(--day-${d.id})`, color: "white" }
                  : {
                      border: "1px solid oklch(1 0 0 / 0.3)",
                      color: "oklch(1 0 0 / 0.7)",
                    }
              }
            >
              {day?.label ?? `${d.id}日目`}
            </button>
          );
        })}
      </div>

      <MapSheet map={map} booths={layout.booths} onOpen={(e) => onOpen(e, layout.id)} />
    </div>
  );
}
