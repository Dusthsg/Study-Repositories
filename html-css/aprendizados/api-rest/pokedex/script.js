async function fetchpoke(pokename) {
try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokename}`)
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();
    
    const nomepoke = data.name;
    const pokeid = data.id;
    const pokeheight = data.height;
    const pokeweight = data.weight;
    const pokeimage = data.sprites.front_default;

    document.getElementById('poke-name').innerText = nomepoke.toUpperCase();
    document.getElementById('poke-id').innerText = `ID: ${pokeid}`;
    document.getElementById('poke-height').innerText = `Altura: ${pokeheight /10} m`;
    document.getElementById('poke-weight').innerText = `Peso: ${pokeweight /10} kg`;

    document.getElementById('poke-image').src = pokeimage;

    } catch (error) {
        console.error('erro de busca:', error);
        document.getElementById('poke-name').innerText = 'Pokemon não encontrado';
        document.getElementById('poke-id').innerText = 'não encontrado';
        document.getElementById('poke-height').innerText = 'não encontrado';
        document.getElementById('poke-weight').innerText = 'não encontrado';
        document.getElementById('poke-image').src = 'Imagem não encontrada';
        document.getElementById('poke-image').alt = 'Imagem não encontrada';
    }
}
 
document.getElementById('poke-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('searchinput').value.toLowerCase().trim();
    if (input === '') {
        alert('Por favor, insira o nome de um pokemon')
        return;
    }
    fetchpoke(input);
});