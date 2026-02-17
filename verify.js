const fs = require("fs");
const csv = fs.readFileSync(
  "C:/Users/AbrahamJimahZorwi/.gemini/antigravity/scratch/urbantransit-report/dataset.csv",
  "utf8",
);
const lines = csv.trim().split("\n").slice(1);
const data = lines.map((l) => {
  const v = l.split(",");
  const parts = v[0].split("/");
  const m = parseInt(parts[0]);
  const date = new Date(parseInt(parts[2]), m - 1, parseInt(parts[1]));
  return {
    dateStr: v[0],
    m,
    dow: date.getDay(),
    r: parseInt(v[1]),
    s: parseInt(v[2]),
    dc: parseInt(v[3]),
    dm: parseFloat(v[4]),
  };
});
const avg = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const sum = (a) => a.reduce((s, v) => s + v, 0);
const rd = (n, d = 1) => Math.round(n * 10 ** d) / 10 ** d;

const out = [];
out.push("RECORD COUNT: " + data.length);
out.push("");
out.push("OVERALL KPIs:");
out.push("Avg Ridership: " + Math.round(avg(data.map((d) => d.r))));
out.push("Avg Sales: " + Math.round(avg(data.map((d) => d.s))));
out.push("Avg Delays/Day: " + rd(avg(data.map((d) => d.dc)), 2));
out.push("Avg Delay Min: " + rd(avg(data.map((d) => d.dm)), 2));
out.push("Total Ridership: " + sum(data.map((d) => d.r)));
out.push("Total Sales: " + sum(data.map((d) => d.s)));
out.push("Total Delay Incidents: " + sum(data.map((d) => d.dc)));
out.push("");

const mn = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
out.push("MONTHLY AVERAGES:");
for (let m = 1; m <= 12; m++) {
  const rows = data.filter((d) => d.m === m);
  out.push(
    mn[m - 1] +
      ": AvgR=" +
      Math.round(avg(rows.map((d) => d.r))) +
      " | AvgS=" +
      Math.round(avg(rows.map((d) => d.s))) +
      " | TotalDC=" +
      sum(rows.map((d) => d.dc)) +
      " | AvgDM=" +
      rd(avg(rows.map((d) => d.dm)), 1) +
      " | N=" +
      rows.length,
  );
}
out.push("");

const h1 = data.filter((d) => d.m <= 6);
const h2 = data.filter((d) => d.m >= 7);
out.push("H1 vs H2:");
out.push("H1 AvgR: " + Math.round(avg(h1.map((d) => d.r))));
out.push("H2 AvgR: " + Math.round(avg(h2.map((d) => d.r))));
out.push(
  "Change: " +
    rd(
      ((avg(h2.map((d) => d.r)) - avg(h1.map((d) => d.r))) /
        avg(h1.map((d) => d.r))) *
        100,
      1,
    ) +
    "%",
);
out.push("H1 AvgDC: " + rd(avg(h1.map((d) => d.dc)), 2));
out.push("H2 AvgDC: " + rd(avg(h2.map((d) => d.dc)), 2));
out.push("H1 AvgDM: " + rd(avg(h1.map((d) => d.dm)), 1));
out.push("H2 AvgDM: " + rd(avg(h2.map((d) => d.dm)), 1));
out.push("");

const dayN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
out.push("DAY OF WEEK:");
for (let i = 0; i < 7; i++) {
  const rows = data.filter((d) => d.dow === i);
  out.push(
    dayN[i] +
      ": AvgR=" +
      Math.round(avg(rows.map((d) => d.r))) +
      " | N=" +
      rows.length,
  );
}
out.push("");

function pearson(x, y) {
  const n = x.length;
  const ax = avg(x),
    ay = avg(y);
  let num = 0,
    dx2 = 0,
    dy2 = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i] - ax,
      dy = y[i] - ay;
    num += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  return num / Math.sqrt(dx2 * dy2);
}
out.push("CORRELATIONS:");
out.push(
  "Ridership vs Sales: " +
    rd(
      pearson(
        data.map((d) => d.r),
        data.map((d) => d.s),
      ),
      4,
    ),
);
out.push(
  "DelayCount vs Sales: " +
    rd(
      pearson(
        data.map((d) => d.dc),
        data.map((d) => d.s),
      ),
      4,
    ),
);
out.push(
  "DelayCount vs Ridership: " +
    rd(
      pearson(
        data.map((d) => d.dc),
        data.map((d) => d.r),
      ),
      4,
    ),
);
out.push(
  "AvgDelayMin vs Ridership: " +
    rd(
      pearson(
        data.map((d) => d.dm),
        data.map((d) => d.r),
      ),
      4,
    ),
);
out.push(
  "AvgDelayMin vs Sales: " +
    rd(
      pearson(
        data.map((d) => d.dm),
        data.map((d) => d.s),
      ),
      4,
    ),
);
out.push("");

const sorted = [...data].sort((a, b) => b.r - a.r);
out.push("TOP 10 RIDERSHIP DAYS:");
sorted
  .slice(0, 10)
  .forEach((d, i) =>
    out.push(i + 1 + ". " + d.dateStr + ": " + d.r + " (" + dayN[d.dow] + ")"),
  );
out.push("");
out.push("BOTTOM 10 RIDERSHIP DAYS:");
sorted
  .slice(-10)
  .reverse()
  .forEach((d, i) =>
    out.push(i + 1 + ". " + d.dateStr + ": " + d.r + " (" + dayN[d.dow] + ")"),
  );
out.push("");

out.push("QUARTERLY:");
[
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [10, 11, 12],
].forEach((q, i) => {
  const rows = data.filter((d) => q.includes(d.m));
  out.push(
    "Q" +
      (i + 1) +
      ": AvgR=" +
      Math.round(avg(rows.map((d) => d.r))) +
      " | AvgDC=" +
      rd(avg(rows.map((d) => d.dc)), 2) +
      " | AvgDM=" +
      rd(avg(rows.map((d) => d.dm)), 1),
  );
});
out.push("");

// Anomalies
out.push("ANOMALIES (>15%):");
let count = 0;
for (let i = 7; i < data.length; i++) {
  const w = data.slice(i - 7, i);
  const ra = avg(w.map((d) => d.r));
  const dev = ((data[i].r - ra) / ra) * 100;
  if (Math.abs(dev) >= 15) {
    count++;
    out.push(
      data[i].dateStr +
        ": R=" +
        data[i].r +
        " 7dAvg=" +
        Math.round(ra) +
        " Dev=" +
        rd(dev, 1) +
        "%",
    );
  }
}
out.push("Total anomalies: " + count);

// Peak/Trough
let peakM = 1,
  troughM = 1,
  peakV = 0,
  troughV = 99999;
for (let m = 1; m <= 12; m++) {
  const a = avg(data.filter((d) => d.m === m).map((d) => d.r));
  if (a > peakV) {
    peakV = a;
    peakM = m;
  }
  if (a < troughV) {
    troughV = a;
    troughM = m;
  }
}
out.push("");
out.push("Peak month: " + mn[peakM - 1] + " (" + Math.round(peakV) + ")");
out.push("Trough month: " + mn[troughM - 1] + " (" + Math.round(troughV) + ")");

// Days at 1500 floor
const floorDays = data.filter((d) => d.r === 1500);
out.push("");
out.push("Days at 1500 ridership floor: " + floorDays.length);
out.push("Floor day dates: " + floorDays.map((d) => d.dateStr).join(", "));

fs.writeFileSync(
  "C:/Users/AbrahamJimahZorwi/.gemini/antigravity/scratch/urbantransit-report/results.txt",
  out.join("\n"),
  "utf8",
);
console.log("Done. Results written to results.txt");
