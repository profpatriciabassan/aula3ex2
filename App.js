import { SafeAreaView, View, Text, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Título e logo fixos (fora do ScrollView) */}
      <View style={{ alignItems: 'center', padding: 20 }}>
        <Image
          source={{ uri: 'https://placekitten.com/100/100' }} // pode trocar por outra URL
          style={{ width: 80, height: 80, marginBottom: 10 }}
        />
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Tabuadas de 1 a 9</Text>
      </View>

      {/* Tabuadas roláveis */}
      <ScrollView style={{ padding: 16 }}>
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
          <Text key={n} style={{ marginBottom: 16, fontSize: 16 }}>
            {`Tabuada do ${n}\n` +
              Array.from({ length: 10 }, (_, j) => `${n} x ${j + 1} = ${n * (j + 1)}`).join('\n')}
          </Text>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
