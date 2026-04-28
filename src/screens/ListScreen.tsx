import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/StackNavigator";

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "List"
>;

type Props = {
  navigation: NavigationProp;
};

const medicamentos = [
  { id: 1, nome: "Dipirona", quantidade: 10, validade: "2026-12-01" },
  { id: 2, nome: "Paracetamol", quantidade: 5, validade: "2025-06-15" },
  { id: 3, nome: "Ibuprofeno", quantidade: 8, validade: "2026-09-30" },
  { id: 4, nome: "Amoxicilina", quantidade: 12, validade: "2026-03-20" },
  { id: 5, nome: "Cefalexina", quantidade: 7, validade: "2025-11-10" },
  { id: 6, nome: "Loratadina", quantidade: 15, validade: "2024-12-31" },
  { id: 7, nome: "Ranitidina", quantidade: 20, validade: "2026-05-05" },
];

export default function ListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <FlatList
        data={medicamentos}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => {
          const isVencido = new Date(item.validade) < new Date();

          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => navigation.navigate("Detail", { item })}
            >
              <View style={styles.row}>
                <MaterialIcons
                  name="medication"
                  size={20}
                  color="#3b82f6"
                />
                <Text style={styles.nome}> {item.nome}</Text>
              </View>

              <Text style={styles.info}>
                Quantidade: {item.quantidade}
              </Text>

              <Text
                style={[
                  styles.validade,
                  { color: isVencido ? "red" : "green" },
                ]}
              >
                {isVencido ? "Vencido" : "Dentro da validade"} -{" "}
                {item.validade}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 10,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    marginTop: 5,
  },
  validade: {
    marginTop: 5,
    fontWeight: "bold",
  },
});