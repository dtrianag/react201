function Hero({ text, backdrop }) {
  const heroStyle = {
    position: "relative",
    color: "white",
    padding: "4rem 2rem",
    textAlign: "center",
    backgroundColor: "#333", // default background
    overflow: "hidden",
  };

  const backdropStyle = {
    position: "absolute",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    backgroundImage: backdrop ? `url(${backdrop})` : "none",
    backgroundSize: "120%", // makes image appear 20–30% smaller (zoomed out)
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    opacity: "0.5", // 50% opacity
    zIndex: 0,
    transform: "scale(1.2)", // subtle zoom so edges don’t show
  };

  const contentStyle = {
    position: "relative",
    zIndex: 1,
  };

  return (
    <header className="bg-dark text-white p-5 text-center" style={heroStyle}>
      <div style={backdropStyle}></div>
      <div style={contentStyle}>
        <h1 className="mb-0">{text}</h1>
      </div>
    </header>
  );
}

export default Hero;
