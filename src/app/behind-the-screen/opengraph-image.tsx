import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Behind the Screen digital book by Digitoot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const cover = await readFile(join(process.cwd(), "public/products/behind-the-screen-cover.png"));
  const coverSrc = `data:image/png;base64,${cover.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "1200px", height: "630px", display: "flex", alignItems: "center", padding: "55px 75px", background: "#10172b", color: "white" }}>
        <div style={{ display: "flex", width: "100%", alignItems: "center", gap: "65px" }}>
          <img src={coverSrc} width={310} height={470} style={{ objectFit: "contain", borderRadius: "12px" }} />
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: "23px", color: "#b9a5ff", fontWeight: 700 }}>DIGITOOT DIGITAL BOOK</div>
            <div style={{ fontSize: "62px", lineHeight: 1.12, fontWeight: 800, marginTop: "25px" }}>BEHIND THE SCREEN</div>
            <div style={{ fontSize: "27px", color: "#e0e5f2", marginTop: "25px" }}>Discover the world behind faceless creators.</div>
            <div style={{ fontSize: "22px", color: "#b9c4d8", marginTop: "15px" }}>Strategies. Systems. Digital Creator Insights.</div>
            <div style={{ fontSize: "23px", color: "#b9a5ff", marginTop: "40px" }}>digitoot.com</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

