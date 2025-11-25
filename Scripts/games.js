import { Ui } from "./ui.js";
import { Details } from "./details.js";

export class Games {
  constructor() {
    this.ui = new Ui();
    this.getGames("mmorpg");

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        document.querySelector(".nav-link.active").classList.remove("active");
        e.target.classList.add("active");
        this.getGames(e.target.innerHTML);

        const navbarCollapse = document.getElementById(
          "navbarSupportedContent"
        );
        if (navbarCollapse.classList.contains("show")) {
          const bsCollapse =
            bootstrap.Collapse.getInstance(navbarCollapse) ||
            new bootstrap.Collapse(navbarCollapse, { toggle: false });
          bsCollapse.hide();
        }
      });
    });
  }

  async getGames(category) {
    this.showLoading();
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "1eb2492103msh1faaca1b3e5f2c8p12a835jsne8fd6ddfbf18",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
        options
      );
      const result = await response.json();
      this.ui.displayGames(result);
      this.startEvent();
    } catch (error) {
      console.error(error);
    } finally {
      this.hideLoading();
    }
  }

  startEvent() {
    document.querySelectorAll(".card").forEach((item) => {
      item.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        this.showDetailsSection(id);
      });
    });
  }

  showDetailsSection(id) {
    new Details(id);
    document.querySelector(".games").classList.add("d-none");
    document.querySelector(".details").classList.remove("d-none");
  }

  showLoading() {
    const loading = document.getElementById("loading");
    loading.classList.remove("d-none");
    loading.style.opacity = 1;
  }

  hideLoading() {
    const loading = document.getElementById("loading");
    gsap.to(loading, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        loading.classList.add("d-none");
        loading.style.opacity = 1;
      },
    });
  }
}
