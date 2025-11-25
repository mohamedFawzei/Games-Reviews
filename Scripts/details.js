import { Ui } from "./ui.js";

export class Details {
  constructor(id) {
    this.ui = new Ui();

    document.getElementById("btnClose").addEventListener("click", () => {
      this.closeDetails();
    });

    this.getDetails(id);
  }

  async getDetails(idGame) {
    const loading = document.getElementById("loading");
    loading.classList.remove("d-none");
    loading.style.opacity = 1;

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "1eb2492103msh1faaca1b3e5f2c8p12a835jsne8fd6ddfbf18",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idGame}`,
        options
      );
      const result = await response.json();

      // display details
      this.ui.displayDetails(result);

      // hide nav and header img
      this.showDetailsSection();
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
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

  showDetailsSection() {
    // hide cards, nav, header img
    document.querySelector(".games").classList.add("d-none");
    document.getElementById("mainNav").classList.add("d-none");
    document.querySelector(".img-wraper").classList.add("d-none");
    // show details
    document.querySelector(".details").classList.remove("d-none");
  }

  closeDetails() {
    // hide details
    document.querySelector(".details").classList.add("d-none");
    // show games, nav, header img
    document.querySelector(".games").classList.remove("d-none");
    document.getElementById("mainNav").classList.remove("d-none");
    document.querySelector(".img-wraper").classList.remove("d-none");
  }
}
