import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Digitoot digital books and learning resources";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/digitoot-logo.webp"));
  const logoSrc = `data:image/webp;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "1200px", height: "630px", display: "flex", alignItems: "center", justifyContent: "center", background: "#10172b", color: "white" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <img src={logoSrc} width={300} height={150} style={{ objectFit: "contain" }} />
          <div style={{ fontSize: "58px", fontWeight: 800, marginTop: "25px" }}>Digital Books. Practical Knowledge.</div>
          <div style={{ fontSize: "27px", color: "#c5cce0", marginTop: "22px" }}>Discover e-books, guides and learning resources.</div>
          <div style={{ fontSize: "25px", color: "#b9a5ff", marginTop: "38px" }}>digitoot.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
