import React, { useEffect } from "react";

enum Operation {
  ADD = '+',
  SUBTRACT = '-',
  MULTIPLY = '*',
  DIVIDE = '/',
}

export const useCalculator = () => {
    const [formula, setFormula] = React.useState<string>('0');
    const [number, setNumber] = React.useState<string>('0');
    const [previousNumber, setPreviousNumber] = React.useState<string>('0');
    const lastOperation = React.useRef<Operation | null>(null);

    useEffect(() => {
        // Actualizar la fórmula cada vez que el número cambie
        if(lastOperation.current) {
          const firstFormulaPart = formula.split(' ').at(0)
          setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        } else {
          setFormula(number);
        }

    }, [number]);


    useEffect(() => {
        // calcular subtotal
        // setPreviousNumber

       const subResult = calculateSubResult();
       setPreviousNumber(`${subResult}`);

    }, [formula]);

    const clean = () => {
      setFormula('0');
      setNumber('0');
      setPreviousNumber('0');
      lastOperation.current = null;
    }

    const toggleSign = () => {
      if (number.startsWith('-')) {
        setNumber(number.slice(1));
      } else {
        setNumber('-' + number);
      }
    }

    const deleteLast = () => {
      if (number.length <= 1 || number.length === 2 && number.startsWith('-')) {
        setNumber('0');
      } else {
        setNumber(number.slice(0, -1));
      }

    }

    const setLastNumber = () => {
      calculateResult();
      //calcular el número anterior
      if(number.endsWith('.')) {
        setPreviousNumber(number.slice(0, -1));
      } 
      setPreviousNumber(number);
      setNumber('0');
     
    }

    const divideOperation = () => {
      setLastNumber();
      lastOperation.current = Operation.DIVIDE;


    }

    const multiplyOperation = () => {
      setLastNumber();
      lastOperation.current = Operation.MULTIPLY;


    }

    const subtractOperation = () => {
      setLastNumber();
      lastOperation.current = Operation.SUBTRACT;


    }   

    const addOperation = () => {
      setLastNumber();
      lastOperation.current = Operation.ADD;


    }   

    const calculateSubResult = () => {
      const[firstValue, operation, secondValue]=formula.split(' ');

      const num1 = Number(firstValue);
      const num2 = Number(secondValue);

      if(isNaN(num2)) return num1;

      console.log("Calculating sub result with: ", num1, operation, num2);

      switch (operation) {
        case Operation.ADD:
          return num1 + num2;
        case Operation.SUBTRACT:
          return num1 - num2;
        case Operation.MULTIPLY:
          return num1 * num2;
        case Operation.DIVIDE:
          if (num2 === 0) {
            alert("Cannot divide by zero");
            return;
          }
          return num1 / num2;
        default:
          throw new Error(`Operation ${operation} not implemented`);
      }

    }

    const calculateResult = () => {
      const subResult = calculateSubResult(); 
      setFormula(`${subResult}`);

      lastOperation.current = null;
      setPreviousNumber('0');
    }

    const buildNumber = (numberString: string) => {
      //verificar si ya existe el . decimal
      if (numberString === '.' && number.includes('.')) { return; }

      //si el número es 0 y no es un punto, reiniciar el número
      if(number.startsWith('0') || number.startsWith('-0')) {
       if(numberString === '.') {
         return setNumber(number + numberString);
       }
       //si el número es 0 y no hay punto, reiniciar el número
       if(numberString === '0' && !number.includes('.')) {
        return ;
       }else if(numberString === '0' && number.includes('.')) {
         //si el número es 0 y hay punto, reiniciar el número 
          return setNumber(number + numberString);
       }  

       //evaluar si es diferente de cero, no hay punto y es el primer numero
       if(numberString !== '0' && !number.includes('.')) {
         return setNumber(numberString);
       }

       //evitar el 00000.000

       if(numberString === '0' && !number.includes('.') ) {
         return;
       }

      }
      setNumber(number + numberString);

      console.log("Building number with: ", numberString);
    }

    return {
     //properties
        formula,
        number,
        previousNumber,
      //methods
        buildNumber,
        clean,
        toggleSign,
        deleteLast,
        divideOperation,
        multiplyOperation,
        subtractOperation,
        addOperation,
        calculateSubResult,
        calculateResult,
    };


}