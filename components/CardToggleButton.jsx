import React from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";

const CardToggleButton = ({ label, value, onValueChange }) => {
  return (
    <TouchableOpacity
      className={`p-4 mb-4 rounded-2xl shadow-lg ${value ? "bg-green-600" : "bg-gray-800"}`}
      onPress={onValueChange}
    >
      <View className="flex-row justify-between items-center">
        <Text
          className={`text-2xl font-semibold ${
            value ? "text-white" : "text-gray-400"
          }`}
        >
          {label}
        </Text>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: "#6b7280", true: "#22c55e" }}
          thumbColor={value ? "#fff" : "#f4f4f5"}
        />
      </View>
    </TouchableOpacity>
  );
};

export default CardToggleButton;
