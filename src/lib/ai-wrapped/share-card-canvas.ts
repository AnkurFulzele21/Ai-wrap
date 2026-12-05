import type { AIWrappedData } from "@/lib/ai-wrapped/parser";

export type ShareCardVariant = "year" | "self" | "receipt";

const CARD_SLUGS: Record<number, string> = {
  1: "01-opener",
  2: "02-words-typed",
  3: "03-time-spent",
  4: "04-lines-of-code",
  5: "05-top-project",
  6: "06-percentile-rank",
  7: "07-personality-type",
  8: "08-catchphrases-ranked",
  9: "09-legendary-thread",
  10: "10-movie-genre",
  11: "11-most-repeated-request",
  12: "12-vibe-breakdown",
  13: "13-relationship-status",
  14: "14-scene-from-your-year",
  15: "15-finale",
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function paintSpaceCanvas(ctx: CanvasRenderingContext2D, width: number, height: number, accent = "#38BDF8") {
  ctx.fillStyle = "#040508";
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 165; i++) {
    const sx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * width;
    const sy = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1 * height;
    const sr = 1 + (i % 3) * 0.85;
    ctx.fillStyle = `rgba(226, 236, 255, ${0.25 + (i % 5) * 0.12})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  const g1 = ctx.createRadialGradient(width * 0.22, height * 0.18, 20, width * 0.22, height * 0.18, 720);
  g1.addColorStop(0, `${accent}33`);
  g1.addColorStop(1, "rgba(4,5,8,0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, width, height);

  const g2 = ctx.createRadialGradient(width * 0.82, height * 0.82, 20, width * 0.82, height * 0.82, 720);
  g2.addColorStop(0, "rgba(186, 230, 253, 0.16)");
  g2.addColorStop(1, "rgba(4,5,8,0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, width, height);
}

function paintCardChrome(ctx: CanvasRenderingContext2D, data: AIWrappedData, width: number, height: number, eyebrow: string, title: string, accent: string) {
  paintSpaceCanvas(ctx, width, height, accent);

  // Header pill
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 84, 82, 420, 48, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = "600 21px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText(`${data.platform} · ${eyebrow}`, 114, 114);

  // Serif + Syne Chrome Title
  ctx.fillStyle = "#F4F7FF";
  ctx.font = "italic 400 58px 'Instrument Serif', Georgia, serif";
  ctx.fillText(`${data.userName}'s 2026`, 84, 212);

  const chromeGrad = ctx.createLinearGradient(84, 215, 84, 305);
  chromeGrad.addColorStop(0, "#FFFFFF");
  chromeGrad.addColorStop(0.45, "#C7D6EE");
  chromeGrad.addColorStop(0.5, "#60708A");
  chromeGrad.addColorStop(1, "#EEF5FF");
  ctx.fillStyle = chromeGrad;
  ctx.font = "800 62px 'Syne', sans-serif";
  ctx.fillText(title, 84, 282);

  // Outer Liquid Glass Lens Container
  const glassGrad = ctx.createLinearGradient(84, 340, width - 84, 1620);
  glassGrad.addColorStop(0, "rgba(226, 236, 255, 0.14)");
  glassGrad.addColorStop(0.5, "rgba(9, 13, 24, 0.86)");
  glassGrad.addColorStop(1, "rgba(125, 211, 252, 0.14)");
  ctx.fillStyle = glassGrad;
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, 84, 340, width - 168, 1280, 44);
  ctx.fill();
  ctx.stroke();

  // Inner subtle cyan chromatic rim
  ctx.strokeStyle = "rgba(125, 211, 252, 0.22)";
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 88, 344, width - 176, 1272, 40);
  ctx.stroke();

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(226,236,255,0.85)";
  ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("2026 AI Wrap", width / 2, 1742);
  ctx.fillStyle = "rgba(147, 197, 253, 0.78)";
  ctx.font = "500 19px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("100% local · generated in browser", width / 2, 1786);
  ctx.textAlign = "left";
}

function drawBigStatCard(
  ctx: CanvasRenderingContext2D,
  width: number,
  bigText: string,
  subLines: string[],
  accent: string
) {
  ctx.textAlign = "center";
  ctx.fillStyle = accent;
  ctx.font = "800 112px 'Syne', sans-serif";
  ctx.fillText(bigText, width / 2, 860);

  ctx.fillStyle = "#F4F7FF";
  ctx.font = "italic 400 44px 'Instrument Serif', Georgia, serif";
  subLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 980 + idx * 58);
  });
  ctx.textAlign = "left";
}

function drawQuoteBlockCard(
  ctx: CanvasRenderingContext2D,
  width: number,
  headline: string,
  subtext: string,
  accent: string
) {
  ctx.textAlign = "center";
  ctx.fillStyle = accent;
  ctx.font = "italic 400 54px 'Instrument Serif', Georgia, serif";
  const hLines = wrapText(ctx, headline, width - 280);
  const startY = 820 - (hLines.length * 64) / 2;
  hLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, startY + i * 68);
  });

  if (subtext) {
    ctx.fillStyle = "rgba(226,236,255,0.78)";
    ctx.font = "500 28px 'Plus Jakarta Sans', sans-serif";
    const sLines = wrapText(ctx, subtext, width - 290);
    sLines.forEach((line, i) => {
      ctx.fillText(line, width / 2, startY + hLines.length * 68 + 56 + i * 42);
    });
  }
  ctx.textAlign = "left";
}

export async function renderCardDataUrl(
  data: AIWrappedData,
  cardNumber: number,
  finaleVariant: ShareCardVariant = "year"
): Promise<string> {
  const width = 1080;
  const height = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  const cardTitles: Record<number, { eyebrow: string; title: string; accent: string }> = {
    1: { eyebrow: "Card 01 / 15", title: "AI Wrap", accent: "#E2ECFF" },
    2: { eyebrow: "Card 02 / 15", title: "Words Typed", accent: "#7DD3FC" },
    3: { eyebrow: "Card 03 / 15", title: "Time Spent", accent: "#BAE6FD" },
    4: { eyebrow: "Card 04 / 15", title: "Code Shipped", accent: "#38BDF8" },
    5: { eyebrow: "Card 05 / 15", title: "#1 Project", accent: "#E2ECFF" },
    6: { eyebrow: "Card 06 / 15", title: "Percentile Rank", accent: "#7DD3FC" },
    7: { eyebrow: "Card 07 / 15", title: "Personality Type", accent: "#BAE6FD" },
    8: { eyebrow: "Card 08 / 15", title: "Catchphrases", accent: "#38BDF8" },
    9: { eyebrow: "Card 09 / 15", title: "Legendary Thread", accent: "#E2ECFF" },
    10: { eyebrow: "Card 10 / 15", title: "Movie Genre", accent: "#7DD3FC" },
    11: { eyebrow: "Card 11 / 15", title: "Top Request", accent: "#BAE6FD" },
    12: { eyebrow: "Card 12 / 15", title: "Vibe Breakdown", accent: "#38BDF8" },
    13: { eyebrow: "Card 13 / 15", title: "Relationship", accent: "#E2ECFF" },
    14: { eyebrow: "Card 14 / 15", title: "Scene From 2026", accent: "#BAE6FD" },
    15: {
      eyebrow: "Card 15 / 15",
      title:
        finaleVariant === "year"
          ? "2026 Overview"
          : finaleVariant === "self"
            ? "Year Projects"
            : "Full Telemetry",
      accent: "#7DD3FC",
    },
  };

  const meta = cardTitles[cardNumber] || cardTitles[15];
  paintCardChrome(ctx, data, width, height, meta.eyebrow, meta.title, meta.accent);

  if (cardNumber === 1) {
    drawQuoteBlockCard(ctx, width, "You spent a lot of time thinking out loud this year.", `Generated from ${data.platform} · ${data.year}`, "#FFFFFF");
  } else if (cardNumber === 2) {
    drawBigStatCard(ctx, width, data.totalWords.toLocaleString(), [`words typed into ${data.platform} this year.`], "#7DD3FC");
  } else if (cardNumber === 3) {
    drawBigStatCard(ctx, width, `${data.totalHours} hrs`, ["spent talking things out with AI."], "#E2ECFF");
  } else if (cardNumber === 4) {
    drawBigStatCard(ctx, width, data.linesOfCode.toLocaleString(), ["lines of code shipped together."], "#38BDF8");
  } else if (cardNumber === 5) {
    drawQuoteBlockCard(
      ctx,
      width,
      data.topProject,
      data.yearProjects[0]?.highlight || "Your most-worked-on project of 2026.",
      "#FFFFFF"
    );
    if (data.yearProjects.length > 1) {
      ctx.textAlign = "center";
      ctx.fillStyle = "#7DD3FC";
      ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(
        `Also shipped: ${data.yearProjects
          .slice(1, 4)
          .map((p) => p.name)
          .join("  ·  ")}`,
        width / 2,
        1420
      );
      ctx.textAlign = "left";
    }
  } else if (cardNumber === 6) {
    drawQuoteBlockCard(ctx, width, `You're in the ${data.percentileClaim}.`, "Global cohort benchmark", "#BAE6FD");
  } else if (cardNumber === 7) {
    drawQuoteBlockCard(ctx, width, data.personalityType, data.personalityCaption, "#E2ECFF");
  } else if (cardNumber === 8) {
    ctx.fillStyle = "#7DD3FC";
    ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Your catchphrases, ranked", 142, 430);
    data.topCatchphrases.slice(0, 5).forEach((c, idx) => {
      const y = 535 + idx * 170;
      ctx.fillStyle = c.accentColor;
      ctx.font = "800 42px 'Syne', sans-serif";
      ctx.fillText(`#${c.rank}`, 142, y);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "italic 400 42px 'Instrument Serif', Georgia, serif";
      ctx.fillText(`"${c.phrase.slice(0, 34)}"`, 240, y);
      ctx.fillStyle = "rgba(226,236,255,0.65)";
      ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(`Typed ×${c.count} · First spotted ${c.firstSeen}`, 240, y + 42);
    });
  } else if (cardNumber === 9) {
    drawQuoteBlockCard(ctx, width, data.mostLegendaryThread.description, `Landmark thread · ${data.mostLegendaryThread.dateOrTimeframe}`, "#E2ECFF");
  } else if (cardNumber === 10) {
    drawQuoteBlockCard(ctx, width, data.yearAsMovieGenre, "If your 2026 prompt history were a film", "#BAE6FD");
  } else if (cardNumber === 11) {
    drawQuoteBlockCard(
      ctx,
      width,
      `"${data.mostRepeatedRequest.request}"`,
      `Repeated ×${data.mostRepeatedRequest.count} · ${data.mostRepeatedRequest.caption}`,
      "#7DD3FC"
    );
  } else if (cardNumber === 12) {
    ctx.fillStyle = "#7DD3FC";
    ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Your working-style split", 142, 430);
    data.vibeBreakdown.slice(0, 4).forEach((v, idx) => {
      const y = 560 + idx * 210;
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 36px 'Syne', sans-serif";
      ctx.fillText(v.trait, 142, y);
      ctx.textAlign = "right";
      ctx.fillStyle = v.color;
      ctx.fillText(`${v.percent}%`, width - 142, y);
      ctx.textAlign = "left";

      ctx.fillStyle = "rgba(255,255,255,0.12)";
      drawRoundedRect(ctx, 142, y + 32, width - 284, 24, 12);
      ctx.fill();

      ctx.fillStyle = v.color;
      drawRoundedRect(ctx, 142, y + 32, ((width - 284) * Math.min(100, v.percent)) / 100, 24, 12);
      ctx.fill();
    });
  } else if (cardNumber === 13) {
    drawBigStatCard(ctx, width, `${data.totalMessages.toLocaleString()}`, wrapText(ctx, data.relationshipCaption, width - 260), "#BAE6FD");
  } else if (cardNumber === 14) {
    drawQuoteBlockCard(ctx, width, data.sceneFromYourYear, "A recurring moment from your 2026", "#E2ECFF");
  } else {
    // Card 15 Overall Summary Dossier variants
    if (finaleVariant === "year") {
      ctx.fillStyle = "#BAE6FD";
      ctx.font = "700 44px 'Syne', sans-serif";
      ctx.fillText(data.personalityType, 142, 445);

      ctx.fillStyle = "#E2ECFF";
      ctx.font = "italic 400 32px 'Instrument Serif', Georgia, serif";
      wrapText(ctx, data.yearHeadline, width - 284)
        .slice(0, 2)
        .forEach((line, i) => {
          ctx.fillText(line, 142, 505 + i * 42);
        });

      const stats: Array<[string, string, string]> = [
        ["Words typed", data.totalWords.toLocaleString(), "#E2ECFF"],
        ["Time spent", `${data.totalHours} hours`, "#7DD3FC"],
        ["Code shipped", `${data.linesOfCode.toLocaleString()} lines`, "#BAE6FD"],
        ["Messages", data.totalMessages.toLocaleString(), "#FFFFFF"],
      ];
      stats.forEach(([lbl, val, col], idx) => {
        const colX = idx % 2 === 0 ? 142 : width / 2 + 30;
        const rowY = 665 + Math.floor(idx / 2) * 165;
        ctx.fillStyle = "rgba(226,236,255,0.6)";
        ctx.font = "500 23px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(lbl, colX, rowY);
        ctx.fillStyle = col;
        ctx.font = "800 48px 'Syne', sans-serif";
        ctx.fillText(val, colX, rowY + 56);
      });

      ctx.fillStyle = "#7DD3FC";
      ctx.font = "600 23px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Year in Projects", 142, 1040);
      data.yearProjects.slice(0, 4).forEach((proj, idx) => {
        ctx.fillStyle = idx === 0 ? "#FFFFFF" : "rgba(226,236,255,0.82)";
        ctx.font = idx === 0 ? "700 28px 'Syne', sans-serif" : "600 26px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(`${idx === 0 ? "#1" : "•"}  ${proj.name} (${proj.era})`, 142, 1095 + idx * 52);
      });

      ctx.fillStyle = "rgba(226,236,255,0.18)";
      ctx.fillRect(142, 1345, width - 284, 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "italic 400 38px 'Instrument Serif', Georgia, serif";
      ctx.fillText(`"${data.topCatchphrases[0]?.phrase || "make it more premium"}"`, 142, 1420);
      ctx.fillStyle = "rgba(226,236,255,0.68)";
      ctx.font = "500 23px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(
        `${data.longestStreakDays}-day streak · Peak ${data.peakHourLabel} · Politeness ${data.politeness.score}/100`,
        142,
        1485
      );
    } else if (finaleVariant === "self") {
      ctx.fillStyle = "#7DD3FC";
      ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Every project across 2026", 142, 435);

      data.yearProjects.slice(0, 4).forEach((proj, idx) => {
        const y = 515 + idx * 215;
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 34px 'Syne', sans-serif";
        ctx.fillText(`${idx === 0 ? "#1 " : ""}${proj.name}`, 142, y);
        ctx.textAlign = "right";
        ctx.fillStyle = "#BAE6FD";
        ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(proj.era, width - 142, y);
        ctx.textAlign = "left";

        ctx.fillStyle = "rgba(226,236,255,0.75)";
        ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
        wrapText(ctx, proj.highlight, width - 284)
          .slice(0, 2)
          .forEach((line, lIdx) => {
            ctx.fillText(line, 142, y + 48 + lIdx * 34);
          });
      });

      ctx.fillStyle = "#7DD3FC";
      ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Biggest Breakthrough", 142, 1390);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "500 26px 'Plus Jakarta Sans', sans-serif";
      wrapText(ctx, data.biggestBreakthrough, width - 284)
        .slice(0, 2)
        .forEach((line, i) => {
          ctx.fillText(line, 142, 1440 + i * 38);
        });
    } else {
      const rows: Array<[string, string]> = [
        ["Words typed", data.totalWords.toLocaleString()],
        ["Hours with AI", `${data.totalHours} hrs`],
        ["Lines of code", data.linesOfCode.toLocaleString()],
        ["Total messages", data.totalMessages.toLocaleString()],
        ["Longest streak", `${data.longestStreakDays} days`],
        ["Peak hour", data.peakHourLabel],
        ["#1 Project", data.topProject.slice(0, 20)],
        ["Movie genre", data.yearAsMovieGenre.slice(0, 22)],
        ["Politeness", `${data.politeness.score}/100`],
      ];
      rows.forEach(([k, v], idx) => {
        const y = 475 + idx * 108;
        ctx.fillStyle = "rgba(226,236,255,0.62)";
        ctx.font = "500 25px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(k, 142, y);
        ctx.textAlign = "right";
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 27px 'Syne', sans-serif";
        ctx.fillText(v, width - 142, y);
        ctx.textAlign = "left";
      });
      ctx.fillStyle = "#7DD3FC";
      ctx.font = "600 23px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(`Stack: ${data.signatureStack.join("  ·  ")}`, 142, 1495);
    }
  }

  return canvas.toDataURL("image/png");
}

export async function downloadCardPng(
  data: AIWrappedData,
  cardNumber: number,
  finaleVariant: ShareCardVariant = "year"
): Promise<void> {
  const url = await renderCardDataUrl(data, cardNumber, finaleVariant);
  const link = document.createElement("a");
  const safeName = data.userName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "builder";
  const slug = CARD_SLUGS[cardNumber] || `card-${cardNumber}`;
  link.download = `ai-wrap-2026-${safeName}-${slug}.png`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadShareCard(
  data: AIWrappedData,
  variant: ShareCardVariant = "year"
): Promise<void> {
  return downloadCardPng(data, 15, variant);
}
