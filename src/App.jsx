import { useState } from "react";
import ItemForm from "./ItemForm";
import Button from "./Button";

const appStyle = {
  title: {
    fontSize: "34px",
    marginBottom: "30px"
  },
  resultado: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "24px"
  }
}

export default function App() {

  const [nome, setNome] = useState("");
  const [altura, setAltura] = useState(0);
  const [peso, setPeso] = useState(0);
  const [resultado, setResultado] = useState("");

  function handleNome(texto) {
    setNome(texto)
  }

  function handleAltura(valor) {
    setAltura(valor)
  }

  function handlePeso(valor) {
    setPeso(valor)
  }

  function handleCalcular() {
    const imc = peso / (altura * altura);
    const msg = `${nome}, seu IMC é: ${imc}`
    setResultado(msg)
  }

  function handleResetar() {
    setNome("")
    setResultado("")
    setAltura(0)
    setPeso(0)
  }

  return (
    <div>
      <h1 style={appStyle.title}>Calculadora de Índice de Massa Corporal (IMC)</h1>

      <ItemForm
        value={nome}
        handle={handleNome}
        texto={"Nome: "}
        type={"text"}
        placeholder={"Digite seu nome"} />

      <ItemForm
        value={altura}
        handle={handleAltura}
        texto={"Altura: "}
        type={"number"}
        placeholder={"Digite sua altura"} />

      <ItemForm
        value={peso}
        handle={handlePeso}
        texto={"Peso: "}
        type={"number"}
        placeholder={"Digite seu peso"} />

      <Button
        color={{ backgroundColor: "blue", color: "white", fontWeight: "bold" }}
        handleClick={handleCalcular}
        nome={"Calcular"} />

      <Button
        color={{ backgroundColor: "yellow", color: "black", fontWeight: "bold" }}
        handleClick={handleResetar}
        nome={"Resetar"} />

      <p style={appStyle.resultado}>
        {resultado}
      </p>
    </div>
  );
}
