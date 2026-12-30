import { ImageResponse } from "next/og";

export const alt =
  "NB INNOVATION (FoodLabX) — Food R&D, White Label, FSSAI Labelling & Manufacturing Consultancy in Karnataka, India";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #07090B 0%, #0D1614 55%, #09110E 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "16px",
                border: "3px solid #10B981",
                background: "#090B0D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
                color: "#10B981",
              }}
            >
              NB
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 800,
                  letterSpacing: "3px",
                }}
              >
                NB INNOVATION
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: "#34D399",
                  letterSpacing: "2px",
                  marginTop: "2px",
                }}
              >
                FOODLABX • KARNATAKA &amp; INDIA
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              background: "rgba(16, 185, 129, 0.14)",
              color: "#6EE7B7",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            www.foodlabx.in
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-1px",
            }}
          >
            Food R&amp;D, White Label, FSSAI Labelling &amp; Manufacturing
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#D4D4D8",
              lineHeight: 1.4,
            }}
          >
            Juices &amp; RTD Beverages • Kurkure &amp; Extruded Snacks • Frozen
            Foods • Millet &amp; Protein Mixes • Pickles, Spices &amp; Packaging
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "22px",
            fontSize: "19px",
            color: "#A1A1AA",
          }}
        >
          <span>15 Food-Tech Services • 10 Product Verticals • 100+ Clients</span>
          <span style={{ color: "#FBBF24", fontWeight: 700 }}>
            Bengaluru • Mysuru • Hubballi • Pan-India
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
