async function fetchCharacter(characterId) {
  try {
    const response = await fetch(
      `https://rickandmortyapi.com/api/character/${characterId}`,
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();

    const nameApi = data.name;
    const idApi = data.id;
    const statusApi = data.status;
    const speciesApi = data.species;
    const genderApi = data.gender;
    const originApi = data.origin.name;
    const imgApi = data.image;

    document.getElementById("name-R").innerText = `Nome: ${nameApi}`;
    document.getElementById("id-R").innerText = `Id: ${idApi}`;
    document.getElementById("status-R").innerText = `Status: ${statusApi}`;
    document.getElementById("species-R").innerText = `Species: ${speciesApi}`;
    document.getElementById("gender-R").innerText = `Gênero: ${genderApi}`;
    document.getElementById("origin-R").innerText = `Origem: ${originApi}`;

    document.getElementById("image-R").src = imgApi;
  } catch {
    document.getElementById("name-R").innerText = "Não encontrado";
    document.getElementById("id-R").innerText = "Não encontrado";
    document.getElementById("status-R").innerText = "Não encontrado";
    document.getElementById("species-R").innerText = "Não encontrado";
    document.getElementById("gender-R").innerText = "Não encontrado";
    document.getElementById("origin-R").innerText = "Não encontrado";

    document.getElementById("image-R").src = "";
    document.getElementById("image-R").alt = "imagem não encontrada";
  }
}

document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("search").value.toLowerCase().trim();
  if (input === "") {
    alert("Por favor, insira o id de um personagem");
    return;
  }
  fetchCharacter(input);
});

document.getElementById("sort").addEventListener("click", () => {
  const aleId = Math.floor(Math.random() * 826) + 1;
  document.getElementById("search").value = "";
  fetchCharacter(aleId);
});
