
import { Text, View } from "react-native";
import { Link } from 'expo-router';



export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: "white", justifyContent: "center", alignItems: "center" }}>
      <Text>hello world</Text>
      <Link href="/compass">Compass</Link>
    </View>
  );
}
