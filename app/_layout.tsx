
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import React from "react";
import { Text } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Pacifico: require("../assets/fonts/Pacifico-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return <Text>Loading...</Text>;
  }

  return (
    <React.Fragment>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: "#1F1E29" },
        }}
      />
    </React.Fragment>
  );
}
