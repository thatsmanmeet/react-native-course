import { View, Text, Image, Pressable, StyleSheet } from 'react-native'

const StyleCard = ({ imageUrl, title, description, price }: { imageUrl: string, title: string, description: string, price: number }) => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
            <Pressable>
                <View style={styles.orderBtn}>
                    <Text style={styles.orderText}>Order Now ${price}</Text>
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