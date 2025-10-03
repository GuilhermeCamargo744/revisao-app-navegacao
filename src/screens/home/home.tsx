import { router } from 'expo-router'
import { Button, Text, View } from 'react-native'

export const Home = () => {
    return (
      <View>
            <Text>Olá mundo</Text>
            <Button
              title='Ir para tela detalhes'
              onPress={() => router.navigate('/(tabs)/explore')}
            />
      </View>  
    )
}