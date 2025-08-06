import CalculatorButton from "@/components/CalculatorButtom";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/Colors";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-styles";
import { View } from "react-native";

const CalculatorApp = () => {

  const { formula, previousNumber, number, clean, buildNumber, toggleSign, 
    deleteLast, divideOperation, multiplyOperation, subtractOperation, addOperation,
     calculateResult } = useCalculator();


  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados */}
      <View style={{ paddingHorizontal: 30, marginBottom: 20}}>
        <ThemeText variant="h1" >{formula}</ThemeText>

        {
          formula === previousNumber? (
            <ThemeText variant="h2"> </ThemeText>
          ) : (
            <ThemeText variant="h2" >{previousNumber}</ThemeText>
          )
        }
  
      </View>
      {/* Filas de Botones */}
      <View style={globalStyles.row}>
        {/* Botones de la fila 1 */}
        <CalculatorButton label="C" color={Colors.lightGray} blackText onPress={clean} />
        <CalculatorButton label="+/-" color={Colors.lightGray} blackText onPress={toggleSign} />
        <CalculatorButton label="del" color={Colors.lightGray} blackText onPress={deleteLast} />
        <CalculatorButton label="/" color={Colors.orange} onPress={divideOperation} />
      </View>
      {/* Botones de la fila 2 */}
      <View style={globalStyles.row}>
        <CalculatorButton label="7" color={Colors.darkGray} onPress={() => buildNumber("7")} />
        <CalculatorButton label="8" color={Colors.darkGray} onPress={() => buildNumber("8")} />
        <CalculatorButton label="9" color={Colors.darkGray} onPress={() => buildNumber("9")} />
        <CalculatorButton label="*" color={Colors.orange} onPress={multiplyOperation} />
      </View>
      {/* Botones de la fila 3 */}
      <View style={globalStyles.row}>
        <CalculatorButton label="4" color={Colors.darkGray} onPress={() => buildNumber("4")} />
        <CalculatorButton label="5" color={Colors.darkGray} onPress={() => buildNumber("5")} />
        <CalculatorButton label="6" color={Colors.darkGray} onPress={() => buildNumber("6")} />
        <CalculatorButton label="-" color={Colors.orange} onPress={subtractOperation} />
      </View>
      {/* Botones de la fila 4 */}
      <View style={globalStyles.row}>
        <CalculatorButton label="1" color={Colors.darkGray} onPress={() => buildNumber("1")} />
        <CalculatorButton label="2" color={Colors.darkGray} onPress={() => buildNumber("2")} />
        <CalculatorButton label="3" color={Colors.darkGray} onPress={() => buildNumber("3")} />
        <CalculatorButton label="+" color={Colors.orange} onPress={addOperation} />
      </View>
        {/* Botones de la fila 5 */}
      <View style={globalStyles.row}>
        <CalculatorButton label="0" doubleSize color={Colors.darkGray} onPress={() => buildNumber("0")} />
        <CalculatorButton label="." color={Colors.darkGray} onPress={() => buildNumber(".")} />
        <CalculatorButton label="=" color={Colors.orange} onPress={calculateResult} />
      </View>
    </View>
  )
};

export default CalculatorApp;
