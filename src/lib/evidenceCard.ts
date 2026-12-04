import { UI_STRINGS, type LanguageCode } from './i18n';
import type { RiskLevel } from './engine';

export interface EvidencePayload {
  timestamp: string;
  riskLevel: RiskLevel;
  riskScore: number;
  verdictLabel: string;
  contentType: 'text' | 'url' | 'screenshot';
  rawContent: string;
  redFlags: string[];
  nextSteps: string[];
  language: LanguageCode;
  aiUsed: boolean;
}

export function maskSensitiveContent(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '[No text content]';

  let masked = trimmed;

  // Mask URL query values while keeping suspicious domain and path visible as evidence
  masked = masked.replace(/(https?:\/\/[^\s?#]+\?)([^\s#]+)/gi, (_m, base, query: string) => {
    const maskedParams = query
      .split('&')
      .map((pair) => {
        const [k] = pair.split('=');
        return k ? `${k}=***` : '***';
      })
      .join('&');
    return `${base}${maskedParams}`;
  });

  // Mask OTP / PIN / CVV / MPIN / Password values near keywords
  masked = masked.replace(
    /\b(otp|pin|mpin|tpin|cvv|password|passcode)\b(\s*(?:is|:|=|-)?\s*)([a-z0-9]{3,10})/gi,
    (_m, label, sep, val: string) => `${label}${sep}${'*'.repeat(val.length)}`,
  );

  // Mask PAN numbers (ABCDE1234F -> AB*****34F)
  masked = masked.replace(/\b([A-Z]{2})[A-Z]{3}\d{2}(\d{2}[A-Z])\b/g, '$1*****$2');

  // Mask 12-digit Aadhaar numbers (XXXX XXXX 1234)
  masked = masked.replace(/\b\d{4}([\s-]?)\d{4}\1(\d{4})\b/g, 'XXXX$1XXXX$1$2');

  // Mask 16-digit card numbers (**** **** **** 1234)
  masked = masked.replace(/\b\d{4}([\s-]?)\d{4}\1\d{4}\1(\d{4})\b/g, '****$1****$1****$1$2');

  // Mask Indian mobile numbers (+91 9876543210 or 9876543210 -> +91 98****3210)
  masked = masked.replace(/(\+91[\s-]?)?([6-9]\d)\d{4}(\d{4})\b/g, (_m, prefix = '', head, tail) => {
    return `${prefix}${head}****${tail}`;
  });

  // Mask remaining long account/reference numbers (9-18 digits)
  masked = masked.replace(/\b\d{5,14}(\d{4})\b/g, (_m, tail) => `******${tail}`);

  // Mask email addresses
  masked = masked.replace(/\b([a-z0-9._%+-])[a-z0-9._%+-]*@([a-z0-9.-]+\.[a-z]{2,})/gi, '$1***@$2');

  if (masked.length > 420) {
    return `${masked.slice(0, 417)}...`;
  }
  return masked;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }

    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Break overly long unbroken tokens (like URLs) character by character
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const LEVEL_COLORS: Record<RiskLevel, { accent: string; badgeBg: string; badgeBorder: string }> = {
  safe: { accent: '#047857', badgeBg: '#ECFDF5', badgeBorder: '#6EE7B7' },
  suspicious: { accent: '#B45309', badgeBg: '#FFFBEB', badgeBorder: '#FCD34D' },
  high: { accent: '#B91C1C', badgeBg: '#FEF2F2', badgeBorder: '#FCA5A5' },
};

export function downloadEvidenceCardPng(payload: EvidencePayload): void {
  const strings = UI_STRINGS[payload.language] ?? UI_STRINGS.en;
  const maskedContent =
    payload.contentType === 'screenshot'
      ? '[Uploaded Screenshot — visual content analyzed]'
      : maskSensitiveContent(payload.rawContent);

  const width = 920;
  const padX = 44;
  const innerWidth = width - padX * 2;
  const boxPad = 20;
  const textWidth = innerWidth - boxPad * 2;
  const fontFamily = '"IBM Plex Sans", system-ui, -apple-system, sans-serif';
  const displayFont = '"IBM Plex Sans", system-ui, -apple-system, sans-serif';
  const monoFont = '"IBM Plex Mono", ui-monospace, monospace';

  // Measure pass
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) return;

  mctx.font = `15px ${fontFamily}`;
  const contentLines = wrapText(mctx, maskedContent, textWidth);

  const flagsList =
    payload.redFlags.length > 0 ? payload.redFlags : [strings.noFlagsText];
  const flagLineGroups = flagsList.map((f, idx) =>
    wrapText(mctx, `${payload.redFlags.length > 0 ? '• ' : ''}${f}`, textWidth - (idx >= 0 ? 4 : 0)),
  );

  const stepLineGroups = payload.nextSteps.map((s, idx) =>
    wrapText(mctx, `${idx + 1}. ${s}`, textWidth),
  );

  const lineH = 22;
  const contentBoxH = Math.max(66, boxPad * 2 + 24 + contentLines.length * lineH);
  const flagsLinesCount = flagLineGroups.reduce((sum, g) => sum + g.length, 0);
  const flagsBoxH = Math.max(
    74,
    boxPad * 2 + 24 + flagsLinesCount * lineH + Math.max(0, flagLineGroups.length - 1) * 8,
  );
  const stepsLinesCount = stepLineGroups.reduce((sum, g) => sum + g.length, 0);
  const stepsBoxH = Math.max(
    74,
    boxPad * 2 + 24 + stepsLinesCount * lineH + Math.max(0, stepLineGroups.length - 1) * 8,
  );

  const headerH = 112;
  const summaryH = 104;
  const gap = 18;
  const footerH = 68;
  const totalHeight =
    28 + headerH + gap + summaryH + gap + contentBoxH + gap + flagsBoxH + gap + stepsBoxH + gap + footerH + 24;

  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = totalHeight * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);

  // Background (Flat neutral paper border)
  ctx.fillStyle = '#F6F8FA';
  ctx.fillRect(0, 0, width, totalHeight);

  // Official Document Card (#FFFFFF)
  drawRoundedRect(ctx, 16, 16, width - 32, totalHeight - 32, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#D0D7DE';
  ctx.stroke();

  let y = 32;

  // Flat Solid Header Bar (#0D1117)
  drawRoundedRect(ctx, padX, y, innerWidth, headerH, 6);
  ctx.fillStyle = '#0D1117';
  ctx.fill();

  ctx.fillStyle = '#E6EDF3';
  ctx.font = `bold 18px ${displayFont}`;
  ctx.fillText(strings.evidenceTitle, padX + 24, y + 48);

  ctx.fillStyle = '#8B949E';
  ctx.font = `13px ${fontFamily}`;
  ctx.fillText(strings.evidenceSubtitle, padX + 24, y + 72);

  const reportId = `ID: SS-${new Date(payload.timestamp).getTime().toString(36).toUpperCase()}`;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#8B949E';
  ctx.font = `12px ${monoFont}`;
  ctx.fillText(reportId, padX + innerWidth - 20, y + 46);
  ctx.fillStyle = '#E6EDF3';
  ctx.fillText(payload.aiUsed ? 'HYBRID AI + RULES' : 'OFFLINE RULE ENGINE', padX + innerWidth - 20, y + 68);
  ctx.textAlign = 'left';

  y += headerH + gap;

  // Summary Row (Timestamp + Verdict + Score)
  const colors = LEVEL_COLORS[payload.riskLevel];
  drawRoundedRect(ctx, padX, y, innerWidth, summaryH, 6);
  ctx.fillStyle = colors.badgeBg;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = colors.badgeBorder;
  ctx.stroke();

  ctx.fillStyle = '#52525B';
  ctx.font = `bold 11px ${fontFamily}`;
  ctx.fillText(strings.evidenceTimestamp.toUpperCase(), padX + 22, y + 28);
  ctx.fillStyle = '#09090B';
  ctx.font = `600 14px ${monoFont}`;
  ctx.fillText(new Date(payload.timestamp).toLocaleString(), padX + 22, y + 54);
  ctx.fillStyle = '#52525B';
  ctx.font = `12px ${monoFont}`;
  ctx.fillText(`INPUT: ${payload.contentType.toUpperCase()}`, padX + 22, y + 80);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#52525B';
  ctx.font = `bold 11px ${fontFamily}`;
  ctx.fillText(`${strings.evidenceVerdict.toUpperCase()} • ${strings.evidenceScore.toUpperCase()}`, padX + innerWidth - 22, y + 28);
  ctx.fillStyle = colors.accent;
  ctx.font = `bold 24px ${displayFont}`;
  ctx.fillText(`${payload.verdictLabel} (${payload.riskScore}/100)`, padX + innerWidth - 22, y + 66);
  ctx.textAlign = 'left';

  y += summaryH + gap;

  // Masked Message / URL Section
  drawRoundedRect(ctx, padX, y, innerWidth, contentBoxH, 6);
  ctx.fillStyle = '#FAFAFA';
  ctx.fill();
  ctx.strokeStyle = '#E4E4E7';
  ctx.stroke();

  ctx.fillStyle = '#09090B';
  ctx.font = `bold 12px ${displayFont}`;
  ctx.fillText(strings.evidenceContent.toUpperCase(), padX + boxPad, y + 26);

  ctx.fillStyle = '#09090B';
  ctx.font = `14px ${monoFont}`;
  let cy = y + 52;
  for (const line of contentLines) {
    ctx.fillText(line, padX + boxPad, cy);
    cy += lineH;
  }

  y += contentBoxH + gap;

  // Red Flags Found
  drawRoundedRect(ctx, padX, y, innerWidth, flagsBoxH, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E4E4E7';
  ctx.stroke();

  ctx.fillStyle = '#B91C1C';
  ctx.font = `bold 12px ${displayFont}`;
  ctx.fillText(strings.evidenceRedFlags.toUpperCase(), padX + boxPad, y + 26);

  ctx.fillStyle = '#09090B';
  ctx.font = `15px ${fontFamily}`;
  let fy = y + 52;
  for (const group of flagLineGroups) {
    for (const line of group) {
      ctx.fillText(line, padX + boxPad, fy);
      fy += lineH;
    }
    fy += 8;
  }

  y += flagsBoxH + gap;

  // Next Steps
  drawRoundedRect(ctx, padX, y, innerWidth, stepsBoxH, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E4E4E7';
  ctx.stroke();

  ctx.fillStyle = '#047857';
  ctx.font = `bold 12px ${displayFont}`;
  ctx.fillText(strings.evidenceNextSteps.toUpperCase(), padX + boxPad, y + 26);

  ctx.fillStyle = '#09090B';
  ctx.font = `15px ${fontFamily}`;
  let sy = y + 52;
  for (const group of stepLineGroups) {
    for (const line of group) {
      ctx.fillText(line, padX + boxPad, sy);
      sy += lineH;
    }
    sy += 8;
  }

  y += stepsBoxH + gap;

  // Footer
  drawRoundedRect(ctx, padX, y, innerWidth, footerH, 6);
  ctx.fillStyle = '#FEF2F2';
  ctx.fill();
  ctx.strokeStyle = '#FECACA';
  ctx.stroke();

  ctx.fillStyle = '#B91C1C';
  ctx.font = `600 13px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.fillText(strings.evidenceFooter, width / 2, y + 40);
  ctx.textAlign = 'left';

  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const stamp = new Date(payload.timestamp).toISOString().replace(/[:.]/g, '-').slice(0, 19);
  link.download = `ScamShield-Evidence-Card-${stamp}.png`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function printEvidenceReport(payload: EvidencePayload): void {
  const strings = UI_STRINGS[payload.language] ?? UI_STRINGS.en;
  const maskedContent =
    payload.contentType === 'screenshot'
      ? '[Uploaded Screenshot — visual content analyzed]'
      : maskSensitiveContent(payload.rawContent);

  const flagsHtml =
    payload.redFlags.length > 0
      ? payload.redFlags.map((f) => `<li>${escapeHtml(f)}</li>`).join('')
      : `<li>${escapeHtml(strings.noFlagsText)}</li>`;
  const stepsHtml = payload.nextSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join('');

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${escapeHtml(strings.evidenceTitle)}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: 'IBM Plex Sans', system-ui, -apple-system, sans-serif; background: #ffffff; color: #0d1117; max-width: 780px; margin: 28px auto; padding: 0 20px; line-height: 1.55; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .header { background: #0d1117; color: #e6edf3; border-radius: 6px; padding: 18px 20px; margin-bottom: 18px; }
  .header h1 { margin: 0; font-size: 18px; color: #e6edf3; letter-spacing: -0.01em; }
  .header p { margin: 4px 0 0; color: #8b949e; font-size: 13px; }
  .meta { display: flex; justify-content: space-between; gap: 16px; background: #f6f8fa; border: 1px solid #d0d7de; border-radius: 6px; padding: 14px 16px; margin-bottom: 16px; font-size: 14px; }
  .mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
  .section { border: 1px solid #d0d7de; border-radius: 6px; padding: 14px 16px; margin-bottom: 14px; background: #ffffff; }
  .section h2 { margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #0d1117; }
  pre { white-space: pre-wrap; word-break: break-word; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 13px; margin: 0; background: #f6f8fa; border: 1px solid #d0d7de; padding: 10px 12px; border-radius: 6px; color: #0d1117; }
  ul, ol { margin: 0; padding-left: 20px; font-size: 14px; color: #0d1117; }
  li { margin-bottom: 6px; }
  .footer { font-size: 12px; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 11px 14px; text-align: center; font-weight: 600; }
</style>
</head>
<body>
  <div class="header">
    <h1>${escapeHtml(strings.evidenceTitle)}</h1>
    <p>${escapeHtml(strings.evidenceSubtitle)}</p>
  </div>
  <div class="meta">
    <div><strong>${escapeHtml(strings.evidenceTimestamp)}:</strong><br/><span class="mono">${escapeHtml(new Date(payload.timestamp).toLocaleString())}</span></div>
    <div style="text-align:right"><strong>${escapeHtml(strings.evidenceVerdict)} / ${escapeHtml(strings.evidenceScore)}:</strong><br/><span class="mono">${escapeHtml(payload.verdictLabel)} (${payload.riskScore}/100)</span></div>
  </div>
  <div class="section">
    <h2>${escapeHtml(strings.evidenceContent)}</h2>
    <pre>${escapeHtml(maskedContent)}</pre>
  </div>
  <div class="section">
    <h2>${escapeHtml(strings.evidenceRedFlags)}</h2>
    <ul>${flagsHtml}</ul>
  </div>
  <div class="section">
    <h2>${escapeHtml(strings.evidenceNextSteps)}</h2>
    <ol>${stepsHtml}</ol>
  </div>
  <div class="footer">${escapeHtml(strings.evidenceFooter)}</div>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=860,height=900');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 250);
    return;
  }

  // Fallback if popups are blocked: download printable HTML file directly
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date(payload.timestamp).toISOString().replace(/[:.]/g, '-').slice(0, 19);
  link.download = `ScamShield-Evidence-Report-${stamp}.html`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
