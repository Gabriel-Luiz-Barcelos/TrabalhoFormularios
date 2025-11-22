import { View, Text } from "react-native";
import { FormType } from "../../types/Form";
import styles from "./style";

interface Props {
  item: FormType;
}

export default function FormItem({ item }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{item.fullName}</Text>
      <Text>{item.email}</Text>
      <Text>{item.phone}</Text>
    </View>
  );
}
