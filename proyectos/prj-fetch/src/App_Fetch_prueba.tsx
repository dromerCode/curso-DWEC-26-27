
function App() {
  //Promesas
  //Tiene 3 estados
  //1 Pendiente(pending)
  //2 Rechazado(rejected)
  //3 Cumplida(fulfilled)

  fetch("http://192.168.50.119:1492/api/movies").then(response => {
    if (!response.ok) throw new Error("Error: "response.status)
    return response.json()
  })
  .then((data) => console.log(data.results[0].title)).catch((error) => console.log(`No se han podiodo cargar las peliculas, ${error.mensaje}`))

  return (
    <div>
      <div />
      );
}

      export default App;
