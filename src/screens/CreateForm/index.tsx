import { View, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import { useState } from "react";
import styles from "./style";
import { saveForm } from "../../storage/forms";
import { FormType } from "../../types/Form";
import * as Crypto from "expo-crypto";
import { useNavigation } from "@react-navigation/native";

export default function CreateForm() {
  const navigation = useNavigation<any>();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [phone, setPhone] = useState("");

  async function handleSave() {
    if (!fullName || !email || !password || !confirm || !phone) {
      return Alert.alert("Erro", "Preencha todos os campos");
    }

    if (password !== confirm) {
      return Alert.alert("Erro", "As senhas não são iguais");
    }

    const newForm: FormType = {
      id: Crypto.randomUUID(),
      fullName,
      email,
      password,
      phone,
    };

    await saveForm(newForm);

    Alert.alert("Sucesso", "Formulário criado!");
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Nome completo" onChangeText={setFullName} />
      <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry onChangeText={setPassword} />
      <TextInput style={styles.input} placeholder="Confirmar senha" secureTextEntry onChangeText={setConfirm} />
      <TextInput style={styles.input} placeholder="Telefone" onChangeText={setPhone} />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}
