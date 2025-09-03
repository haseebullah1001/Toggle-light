import React, { useState } from "react";
import { ImageBackground, SafeAreaView, ScrollView, Text } from "react-native";
import CardToggleButton from "../components/CardToggleButton";
import "../global.css";

const Layout = () => {
  const [lights, setLights] = useState([
    { id: 1, label: "Light 1", isOn: false },
    { id: 2, label: "Light 2", isOn: false },
    { id: 3, label: "Light 3", isOn: false },
    { id: 4, label: "Light 4", isOn: false },
    { id: 5, label: "Light 5", isOn: false },
  ]);

  const toggleLight = (id) => {
    setLights((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isOn: !l.isOn } : l))
    );
  };
  return (
    <ImageBackground
      source={require("../assets/images/img1.jpg")}
      className="flex-1"
      resizeMode="cover"
    >
      <SafeAreaView
        className="flex-1 p-4 "
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-[#B66AFF] text-4xl font-bold text-center mt-10 mb-10">
          Toggle Lights
        </Text>

        <ScrollView>
          {lights.map((light) => (
            <CardToggleButton
              key={light.id}
              label={light.label}
              value={light.isOn}
              onValueChange={() => toggleLight(light.id)}
            />
          ))}
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default Layout;
