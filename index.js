const allCatagories = () => {
  const url = "https://openapi.programming-hero.com/api/categories";

  fetch(url)
    .then((res) => res.json())
    .then((data) => displauAllCatagories(data.categories));
};

/* `
{
"id": 1,
"category_name": "Fruit Tree",
"small_description": "Trees that bear edible fruits like mango, guava, and jackfruit."
},

*/

const loodAllPlants = (id) => {
  const url = id
    ? `https://openapi.programming-hero.com/api/category/${id}`
    : `https://openapi.programming-hero.com/api/plants`;
  const currentBtn = document.getElementById(`${id}`);
  console.log(currentBtn);
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayPlantsByCatagories(data.plants));
};

const loadDefultData = () => {
  const url = "https://openapi.programming-hero.com/api/plants";

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayPlantsByCatagories(data.plants));
};

displauAllCatagories = (categories) => {
  // console.log(categories);
  //1.
  const allCatagories = document.getElementById("all-catagories");
  //console.log(allCatagories);
  allCatagories.innerHTML = "";

  for (let cata of categories) {
    // console.log(cata);
    //3
    const catagoriesBtn = document.createElement("div");
    // id="show-btn-${categories.id}"
    catagoriesBtn.innerHTML = `
   <button id="cat-btn-${cata.id}"   onclick="loodAllPlants(${cata.id})" class=" btn-category focus:bg-green-600 px-2 w-full mb-1 rounded-sm">
              <p class="text-left">${cata.category_name}</p>
            </button>`;
    //4
    allCatagories.append(catagoriesBtn);
  }
  // document.getElementById("middlee-card").classList.remove("hidden");
  // document.getElementById("loading-spinner").classList.add("hidden");
};

const loodPlantsDetailes = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  //console.log(url);

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayDetails(data.plants));
};

const displayPlantsByCatagories = (plants) => {
  //console.log(plants);
  const allPlantsBycagories = document.getElementById("middlee-card");
  allPlantsBycagories.innerHTML = "";
  for (let plant of plants) {
    // console.log(plant);
    const treeCard = document.createElement("div");
    treeCard.innerHTML = `
    <div onclick="loodPlantsDetailes(${plant.id})" class="w-[210px]   mx-auto p-4 rounded-2xl bg-white">
            <img
              class="rounded-xl mb-1 h-[150px] w-[180px]"
              src="${plant.image}"
              alt=""
            />
            <h2 class="font-bold">${plant.name}</h2>
            <p class="mb-2 text-[12px] text-justify">
             ${plant.description}
            </p>
            <section class="flex justify-between mb-3">
              <button class="bg-green-200 rounded-xl px-2">Fruit Tree</button>
              <p><span>$</span> ${plant.price}</p>
            </section>
            <button class="w-full py-[5px] bg-green-700 rounded-xl">
              Add to Cart
            </button>
          </div>`;
    allPlantsBycagories.append(treeCard);
  }
};

/* 
"id": 1,
"image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
"name": "Mango Tree",
"description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
"category": "Fruit Tree",
"price": 500 */
const displayDetails = (plant) => {
  //console.log(plant);
  const deatilesContaier = document.getElementById("detials-container");
  deatilesContaier.innerHTML = `
  
  <div id="plantsModal"  class="modal-box" >
        <h3 class="text-lg font-bold">${plant.name}</h3>
        <img
          class="h-[150px] w-[200px]"
          src="${plant.image}"
          alt=""
        />
        <h3>Category:${plant.category}</h3>
        <h4>Price:${plant.price}</h4>
        <p class="py-2 mb-[-4]">
          Description: ${plant.description}
        </p>
        <div class="modal-action">
          <form method="dialog">
            <button class="btn">Close</button>
          </form>
        </div>
      </div> 
      


`;
};

allCatagories();
loadDefultData();

/* 
<div id="detials-container" class="modal-box" >
        <h3 class="text-lg font-bold">${plants.name}</h3>
        <img
          class="h-[150px] w-[200px]"
          src="${plants.image}"
          alt=""
        />
        <h3>Category:${plants.category}</h3>
        <h4>Price:${plants.price}</h4>
        <p class="py-2 mb-[-4]">
          Description: ${plants.description}
        </p>
        <div class="modal-action">
          <form method="dialog">
            <button class="btn">Close</button>
          </form>
        </div>
      </div> */
