import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-100">
      <Text className="text-2xl font-bold text-blue-600">
        SK Technologies E-Commerce
      </Text>
      <Text className="text-base text-gray-500 mt-2">
        Architecture configured successfully.
      </Text>
    </View>
  );
}