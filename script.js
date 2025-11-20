gsap.registerPlugin(ScrollTrigger);

// hero intro reveal (keep as is)
gsap.utils.toArray(".reveal").forEach((line, i) => {
  gsap.to(line, {
    y: 0,
    opacity: 1,
    duration: 1,
    delay: i * 0.3,
    ease: "power3.out"
  });
});

// scroll-based section reveals (fix for .btn too)
gsap.utils.toArray("section").forEach((sec) => {
  const elements = sec.querySelectorAll("h2, p, img, a, .grid, .btn");

  gsap.fromTo(
    elements,
    { opacity: 0, y: 80, immediateRender: false },
    {
      opacity: 1,
      y: 0,
      stagger: 0.15,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sec,
        start: "top 85%",
        end: "bottom bottom",
        scrub: 1.2,
        markers: false,
      }
    }
  );
});

// custom cursor
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});
