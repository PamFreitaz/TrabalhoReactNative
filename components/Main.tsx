import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function Main() {
  const [altura, setAltura] = useState<string>("");
  const [peso, setPeso] = useState<string>("");
  const [resultado, setResultado] = useState<number | null>(null);
  const [mensagem, setMensagem] = useState<string>("");

  function calcularIMC() {
    if (altura === "" || peso === "") {
      setMensagem("Preencha o peso e a altura");
      return;
    }

    const alturaNum = Number(altura);
    const pesoNum = Number(peso);
    const imc = pesoNum / (alturaNum * alturaNum);

    setResultado(imc);

    if (imc < 18.5) {
      setMensagem("Abaixo do peso");
    } else if (imc < 24.9) {
      setMensagem("Peso ideal");
    } else {
      setMensagem("Acima do peso");
    }
  }

  function limparCampos() {
    setAltura("");
    setPeso("");
    setResultado(null);
    setMensagem("");
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Altura (ex: 1.75)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <TextInput
        style={styles.input}
        placeholder="Peso (ex: 70)"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <Button title="Calcular" onPress={calcularIMC} />
      <Button title="Novo cálculo" onPress={limparCampos} />

      {resultado !== null && (
        <View style={styles.resultado}>
          <Text>Seu IMC é: {resultado.toFixed(2)}</Text>
          <Text>{mensagem}</Text>
        </View>
      )}

      {resultado === null && mensagem !== "" && (
        <Text style={styles.resultado}>{mensagem}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
  resultado: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
  },
});
