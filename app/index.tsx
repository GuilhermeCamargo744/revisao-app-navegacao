
import { CustomHeader } from '@/src/components/custom-header/custom-header';
import { Stack } from 'expo-router';
import { Home } from '../src/screens/home/home';

export default function HomeScreen () {
    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Tela Home',
                    header: () => {
                        return (
                            <CustomHeader title="Home"/>
                        )
                    }
                }}   
            />
            <Home/>
        </>
    )
}