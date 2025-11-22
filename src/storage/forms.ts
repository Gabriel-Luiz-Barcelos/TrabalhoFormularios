import AsyncStorage from "@react-native-async-storage/async-storage";
import { FormType } from "../types/Form";

const KEY = "@forms";

export async function saveForm(newForm: FormType) {
  const data = await AsyncStorage.getItem(KEY);
  const currentForms = data ? JSON.parse(data) : [];

  currentForms.push(newForm);

  await AsyncStorage.setItem(KEY, JSON.stringify(currentForms));
}

export async function getForms(): Promise<FormType[]> {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}
