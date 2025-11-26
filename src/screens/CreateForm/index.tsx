import React from "react";
import { View, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { saveForm } from "../../storage/forms";
import { FormType } from "../../types/Form";
import * as Crypto from "expo-crypto";
import { useNavigation } from "@react-navigation/native";
import styles from "./style";

type CreateFormFields = {
  fullName: string;
  email: string;
  password: string;
  confirm: string;
  phone: string;
};

export default function CreateForm() {
  const navigation = useNavigation<any>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateFormFields>();

  const onSubmit = async (data: CreateFormFields) => {
    if (data.password !== data.confirm) {
      return Alert.alert("Erro", "As senhas não são iguais");
    }

    const newForm: FormType = {
      id: Crypto.randomUUID(),
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      phone: data.phone,
    };

    await saveForm(newForm);

    Alert.alert("Sucesso", "Formulário criado!");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      
      {/* Nome */}
      <Controller
        control={control}
        name="fullName"
        rules={{ required: "Nome completo é obrigatório" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.fullName && (
        <Text>{errors.fullName.message as string}</Text>
      )}

      {/* Email */}
      <Controller
        control={control}
        name="email"
        rules={{
          required: "Email é obrigatório",
          pattern: {
            value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
            message: "Email inválido",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.email && <Text>{errors.email.message as string}</Text>}

      {/* Senha */}
      <Controller
        control={control}
        name="password"
        rules={{ required: "Senha é obrigatória" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.password && <Text>{errors.password.message as string}</Text>}

      {/* Confirmar senha */}
      <Controller
        control={control}
        name="confirm"
        rules={{ required: "Confirmar senha é obrigatório" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Confirmar senha"
            secureTextEntry
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.confirm && <Text>{errors.confirm.message as string}</Text>}

      {/* Telefone */}
      <Controller
        control={control}
        name="phone"
        rules={{ required: "Telefone é obrigatório" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Telefone"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.phone && <Text>{errors.phone.message as string}</Text>}

      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}
