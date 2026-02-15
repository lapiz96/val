import React, { useState, useEffect } from "react";

const MarqueeProposal = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const sentences = [
    "You light up my world like no one else.",
    "Every moment with you feels like magic.",
    "My world begins and ends with you in it.",
    "njn chytha ealla misstakes and hurt nn sorryyy big sorry 😘😭",
    "Life feels complete when you're around.",
    "I can't imagine my future without you.",
    "namaukk kore problems vannu...but namal eallo face chythu eni namal munnott strong aayitt povu.",
    "With you, every day is a blessing.",
    "You’re the missing piece that completes my heart.",
    "ente charachter kaaranam ne kore hurt aaayi ..sorry for beging a bad one .",
    "orikalu hurt chyanam nn vijarichitt la ...ente sound modulation and character kaarano pattiyath aa..please forgive me for beging a bad one .",
    "You make my world brighter and happier.",
    "njn eapozhu ninte photo nokku ..idk why promise, sweet words alla..daily nokku  😘😘😘😘😘😘❤️❤️❤️",
    "njn epo addicted aa ninnod ..please ..be my wife and my kunnji penn 😘😭😭",
    "Will you be the love of my life forever? please ..please 😟😟😭",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sentences.length);
    }, 9000); // Change sentence every 9 seconds
    return () => clearInterval(interval);
  }, [sentences.length]);

  return (
    <div
      style={{
        width: "50%",
        height: "75px",
        margin: "50px auto",
        borderRadius: "25px",
        overflow: "hidden",
        position: "relative",
        background: "transparent",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
        border: "4px solid #ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          whiteSpace: "nowrap",
          position: "absolute",
          animation: "marquee 10s linear infinite",
        }}
        key={currentIndex}
      >
        <span
          style={{
            fontSize: "2rem",
            fontFamily: "Charm, serif",
            // fontFamily: "Beau Rivage, serif", 
            fontStyle: "normal",
            fontWeight: "700",
            color: "#191a19",
            textShadow: "0 4px 8px rgba(0, 0, 0, 0.6)",
          }}
        >
          {sentences[currentIndex]}
        </span>
      </div>
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%); /* Start fully off-screen to the right */
          }
          100% {
            transform: translateX(-100%); /* End fully off-screen to the left */
          }
        }
      `}</style>
    </div>
  );
};

export default MarqueeProposal;
