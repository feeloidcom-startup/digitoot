import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "The AI Playbook for Students by Digitoot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const cover = await readFile(join(process.cwd(), "public/products/ai-playbook/ai-playbook-cover.png"));
  const coverSrc = `data:image/png;base64,${cover.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "1200px", height: "630px", display: "flex", alignItems: "center", padding: "55px 75px", background: "#10172b", color: "white" }}>
        <div style={{ display: "flex", width: "100%", alignItems: "center", gap: "65px" }}>
          <img src={coverSrc} width={310} height={470} style={{ objectFit: "contain", borderRadius: "12px" }} />
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: "23px", color: "#b9a5ff", fontWeight: 700 }}>DIGITOOT PRESENTS</div>
            <div style={{ fontSize: "55px", lineHeight: 1.12, fontWeight: 800, marginTop: "25px" }}>THE AI PLAYBOOK FOR STUDENTS</div>
            <div style={{ fontSize: "27px", color: "#e0e5f2", marginTop: "25px" }}>Study smarter with AI.</div>
            <div style={{ fontSize: "22px", color: "#b9c4d8", marginTop: "15px" }}>NO CHEATING. REAL LEARNING. STEP-BY-STEP PROMPTS.</div>
            <div style={{ fontSize: "23px", color: "#b9a5ff", marginTop: "40px" }}>digitoot.com</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

