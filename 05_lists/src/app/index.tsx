import StyleCard from "@/components/StyleCard";
import { menu } from "@/data";
import { Text, View, StyleSheet, ScrollView, FlatList } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Menu</Text>
      {/* <ScrollView>
        {
          menu.map(item => {
            console.log(`item: ${item.id}`)
            return <StyleCard key={item.id} imageUrl={item.image} title={item.title} description={item.description} price={item.price} />
          })
        }
      </ScrollView> */}
      {/* FlatList */}
      <FlatList
        data={menu}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          console.log(`item: ${item.id}`)
          return <StyleCard imageUrl={item.image} title={item.title} description={item.description} price={item.price} />
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10
  },
});
