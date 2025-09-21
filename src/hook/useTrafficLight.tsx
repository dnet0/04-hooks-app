import { useEffect, useState } from 'react'

const colors = {
    red: 'bg-red-500 animate-pulse',
    yellow: 'bg-yellow-500 animate-pulse',
    green: 'bg-green-500 animate-pulse',
    blue: 'bg-blue-500 animate-pulse',

} 
export type ColorKey = keyof typeof colors;

export const useTrafficLight = () => {
   const initialNumber: number = 5;
    const [light, setLight] = useState<ColorKey>('red');
    const [countDown, setCountDown] = useState<number>(initialNumber);    
    const handleSelection = (optionColor: ColorKey) => {
        return light == optionColor ? colors[optionColor] :'bg-gray-500'
    }
    const handleClick = (optionColor: ColorKey) => {
        setLight(optionColor);
    }

    useEffect(() => {
        if(countDown === 0) return;

        const intervalId = setInterval(() => {
            setCountDown( prev => prev-1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [countDown]);

    useEffect(() => {
        if(countDown > 0) return;
        setCountDown(initialNumber);

        if(light === 'red')
            setLight('yellow');

        if(light === 'yellow')
            setLight('green');

        if(light === 'green')
            setLight('red');

        
    }, [countDown, light]);


  return {
    // Props
    light,
    countDown,
    // Computed
    porcentage: (countDown / 5) * 100,
    // Functions
    handleSelection,
    handleClick

  }
}
