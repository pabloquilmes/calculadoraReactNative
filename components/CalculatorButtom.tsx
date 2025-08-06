import { Colors } from "@/constants/Colors";
import { globalStyles } from "@/styles/global-styles";
import * as Haptics from 'expo-haptics';
import { Pressable, Text } from "react-native";
interface props {
  label: string;
  color: string;
  blackText?: boolean
  doubleSize?: boolean;
  onPress?: () => void;
}
const CalculatorButton = ({ label, color=Colors.darkGray, blackText, doubleSize, onPress }: props) => {
  return (
    <Pressable style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor:color,
        opacity: pressed ? 0.8 : 1,
        width: doubleSize ? 180 : 80,
    })}
    onPress={()=>{
      if (onPress) {
        onPress();
      }
      Haptics.selectionAsync();
    }}>
      <Text style={{...globalStyles.buttonText, color: blackText ? 'black' : 'white'}}>{label}</Text>
    </Pressable>
  );

};

export default CalculatorButton;
