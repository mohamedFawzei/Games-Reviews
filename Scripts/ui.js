export class Ui {
  displayGames(data) {
    let gamesBox = ``;
    for (let i = 0; i < data.length; i++) {
      gamesBox += `
         <div class="col-md-6 col-lg-4 col-xl-3">
            <div data-id="${data[i].id}" class="card h-100 bg-main-color p-2 cursor-pointer" role="button">
               <img src="${data[i].thumbnail}" class="card-img-top w-100 object-fit-cover" alt="${data[i].title}" />
               
               <div class="card-body">
                  <div class="title-container d-flex align-items-center justify-content-between myText-white pb-2">
                     <h5 class="card-title m-0 fs-16px fw-bold text-truncate">${data[i].title}</h5>
                     <span class="sub-title nav-bg-color rounded px-2 py-1 m-0 fs-12px">Free</span>
                  </div>
                  
                  <p class="card-text text-secondary fs-16px pb-3 text-center text-truncate">
                     ${data[i].short_description}
                  </p>
               </div>
               
               <div class="card-footer small hstack justify-content-between myText-white fs-12px fw-bold pb-1 border-0">
                  <span class="m-0 subFooter textGrayBg px-2 rounded">${data[i].genre}</span>
                  <span class="m-0 subFooter textGrayBg px-2 rounded">${data[i].platform}</span>
               </div>
            </div>
         </div>
         `;
    }

    document.getElementById("gameData").innerHTML = gamesBox;
  }
  displayDetails(data) {
    const content = `
   <div class="col-md-4">
      <img src="${data.thumbnail}" class="w-100 rounded-3 shadow" alt="image details" />
   </div>
   <div class="col-md-8 myText-white">
      <h3 class="fw-bold mb-3">Title: ${data.title}</h3>
      <p>Category: <span class="badge nav-bg-color text-black"> ${data.genre}</span> </p>
      <p>Platform: <span class="badge nav-bg-color text-black"> ${data.platform}</span> </p>
      <p>Status: <span class="badge nav-bg-color text-black"> ${data.status}</span> </p>
      
      <p class="small text-white lh-lg fs-12px">${data.description}</p>
      
      <a class="btn btn-outline-warning fw-bold" target="_blank" href="${data.game_url}">Show Game</a>
   </div>
`;

    document.getElementById("detailsContent").innerHTML = content;
  }
}
