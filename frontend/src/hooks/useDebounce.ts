import { useState, useEffect } from "react";

export function useDebounce(value: string) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [value]);

  return debouncedValue;
}

//Another approach -- all to be done in page where we need this

// import { useState } from 'react';
// import useDebounce from 'react-debounced';
// react-debounced is a npm package

// export default function App() {
//   const debounce = useDebounce(2000);
//   const [searchVal, setSearchVal] = useState('');
//   const [debounceVal, setDebounceVal] = useState('');

//   const handleChange = (e) => {
//     const inputValue = e.target.value;
//     setSearchVal(inputValue);

//     debounce(() => {
//       console.log('Debounced:', inputValue);
//       setDebounceVal(inputValue);
//     });
//   };
