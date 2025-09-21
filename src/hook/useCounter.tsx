import React, { useState } from 'react'

export const useCounter = (initialValue: number = 1) => {
    const [counter, setCounter] = useState<number>(initialValue);
    
    const handleIncrease = ()=> { 
        setCounter(counter + 1);
    }
    const handleDecrease = ()=> { 
        setCounter(counter - 1);
    }

  return {
    counter,
    handleIncrease,
    handleDecrease
  }
}
