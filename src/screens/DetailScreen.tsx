import {  View,  Text,  StyleSheet,  ScrollView,} from "react-native";
import { useEffect, useState } from "react";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/StackNavigator";

type DetailScreenRouteProp = RouteProp<
  RootStackParamList,
  "Detail"
>;

type Props = {
  route: DetailScreenRouteProp;
};

export default function DetailScreen({ route }: Props) {
  const { item } = route.params;

  const isVencido = new Date(item.validade) < new Date();

  const traducoes: any = {
    Dipirona: "metamizole",
    Paracetamol: "acetaminophen",
    Ibuprofeno: "ibuprofen",
    Amoxicilina: "amoxicillin",
    Cefalexina: "cephalexin",
    Loratadina: "loratadine",
    Ranitidina: "ranitidine",
  };

  const nomeBusca = traducoes[item.nome] || item.nome;

  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      `https://api.fda.gov/drug/label.json?search=openfda.generic_name:${nomeBusca}`
    )
      .then((response) => response.json())
      .then((data) => {
        setInfo(data.results?.[0]);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Erro:", error);
        setLoading(false);
      });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {item.nome.charAt(0).toUpperCase() + item.nome.slice(1)}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Quantidade:</Text>
        <Text style={styles.text}>{item.quantidade}</Text>

        <Text style={styles.label}>Validade:</Text>
        <Text
          style={[
            styles.text,
            { color: isVencido ? "red" : "green" },
          ]}
        >
          {item.validade}
        </Text>
      </View>

      <View style={styles.card}>
        {loading ? (
          <Text>Carregando informações...</Text>
        ) : info ? (
          <>
            <Text style={styles.label}>Descrição:</Text>
            <Text style={styles.text}>
              {info.purpose?.[0]?.slice(0, 200)}...
            </Text>

            <Text style={styles.label}>Advertências:</Text>
            <Text style={styles.text}>
              {info.warnings?.[0]?.slice(0, 800)}...
            </Text>
          </>
        ) : (
          <Text>Informações não encontradas</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textTransform: "capitalize",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    marginTop: 5,
  },
});