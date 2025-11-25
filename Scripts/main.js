import { Games } from "./games.js";
new Games();
gsap.registerPlugin(ScrollTrigger);

const nav = document.getElementById("mainNav");
const headerHeight = document.querySelector(".img-wraper").offsetHeight;

gsap.set(nav, { xPercent: -50 });

ScrollTrigger.create({
  trigger: "body",
  start: `top -${headerHeight - 100}`,
  end: 99999,

  onEnter: () => {
    gsap.to(nav, {
      y: -170,
      xPercent: -50,
      width: "80%",
      borderRadius: "0 0 50px 50px",
      backgroundColor: "#3a497b",
      duration: 0.5,
      ease: "power2.out",
    });
  },

  onLeaveBack: () => {
    gsap.to(nav, {
      y: 0,
      xPercent: -50,
      width: "75%",
      borderRadius: "20px",
      duration: 0.5,
      ease: "power2.out",
    });
  },
});
gsap.to(".loading-logo", {
  scale: 1.2,
  opacity: 0.5,
  duration: 1,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut",
});
