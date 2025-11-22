import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { getForms } from "../../storage/forms";
import FormItem from "../../components/FormItem";
import { FormType } from "../../types/Form";
import styles from "./style";
import { useIsFocused, useNavigation } from "@react-navigation/native";

export default function Home() {
  const [forms, setForms] = useState<FormType[]>([]);
  const isFocused = useIsFocused();
  const navigation = useNavigation<any>();

  useEffect(() => {
    async function load() {
      const data = await getForms();
      setForms(data);
    }
    if (isFocused) load();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <FlatList
        data={forms}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FormItem item={item} />}
        ListEmptyComponent={<Text>Nenhum formulário criado ainda.</Text>}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("CreateForm")}
      >
        <Text style={styles.buttonText}>Criar Formulário</Text>
      </TouchableOpacity>
    </View>
  );
}
