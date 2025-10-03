import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { Text, TouchableOpacity, View } from "react-native"
import { styles } from "./styles"

interface IProps {
    title: string
}

export const CustomHeader = ({title}: IProps) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back-outline" size={24} color="black" />
            </TouchableOpacity>
            <Text>{title}</Text>
        </View>
    )
}