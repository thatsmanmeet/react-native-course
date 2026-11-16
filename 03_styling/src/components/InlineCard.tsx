import { View, Text, Image, Pressable } from 'react-native'
import React from 'react'

const InlineCard = () => {
    return (
        <View style={{ padding: 10, gap: 10, elevation: 4, backgroundColor: "white" }}>
            <Image source={{ uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1599&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }} style={{ width: "100%", height: 200 }} />
            <Text style={{ fontSize: 22, fontWeight: 900 }}>Burger</Text>
            <Text style={{ fontSize: 12, color: "#555" }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam officiis, officia ea blanditiis alias quae possimus minus sed deserunt consequatur.</Text>
            <Pressable>
                <View style={{ padding: 10, justifyContent: "center", alignItems: "center", backgroundColor: "orange", borderRadius: 12 }}>
                    <Text style={{ color: "white", fontWeight: "900" }}>Order Now $5.99</Text>
                </View>
            </Pressable>
        </View>
    )
}

export default InlineCard