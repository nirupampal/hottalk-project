import "./FloatingLoveBackdrop.css";

const HEARTS = [
  { left: "6%", top: "8%", size: "1rem", opacity: "0.18", rotate: "-12deg", blur: "0px", duration: "8.2s", delay: "0s" },
  { left: "16%", top: "18%", size: "1.35rem", opacity: "0.16", rotate: "8deg", blur: "0px", duration: "9.4s", delay: "-1.6s" },
  { left: "29%", top: "10%", size: "0.9rem", opacity: "0.2", rotate: "-18deg", blur: "0px", duration: "7.6s", delay: "-0.8s" },
  { left: "41%", top: "20%", size: "1.2rem", opacity: "0.14", rotate: "14deg", blur: "0px", duration: "8.8s", delay: "-2.1s" },
  { left: "56%", top: "11%", size: "1rem", opacity: "0.18", rotate: "-6deg", blur: "1px", duration: "9.1s", delay: "-1.3s" },
  { left: "71%", top: "18%", size: "1.55rem", opacity: "0.15", rotate: "12deg", blur: "0px", duration: "10.2s", delay: "-3.1s" },
  { left: "85%", top: "10%", size: "1rem", opacity: "0.22", rotate: "-10deg", blur: "0px", duration: "7.9s", delay: "-1.1s" },
  { left: "94%", top: "24%", size: "1.1rem", opacity: "0.16", rotate: "18deg", blur: "1px", duration: "9.6s", delay: "-2.7s" },
  { left: "8%", top: "34%", size: "1.5rem", opacity: "0.14", rotate: "10deg", blur: "0px", duration: "10.4s", delay: "-3.4s" },
  { left: "23%", top: "42%", size: "0.85rem", opacity: "0.2", rotate: "-8deg", blur: "0px", duration: "8.1s", delay: "-2.3s" },
  { left: "37%", top: "35%", size: "1.3rem", opacity: "0.15", rotate: "16deg", blur: "0px", duration: "9.8s", delay: "-1.9s" },
  { left: "51%", top: "47%", size: "1rem", opacity: "0.2", rotate: "-14deg", blur: "1px", duration: "8.5s", delay: "-0.5s" },
  { left: "66%", top: "37%", size: "1.45rem", opacity: "0.15", rotate: "6deg", blur: "0px", duration: "10.8s", delay: "-2.8s" },
  { left: "79%", top: "46%", size: "0.95rem", opacity: "0.18", rotate: "-16deg", blur: "0px", duration: "7.7s", delay: "-1.4s" },
  { left: "91%", top: "39%", size: "1.25rem", opacity: "0.16", rotate: "12deg", blur: "0px", duration: "9.3s", delay: "-3.6s" },
  { left: "11%", top: "59%", size: "1rem", opacity: "0.22", rotate: "-12deg", blur: "0px", duration: "8.3s", delay: "-1.7s" },
  { left: "25%", top: "68%", size: "1.55rem", opacity: "0.13", rotate: "8deg", blur: "1px", duration: "10.1s", delay: "-2.6s" },
  { left: "39%", top: "59%", size: "1rem", opacity: "0.18", rotate: "-9deg", blur: "0px", duration: "8.7s", delay: "-0.9s" },
  { left: "53%", top: "73%", size: "1.25rem", opacity: "0.16", rotate: "14deg", blur: "0px", duration: "9.7s", delay: "-3.3s" },
  { left: "68%", top: "63%", size: "0.9rem", opacity: "0.2", rotate: "-18deg", blur: "0px", duration: "7.8s", delay: "-1.2s" },
  { left: "82%", top: "72%", size: "1.45rem", opacity: "0.14", rotate: "10deg", blur: "1px", duration: "10.6s", delay: "-2.4s" },
  { left: "93%", top: "61%", size: "1rem", opacity: "0.18", rotate: "-7deg", blur: "0px", duration: "8.9s", delay: "-1.5s" },
  { left: "7%", top: "84%", size: "1.2rem", opacity: "0.18", rotate: "15deg", blur: "0px", duration: "9.2s", delay: "-2.2s" },
  { left: "20%", top: "92%", size: "0.95rem", opacity: "0.22", rotate: "-14deg", blur: "0px", duration: "7.5s", delay: "-0.6s" },
  { left: "35%", top: "87%", size: "1.4rem", opacity: "0.14", rotate: "10deg", blur: "1px", duration: "10.3s", delay: "-3.2s" },
  { left: "49%", top: "95%", size: "1rem", opacity: "0.19", rotate: "-11deg", blur: "0px", duration: "8.4s", delay: "-1.8s" },
  { left: "64%", top: "88%", size: "1.3rem", opacity: "0.16", rotate: "12deg", blur: "0px", duration: "9.5s", delay: "-2.9s" },
  { left: "79%", top: "93%", size: "0.88rem", opacity: "0.24", rotate: "-16deg", blur: "0px", duration: "7.4s", delay: "-1s" },
  { left: "92%", top: "86%", size: "1.18rem", opacity: "0.17", rotate: "9deg", blur: "0px", duration: "8.6s", delay: "-2s" }
];

const WELCOME_EXTRA_HEARTS = [
  { left: "10%", top: "13%", size: "0.72rem", opacity: "0.34", rotate: "6deg", blur: "0px", duration: "7.9s", delay: "-0.9s" },
  { left: "21%", top: "8%", size: "0.78rem", opacity: "0.28", rotate: "-10deg", blur: "0px", duration: "8.5s", delay: "-2.2s" },
  { left: "34%", top: "16%", size: "0.7rem", opacity: "0.31", rotate: "14deg", blur: "0px", duration: "7.2s", delay: "-1.4s" },
  { left: "47%", top: "8%", size: "0.82rem", opacity: "0.29", rotate: "-8deg", blur: "0px", duration: "8.8s", delay: "-2.7s" },
  { left: "61%", top: "16%", size: "0.74rem", opacity: "0.32", rotate: "12deg", blur: "0px", duration: "8s", delay: "-1.7s" },
  { left: "76%", top: "9%", size: "0.8rem", opacity: "0.3", rotate: "-14deg", blur: "0px", duration: "7.6s", delay: "-0.4s" },
  { left: "88%", top: "16%", size: "0.7rem", opacity: "0.34", rotate: "10deg", blur: "0px", duration: "8.4s", delay: "-1.8s" },
  { left: "4%", top: "26%", size: "0.76rem", opacity: "0.3", rotate: "-12deg", blur: "0px", duration: "7.4s", delay: "-2.5s" },
  { left: "18%", top: "28%", size: "0.72rem", opacity: "0.35", rotate: "8deg", blur: "0px", duration: "8.1s", delay: "-0.7s" },
  { left: "31%", top: "24%", size: "0.86rem", opacity: "0.28", rotate: "-6deg", blur: "0px", duration: "8.7s", delay: "-3s" },
  { left: "45%", top: "30%", size: "0.76rem", opacity: "0.33", rotate: "15deg", blur: "0px", duration: "7.3s", delay: "-1.5s" },
  { left: "58%", top: "25%", size: "0.7rem", opacity: "0.31", rotate: "-15deg", blur: "0px", duration: "8s", delay: "-2.1s" },
  { left: "73%", top: "29%", size: "0.82rem", opacity: "0.29", rotate: "11deg", blur: "0px", duration: "8.9s", delay: "-0.8s" },
  { left: "86%", top: "31%", size: "0.74rem", opacity: "0.34", rotate: "-9deg", blur: "0px", duration: "7.5s", delay: "-1.9s" },
  { left: "13%", top: "49%", size: "0.78rem", opacity: "0.31", rotate: "9deg", blur: "0px", duration: "8.3s", delay: "-2.8s" },
  { left: "27%", top: "51%", size: "0.72rem", opacity: "0.35", rotate: "-13deg", blur: "0px", duration: "7.7s", delay: "-0.3s" },
  { left: "42%", top: "55%", size: "0.84rem", opacity: "0.28", rotate: "12deg", blur: "0px", duration: "8.5s", delay: "-1.2s" },
  { left: "57%", top: "53%", size: "0.76rem", opacity: "0.33", rotate: "-7deg", blur: "0px", duration: "7.8s", delay: "-2.6s" },
  { left: "71%", top: "56%", size: "0.7rem", opacity: "0.32", rotate: "14deg", blur: "0px", duration: "8.2s", delay: "-1s" },
  { left: "85%", top: "51%", size: "0.82rem", opacity: "0.3", rotate: "-11deg", blur: "0px", duration: "7.4s", delay: "-2.3s" },
  { left: "6%", top: "71%", size: "0.76rem", opacity: "0.34", rotate: "10deg", blur: "0px", duration: "8.4s", delay: "-1.6s" },
  { left: "18%", top: "79%", size: "0.72rem", opacity: "0.29", rotate: "-16deg", blur: "0px", duration: "7.6s", delay: "-0.6s" },
  { left: "31%", top: "74%", size: "0.86rem", opacity: "0.31", rotate: "8deg", blur: "0px", duration: "8.8s", delay: "-2.9s" },
  { left: "45%", top: "81%", size: "0.74rem", opacity: "0.35", rotate: "-12deg", blur: "0px", duration: "7.9s", delay: "-1.1s" },
  { left: "59%", top: "78%", size: "0.8rem", opacity: "0.3", rotate: "11deg", blur: "0px", duration: "8.1s", delay: "-2s" },
  { left: "72%", top: "83%", size: "0.72rem", opacity: "0.34", rotate: "-8deg", blur: "0px", duration: "7.5s", delay: "-0.5s" },
  { left: "86%", top: "77%", size: "0.84rem", opacity: "0.29", rotate: "13deg", blur: "0px", duration: "8.7s", delay: "-2.4s" }
];

export default function FloatingLoveBackdrop({ variant = "default" }) {
  const hearts = variant === "welcome" ? [...HEARTS, ...WELCOME_EXTRA_HEARTS] : HEARTS;
  const backdropClassName =
    variant === "welcome"
      ? "floating-love-backdrop is-welcome"
      : "floating-love-backdrop";

  return (
    <div className={backdropClassName} aria-hidden="true">
      {hearts.map((heart, index) => (
        <span
          key={`${heart.left}-${heart.top}-${index}`}
          className="floating-love-heart"
          style={{
            "--heart-left": heart.left,
            "--heart-top": heart.top,
            "--heart-size": heart.size,
            "--heart-opacity": heart.opacity,
            "--heart-rotate": heart.rotate,
            "--heart-blur": heart.blur,
            "--heart-duration": heart.duration,
            "--heart-delay": heart.delay
          }}
        />
      ))}
    </div>
  );
}
