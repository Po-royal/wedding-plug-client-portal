// src/components/common/SearchBar/SearchBar.tsx

import './search.css';

interface Props {
  placeholder?: string;
}

const SearchBar = ({
  placeholder = 'Search',
}: Props) => {
  return (
    <input
      className="wp-search-bar"
      placeholder={placeholder}
    />
  );
};

export default SearchBar;