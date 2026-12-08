import { j as e, r as g, W as Y } from "./main-Y6plfeu4.js";

const PLUM = "#5d3d7a";
const PLUM_DEEP = "#45295e";
const INK = "#22162d";
const SUB_DARK = "#362547";
const GOLD_LINE = "#b5925b";

const BG_SOFT_FLORAL = "/local-media/bg-soft-floral.jpg";
const BG_SCALLOP_FRAME = "/local-media/bg-scallop-frame.jpg";
const BG_SCALLOP_TALL = "/local-media/bg-scallop-frame-tall.jpg";
const BG_MUGHAL_ARCH = "/local-media/bg-mughal-arch.jpg";
const BG_MUGHAL_TALL = "/local-media/bg-mughal-arch-tall.jpg";
const DIVIDER_1 = "/local-media/floral-divider-1.png";
const DIVIDER_2 = "/local-media/floral-divider-2.png";

const SUITE_CSS = `
.invitation-blocks-color .islamic-suite {
  color: ${INK} !important;
  font-family: 'Cormorant Garamond', Georgia, serif;
}
.invitation-blocks-color .islamic-suite * {
  color: inherit !important;
}
.invitation-blocks-color .islamic-suite .is-plum,
.invitation-blocks-color .islamic-suite .is-plum * {
  color: ${PLUM_DEEP} !important;
}
.invitation-blocks-color .islamic-suite .is-mid,
.invitation-blocks-color .islamic-suite .is-mid * {
  color: ${PLUM} !important;
}
.invitation-blocks-color .islamic-suite .is-ink,
.invitation-blocks-color .islamic-suite .is-ink * {
  color: ${INK} !important;
}
.invitation-blocks-color .islamic-suite .is-sub,
.invitation-blocks-color .islamic-suite .is-sub * {
  color: ${SUB_DARK} !important;
}
.invitation-blocks-color .islamic-suite a.is-btn-solid,
.invitation-blocks-color .islamic-suite a.is-btn-solid *,
.invitation-blocks-color .islamic-suite button.is-btn-solid,
.invitation-blocks-color .islamic-suite button.is-btn-solid * {
  color: #ffffff !important;
  stroke: #ffffff !important;
}
.invitation-blocks-color .islamic-suite button.is-btn-outline,
.invitation-blocks-color .islamic-suite button.is-btn-outline * {
  color: ${PLUM_DEEP} !important;
  stroke: ${PLUM_DEEP} !important;
}
@keyframes isScrollFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(3px); }
}
@keyframes isScrollGlow {
  0%, 100% { box-shadow: 0 10px 26px rgba(54, 37, 71, 0.18), 0 0 0 0 rgba(181, 146, 91, 0.30); }
  50% { box-shadow: 0 12px 30px rgba(54, 37, 71, 0.26), 0 0 0 7px rgba(181, 146, 91, 0); }
}
@keyframes isScrollDrop {
  0% { transform: translateY(0px); opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  100% { transform: translateY(7px); opacity: 0; }
}
@keyframes isChevFade {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}
.is-scroll-pill {
  animation: isScrollGlow 2.4s ease-in-out infinite;
}
.is-scroll-drop {
  animation: isScrollDrop 1.6s cubic-bezier(0.45, 0, 0.25, 1) infinite;
}
.is-scroll-chev {
  animation: isScrollFloat 1.5s ease-in-out infinite;
}
.is-scroll-chev path:first-child {
  animation: isChevFade 1.5s ease-in-out infinite;
}
.is-scroll-chev path:last-child {
  animation: isChevFade 1.5s ease-in-out 0.28s infinite;
}
`;

function downloadIcs({ title, dateIso, location, description }) {
  const clean = (s) => String(s || "").replace(/[\r\n]+/g, " ").trim();
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//noor.invites.nagpur//Wedding Invite//EN",
    "BEGIN:VEVENT",
    `DTSTART;TZID=Asia/Kolkata:${dateIso}`,
    `SUMMARY:${clean(title)}`,
    `LOCATION:${clean(location)}`,
    `DESCRIPTION:${clean(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function FloralSeamDivider({ variant = 1 }) {
  const src = variant === 2 ? DIVIDER_2 : DIVIDER_1;
  return e.jsxs("div", {
    "aria-hidden": "true",
    style: {
      position: "relative",
      height: "0px",
      overflow: "visible",
      zIndex: 25,
      pointerEvents: "none",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginLeft: "-16px",
      marginRight: "-16px",
    },
    children: [
      // Soft feather mist hides the hard horizontal background seam edge-to-edge
      e.jsx("div", {
        style: {
          position: "absolute",
          left: 0,
          right: 0,
          top: "-20px",
          height: "40px",
          background:
            "linear-gradient(180deg, rgba(241, 231, 249, 0) 0%, rgba(241, 231, 249, 0.94) 50%, rgba(241, 231, 249, 0) 100%)",
        },
      }),
      e.jsx("img", {
        src,
        alt: "",
        style: {
          position: "relative",
          zIndex: 1,
          width: "104%",
          maxWidth: "none",
          height: "auto",
          display: "block",
          userSelect: "none",
          filter: "drop-shadow(0 3px 8px rgba(75, 51, 92, 0.14))",
        },
        draggable: false,
      }),
    ],
  });
}

function BismillahSvg() {
  return e.jsxs("svg", {
    viewBox: "0 0 360 66",
    style: { width: "200px", height: "auto", margin: "0 auto", display: "block" },
    "aria-label": "Bismillahir Rahmanir Rahim",
    children: [
      e.jsx("text", {
        x: "180",
        y: "40",
        textAnchor: "middle",
        fill: PLUM_DEEP,
        style: {
          fontFamily: "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', serif",
          fontSize: "27px",
          fontWeight: "600",
        },
        children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      }),
      e.jsx("path", {
        d: "M108 54 L252 54",
        stroke: GOLD_LINE,
        strokeWidth: "0.85",
        strokeOpacity: "0.55",
      }),
    ],
  });
}

function CountdownSection({ targetDate, clockUrl, dateLabel }) {
  const calc = () => {
    const target = new Date(targetDate || "2026-12-17T21:00:00+05:30").getTime();
    const diff = Math.max(0, target - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = g.useState(calc);
  g.useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { v: t.days, l: "DAYS" },
    { v: t.hours, l: "HOURS" },
    { v: t.minutes, l: "MINUTES" },
    { v: t.seconds, l: "SECONDS" },
  ];

  return e.jsxs("section", {
    style: {
      marginLeft: "-16px",
      marginRight: "-16px",
      padding: "56px 18px 20px",
      textAlign: "center",
      position: "relative",
      backgroundImage: `url(${BG_SOFT_FLORAL})`,
      backgroundSize: "100% 100%",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "560px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    children: [
      e.jsx("h2", {
        className: "is-plum",
        style: {
          fontFamily: "'Great Vibes', 'Cormorant Garamond', cursive",
          fontSize: "48px",
          lineHeight: 1.08,
          fontWeight: 400,
          marginBottom: "8px",
        },
        children: "Countdown",
      }),
      e.jsx("p", {
        className: "is-sub",
        style: {
          fontFamily: "'Cinzel', serif",
          fontSize: "11.5px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          fontWeight: 600,
          marginBottom: "28px",
        },
        children: `UNTIL ${dateLabel || "17TH DECEMBER 2026"} · 9:00 PM`,
      }),
      e.jsx("div", {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          maxWidth: "340px",
          width: "100%",
          margin: "0 auto 28px",
          alignItems: "center",
        },
        children: units.map((u, idx) =>
          e.jsxs(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "4px 2px",
                borderRight: idx < units.length - 1 ? "1px solid rgba(118, 87, 148, 0.35)" : "none",
              },
              children: [
                e.jsx("span", {
                  className: "is-plum",
                  style: {
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "44px",
                    fontStyle: "italic",
                    fontWeight: 500,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  },
                  children: String(u.v).padStart(2, "0"),
                }),
                e.jsx("span", {
                  className: "is-sub",
                  style: {
                    fontFamily: "'Cinzel', serif",
                    fontSize: "10.5px",
                    letterSpacing: "0.18em",
                    fontWeight: 600,
                    marginTop: "10px",
                  },
                  children: u.l,
                }),
              ],
            },
            u.l
          )
        ),
      }),
      clockUrl &&
        e.jsx("div", {
          style: { marginLeft: "-18px", marginRight: "-18px", marginTop: "6px" },
          children: e.jsx("img", {
            src: clockUrl,
            alt: "Floral wedding clock",
            style: { width: "100%", height: "auto", display: "block", userSelect: "none" },
            draggable: false,
          }),
        }),
    ],
  });
}

function FamilyUnionSection({ data }) {
  return e.jsx("section", {
    style: {
      marginLeft: "-16px",
      marginRight: "-16px",
      minHeight: "853px",
      padding: "78px 34px 164px",
      position: "relative",
      backgroundImage: `url(${BG_SCALLOP_TALL})`,
      backgroundSize: "100% 100%",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    children: e.jsxs(Y.div, {
      initial: { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: { duration: 0.55 },
      style: { textAlign: "center" },
      children: [
        data.crestUrl &&
          e.jsx("div", {
            style: { marginBottom: "10px" },
            children: e.jsx("img", {
              src: data.crestUrl,
              alt: "Family Crest",
              style: { height: "86px", width: "auto", margin: "0 auto", objectFit: "contain" },
              draggable: false,
            }),
          }),
        e.jsx(BismillahSvg, {}),
        e.jsx("p", {
          className: "is-sub",
          style: {
            fontFamily: "'Cinzel', serif",
            fontSize: "10px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontWeight: 600,
            lineHeight: 1.5,
            margin: "4px auto 16px",
            maxWidth: "300px",
          },
          children: "IN THE NAME OF ALLAH · THE MOST BENEFICENT, THE MOST MERCIFUL",
        }),
        e.jsx("p", {
          className: "is-plum",
          style: {
            fontFamily: "'Cinzel', serif",
            fontSize: "13.5px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            lineHeight: 1.4,
            marginBottom: "8px",
          },
          children: data.hostName,
        }),
        e.jsx("p", {
          className: "is-ink",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "16.5px",
            fontStyle: "italic",
            fontWeight: 500,
            lineHeight: 1.45,
            maxWidth: "305px",
            margin: "0 auto 18px",
          },
          children: data.inviteLine,
        }),
        e.jsx("div", {
          style: {
            width: "56px",
            height: "1px",
            backgroundColor: "rgba(118, 87, 148, 0.35)",
            margin: "0 auto 16px",
          },
        }),
        e.jsx("h3", {
          className: "is-plum",
          style: {
            fontFamily: "'Alex Brush', 'Cormorant Garamond', cursive",
            fontSize: "30px",
            lineHeight: 1.2,
            fontWeight: 400,
            marginBottom: "4px",
          },
          children: data.groomName,
        }),
        e.jsx("p", {
          className: "is-sub",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "14.5px",
            fontWeight: 500,
            lineHeight: 1.4,
            marginBottom: "10px",
            whiteSpace: "pre-line",
          },
          children: data.groomParents,
        }),
        e.jsxs("div", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            margin: "8px 0",
          },
          children: [
            e.jsx("span", { style: { height: "1px", width: "30px", backgroundColor: "rgba(118, 87, 148, 0.35)" } }),
            e.jsx("span", {
              className: "is-mid",
              style: {
                fontFamily: "'Cinzel', serif",
                fontSize: "10.5px",
                letterSpacing: "0.28em",
                fontWeight: 700,
              },
              children: "WITH",
            }),
            e.jsx("span", { style: { height: "1px", width: "30px", backgroundColor: "rgba(118, 87, 148, 0.35)" } }),
          ],
        }),
        e.jsx("h3", {
          className: "is-plum",
          style: {
            fontFamily: "'Alex Brush', 'Cormorant Garamond', cursive",
            fontSize: "32px",
            lineHeight: 1.2,
            fontWeight: 400,
            marginTop: "6px",
            marginBottom: "4px",
          },
          children: data.brideName,
        }),
        e.jsx("p", {
          className: "is-sub",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "14.5px",
            fontWeight: 500,
            lineHeight: 1.4,
          },
          children: data.brideParents,
        }),
      ],
    }),
  });
}

function CeremonySection({ ev, bgUrl, venueIllustration, isArch = false }) {
  const hasPalace = !!venueIllustration;
  return e.jsx("section", {
    style: {
      marginLeft: "-16px",
      marginRight: "-16px",
      minHeight: hasPalace ? "800px" : "693px",
      padding: hasPalace
        ? "96px 34px 136px"
        : isArch
        ? "92px 34px 110px"
        : "80px 34px 110px",
      position: "relative",
      backgroundImage: `url(${bgUrl})`,
      backgroundSize: "100% 100%",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    children: e.jsxs(Y.div, {
      initial: { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: { duration: 0.55 },
      style: { textAlign: "center" },
      children: [
        e.jsx("p", {
          className: "is-mid",
          style: {
            fontFamily: "'Cinzel', serif",
            fontSize: "11px",
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            fontWeight: 700,
            marginBottom: "6px",
          },
          children: "INSHA' ALLAH",
        }),
        e.jsx("h2", {
          className: "is-plum",
          style: {
            fontFamily: "'Great Vibes', 'Cormorant Garamond', cursive",
            fontSize: "44px",
            lineHeight: 1.12,
            fontWeight: 400,
            marginBottom: "10px",
          },
          children: ev.title,
        }),
        ev.ladiesOnly &&
          e.jsx("div", {
            style: {
              display: "inline-flex",
              alignItems: "center",
              padding: "5px 16px",
              borderRadius: "999px",
              backgroundColor: "rgba(234, 220, 245, 0.85)",
              border: "1px solid rgba(155, 118, 191, 0.55)",
              marginBottom: "12px",
            },
            children: e.jsx("span", {
              className: "is-plum",
              style: {
                fontFamily: "'Cinzel', serif",
                fontSize: "11px",
                letterSpacing: "0.2em",
                fontWeight: 700,
                textTransform: "uppercase",
              },
              children: "Ladies Only",
            }),
          }),
        e.jsx("p", {
          className: "is-ink",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "20px",
            fontWeight: 600,
            lineHeight: 1.35,
            marginBottom: "3px",
          },
          children: ev.dateText,
        }),
        ev.hijriDate &&
          e.jsx("p", {
            className: "is-sub",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "15.5px",
              fontStyle: "italic",
              fontWeight: 500,
              marginBottom: "16px",
            },
            children: `(${ev.hijriDate})`,
          }),
        // Delicate translucent timing strip integrated into background
        e.jsx("div", {
          style: {
            display: "inline-block",
            padding: "7px 22px",
            borderRadius: "999px",
            border: "1px solid rgba(133, 102, 163, 0.35)",
            backgroundColor: "rgba(255, 255, 255, 0.45)",
            marginBottom: "18px",
          },
          children: e.jsx("p", {
            className: "is-plum",
            style: {
              fontFamily: "'Cinzel', serif",
              fontSize: "11.5px",
              letterSpacing: "0.2em",
              fontWeight: 700,
              textTransform: "uppercase",
            },
            children: ev.timeText,
          }),
        }),
        venueIllustration &&
          e.jsx("div", {
            style: { margin: "4px auto 12px" },
            children: e.jsx("img", {
              src: venueIllustration,
              alt: ev.venueName,
              style: {
                width: "100%",
                maxWidth: "245px",
                height: "auto",
                margin: "0 auto",
                display: "block",
                objectFit: "contain",
              },
              draggable: false,
            }),
          }),
        e.jsx("p", {
          className: "is-mid",
          style: {
            fontFamily: "'Cinzel', serif",
            fontSize: "10.5px",
            letterSpacing: "0.26em",
            fontWeight: 700,
            marginBottom: "4px",
          },
          children: "AT",
        }),
        e.jsx("h3", {
          className: "is-plum",
          style: {
            fontFamily: "'Playfair Display', 'Cormorant Garamond', serif",
            fontSize: "21px",
            lineHeight: 1.3,
            fontWeight: 600,
            marginBottom: "4px",
          },
          children: ev.venueName,
        }),
        e.jsx("p", {
          className: "is-sub",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "16.5px",
            fontWeight: 500,
            lineHeight: 1.4,
            maxWidth: "280px",
            margin: "0 auto 20px",
          },
          children: ev.venueAddress,
        }),
        e.jsxs("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "9px",
          },
          children: [
            ev.mapsUrl &&
              e.jsxs("a", {
                href: ev.mapsUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "is-btn-solid",
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "9px 22px",
                  borderRadius: "999px",
                  backgroundColor: PLUM,
                  color: "#ffffff",
                  fontFamily: "'Cinzel', serif",
                  fontSize: "10.5px",
                  letterSpacing: "0.15em",
                  fontWeight: 600,
                  textDecoration: "none",
                  boxShadow: "0 6px 16px -8px rgba(69, 41, 94, 0.55)",
                },
                children: [
                  e.jsxs("svg", {
                    viewBox: "0 0 24 24",
                    style: { width: "14px", height: "14px", flexShrink: 0 },
                    fill: "none",
                    stroke: "#ffffff",
                    strokeWidth: "1.8",
                    children: [
                      e.jsx("path", {
                        d: "M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z",
                      }),
                      e.jsx("circle", { cx: "12", cy: "11", r: "2.2" }),
                    ],
                  }),
                  e.jsx("span", { children: "OPEN IN GOOGLE MAPS" }),
                ],
              }),
            ev.icsDate &&
              e.jsxs("button", {
                type: "button",
                onClick: () =>
                  downloadIcs({
                    title: `${ev.title} - Afzal & Hanifa`,
                    dateIso: ev.icsDate,
                    location: `${ev.venueName}, ${ev.venueAddress}`,
                    description: `${ev.title} (${ev.hijriDate || ""}) - ${ev.timeText}`,
                  }),
                className: "is-btn-outline",
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "8px 20px",
                  borderRadius: "999px",
                  border: "1px solid rgba(133, 102, 163, 0.45)",
                  backgroundColor: "rgba(255, 255, 255, 0.65)",
                  fontFamily: "'Cinzel', serif",
                  fontSize: "10.5px",
                  letterSpacing: "0.15em",
                  fontWeight: 600,
                  cursor: "pointer",
                },
                children: [
                  e.jsxs("svg", {
                    viewBox: "0 0 24 24",
                    style: { width: "14px", height: "14px", flexShrink: 0 },
                    fill: "none",
                    stroke: PLUM_DEEP,
                    strokeWidth: "1.7",
                    children: [
                      e.jsx("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
                      e.jsx("path", { d: "M16 3v4M8 3v4M3 10h18" }),
                    ],
                  }),
                  e.jsx("span", { children: "ADD TO CALENDAR" }),
                ],
              }),
          ],
        }),
      ],
    }),
  });
}

function FloatingScrollHint({ targetRef }) {
  const [vis, setVis] = g.useState(1);

  g.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = targetRef && targetRef.current;
      if (!el) return;
      const vh = window.innerHeight || 800;
      const top = el.getBoundingClientRect().top;
      const next = Math.max(0, Math.min(1, (top - vh * 0.78) / (vh * 0.34)));
      setVis(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetRef]);

  const hidden = vis < 0.03;
  return e.jsx("div", {
    style: {
      position: "fixed",
      left: "50%",
      bottom: "44px",
      zIndex: 35,
      opacity: vis,
      transform: `translate3d(-50%, ${(1 - vis) * 14}px, 0)`,
      transition: "opacity 0.5s ease, transform 0.5s ease",
      pointerEvents: hidden ? "none" : "auto",
    },
    children: e.jsxs("button", {
      type: "button",
      onClick: () =>
        window.scrollBy({ top: Math.round((window.innerHeight || 720) * 0.78), behavior: "smooth" }),
      className: "is-plum is-scroll-pill",
      "aria-label": "Scroll down",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "9px",
        padding: "8px 16px 8px 13px",
        borderRadius: "9999px",
        background: "linear-gradient(180deg, rgba(254, 250, 255, 0.94) 0%, rgba(244, 234, 252, 0.92) 100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(181, 146, 91, 0.48)",
        cursor: "pointer",
      },
      children: [
        e.jsx("span", {
          "aria-hidden": "true",
          style: {
            width: "13px",
            height: "21px",
            borderRadius: "9999px",
            border: "1.4px solid rgba(93, 61, 122, 0.75)",
            display: "inline-flex",
            justifyContent: "center",
            paddingTop: "3.5px",
            flexShrink: 0,
          },
          children: e.jsx("span", {
            className: "is-scroll-drop",
            style: {
              width: "3px",
              height: "5px",
              borderRadius: "9999px",
              background: "linear-gradient(180deg, #b5925b 0%, #5d3d7a 100%)",
              display: "block",
            },
          }),
        }),
        e.jsx("span", {
          style: {
            fontFamily: "'Cinzel', serif",
            fontSize: "10px",
            letterSpacing: "0.22em",
            fontWeight: 700,
          },
          children: "SCROLL DOWN",
        }),
        e.jsxs("svg", {
          viewBox: "0 0 16 16",
          className: "is-scroll-chev",
          style: { width: "12px", height: "12px", flexShrink: 0 },
          fill: "none",
          stroke: PLUM_DEEP,
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          children: [
            e.jsx("path", { d: "M4 4.5 L8 8.5 L12 4.5" }),
            e.jsx("path", { d: "M4 9.5 L8 13.5 L12 9.5" }),
          ],
        }),
      ],
    }),
  });
}

function BestComplimentsAndSignoff({ data, sectionRef }) {
  return e.jsxs(e.Fragment, {
    children: [
      e.jsx("section", {
        ref: sectionRef,
        style: {
          marginLeft: "-16px",
          marginRight: "-16px",
          minHeight: "520px",
          padding: "64px 32px 78px",
          textAlign: "center",
          position: "relative",
          backgroundImage: `url(${BG_SOFT_FLORAL})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        },
        children: e.jsxs(Y.div, {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55 },
          children: [
            e.jsx("img", {
              src: "/local-media/compliments-emblem.png?v=5",
              alt: "Iqbal-ud-Dowlah Vikar-ul-Umra Emblem",
              style: {
                height: "88px",
                width: "auto",
                margin: "0 auto 14px",
                display: "block",
                objectFit: "contain",
              },
              draggable: false,
            }),
            e.jsx("p", {
              className: "is-mid",
              style: {
                fontFamily: "'Cinzel', serif",
                fontSize: "11.5px",
                letterSpacing: "0.24em",
                fontWeight: 700,
                marginBottom: "14px",
              },
              children: "WITH BEST COMPLIMENTS FROM",
            }),
            e.jsx("h3", {
              className: "is-plum",
              style: {
                fontFamily: "'Great Vibes', 'Cormorant Garamond', cursive",
                fontSize: "30px",
                lineHeight: 1.22,
                fontWeight: 400,
                marginBottom: "4px",
              },
              children: "Mohammed Majeeduddin Khan",
            }),
            e.jsx("p", {
              className: "is-sub",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "16px",
                fontStyle: "italic",
                fontWeight: 500,
                lineHeight: 1.2,
                marginBottom: "4px",
              },
              children: "and",
            }),
            e.jsx("h3", {
              className: "is-plum",
              style: {
                fontFamily: "'Great Vibes', 'Cormorant Garamond', cursive",
                fontSize: "32px",
                lineHeight: 1.22,
                fontWeight: 400,
                marginBottom: "18px",
              },
              children: "Mariam Khan",
            }),
            e.jsx("div", {
              style: {
                width: "52px",
                height: "1px",
                backgroundColor: "rgba(118, 87, 148, 0.35)",
                margin: "16px auto",
              },
            }),
            e.jsx("p", {
              className: "is-ink",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "17.5px",
                fontStyle: "italic",
                fontWeight: 500,
                lineHeight: 1.5,
                maxWidth: "285px",
                margin: "0 auto",
              },
              children:
                data.closingNote ||
                "Your presence and prayers will make our celebrations truly blessed.",
            }),
          ],
        }),
      }),
      e.jsx(FloralSeamDivider, { variant: 2 }),
      e.jsxs("section", {
        style: {
          marginLeft: "-16px",
          marginRight: "-16px",
          padding: "56px 28px 18px",
          textAlign: "center",
          backgroundColor: "#f4eef9",
        },
        children: [
          e.jsx("img", {
            src: "/local-media/family-crest.png?v=old",
            alt: "Family Crest",
            style: { height: "82px", width: "auto", margin: "0 auto 12px", display: "block" },
            draggable: false,
          }),
          e.jsx("h3", {
            className: "is-plum",
            style: {
              fontFamily: "'Alex Brush', 'Cormorant Garamond', cursive",
              fontSize: "38px",
              lineHeight: 1.15,
              fontWeight: 400,
              marginBottom: "6px",
            },
            children: "Afzal & Hanifa",
          }),
          e.jsx("p", {
            className: "is-sub",
            style: {
              fontFamily: "'Cinzel', serif",
              fontSize: "10.5px",
              letterSpacing: "0.2em",
              fontWeight: 600,
              marginBottom: "4px",
            },
            children: "WEDDING CEREMONY · VALIMA RECEPTION",
          }),
          e.jsx("p", {
            className: "is-ink",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16.5px",
              fontWeight: 600,
            },
            children: "17 – 19 December 2026",
          }),
        ],
      }),
    ],
  });
}

export function IslamicWeddingSuite({ data, eventDate }) {
  const complimentsRef = g.useRef(null);
  if (!data) return null;
  const events = data.events || {};
  const mainEventsOnly =
    typeof window !== "undefined" &&
    /^\/wedding(?:\/|$)/.test(window.location.pathname);
  return e.jsxs("div", {
    className: "islamic-suite w-full",
    children: [
      e.jsx("style", { children: SUITE_CSS }),
      e.jsx(CountdownSection, {
        targetDate: eventDate,
        clockUrl: data.clockUrl,
        dateLabel: data.countdownDateLabel,
      }),
      e.jsx(FamilyUnionSection, { data }),
      events.wedding &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsx(FloralSeamDivider, { variant: 1 }),
            e.jsx(CeremonySection, {
              ev: { ...events.wedding, icsDate: "20261217T210000" },
              bgUrl: BG_MUGHAL_TALL,
              venueIllustration: data.venuePalaceUrl,
              isArch: true,
            }),
          ],
        }),
      events.valima &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsx(FloralSeamDivider, { variant: 2 }),
            e.jsx(CeremonySection, {
              ev: { ...events.valima, icsDate: "20261219T210000" },
              bgUrl: BG_MUGHAL_ARCH,
              isArch: true,
            }),
          ],
        }),
      !mainEventsOnly &&
        events.manja &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsx(FloralSeamDivider, { variant: 1 }),
            e.jsx(CeremonySection, {
              ev: { ...events.manja, icsDate: "20261212T210000" },
              bgUrl: BG_SCALLOP_FRAME,
            }),
          ],
        }),
      !mainEventsOnly &&
        events.sanchak &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsx(FloralSeamDivider, { variant: 2 }),
            e.jsx(CeremonySection, {
              ev: { ...events.sanchak, icsDate: "20261214T210000" },
              bgUrl: BG_SCALLOP_FRAME,
            }),
          ],
        }),
      e.jsx(FloralSeamDivider, { variant: 1 }),
      e.jsx(BestComplimentsAndSignoff, { data, sectionRef: complimentsRef }),
      e.jsx(FloatingScrollHint, { targetRef: complimentsRef }),
    ],
  });
}
