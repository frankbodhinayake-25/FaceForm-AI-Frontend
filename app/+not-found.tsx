import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-title font-manrope-medium text-text-primary">404 - Not Found</Text>
      <Link href="/" className="text-accent mt-4">Go Home</Link>
    </View>
  );
}
