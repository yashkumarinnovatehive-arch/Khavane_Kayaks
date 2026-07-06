import { useEffect } from "react";
import Home from "./pages/Home";
import WhatsAppSticky from "./components/WhatsAppSticky";

function App() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const onScroll = () => {
      reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
  }, []);

  return (
    <>
      <Home />
      <WhatsAppSticky />
    </>
  );
}

export default App;
