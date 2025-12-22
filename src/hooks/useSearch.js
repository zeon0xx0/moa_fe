import { useState } from 'react';

function useSearch(onSearch, debounceTime = 0) {
  const [keyword, setKeyword] = useState('');
  let debounceTimer = null;

  const handleChange = e => {
    const value = e.target.value;
    setKeyword(value);

    if (debounceTime > 0) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        onSearch(value);
      }, debounceTime);
    }
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      onSearch(keyword);
    }
  };

  const handleClickSearch = () => {
    onSearch(keyword);
  };

  return {
    keyword,
    handleChange,
    handleKeyDown,
    handleClickSearch,
  };
}

export default useSearch;
