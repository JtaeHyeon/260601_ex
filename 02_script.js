console.log("script 확인");

//DOM
const form = document.querySelector("#searchForm");
const result = document.querySelector("#searchResult");

//Event listener
form.addEventListener("submit", searchFormHandler);

//Evnet Handler
async function searchFormHandler(event) {
  event.preventDefault();
  console.log("searchFormHandler 확인");
  const search = getFormData(event).get("search");
  console.log("search", search);
  const pokeData = await getPokeData(search);
  console.log("pokeData", pokeData);
  drawPoke(pokeData);
}

function drawPoke(data) {
  console.log("drawPoke");
  console.log("result", result);
  result.innerHTML = `
  <div>
    <img src="${data.sprites.front_default}" />
    <h4> ${data.id}</h4>
    <ul>
      <li> ${data.name}</li>
      </ul>
  </div>
  `;
}

function getFormData() {
  const formData = new FormData(event.target);
  console.log("formData", ...formData);
  return formData;
}

async function getPokeData(search) {
  console.log("getPokeData 확인");
  const apiURL = `https://pokeapi.co/api/v2/pokemon/${search}`;
  console.log("apiURL", apiURL);
  //fetch/axios
  const response = await axios.get(apiURL);
  console.log("response", response);
  const data = response.data;
  console.log("data", data);
  // const { sprites } = data;
  // console.log("sprites", sprites);
  return data;
}

//데이터 조회
//https://pokeapi.co/
//https://pokeapi.co/docs/v2
//GET https://pokeapi.co/api/v2/pokemon/{id or name}/
// form을 통해서 '번호'나 '영어이름' -> API로 호출

//화면 그리기
