import { View, Text, Image, Pressable, StyleSheet } from 'react-native'

const StyleCard = () => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1599&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }} style={styles.image} />
            <Text style={styles.title}>Burger</Text>
            <Text style={styles.description}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam officiis, officia ea blanditiis alias quae possimus minus sed deserunt consequatur.</Text>
            <Pressable>
                <View style={styles.orderBtn}>
                    <Text style={styles.orderText}>Order Now $5.99</Text>
                </View>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { padding: 10, gap: 10, elevation: 4, backgroundColor: "white" },
    image: { width: "100%", height: 200 },
    title: { fontSize: 22, fontWeight: 900 },
    description: { fontSize: 12, color: "#555" },
    orderBtn: { padding: 10, justifyContent: "center", alignItems: "center", backgroundColor: "orange", borderRadius: 12 },
    orderText: { color: "white", fontWeight: "900" }
})

export default StyleCard