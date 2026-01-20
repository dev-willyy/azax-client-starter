import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { styles } from './search.style'
import Colors from '@/constants/Colors';

interface SearchInputProps {
  onSearch: (text: string) => void;
  onClear: () => void;
  placeholder?: string
}

export const SearchInput: React.FC<SearchInputProps> = ({ onSearch, onClear, placeholder }) => {
  const [searchText, setSearchText] = useState<string>('');

  const handleSearch = () => {
    onSearch(searchText);
  };

  const handleClear = () => {
    setSearchText('');
    onClear();
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchInputContainer}>
        <AntDesign name="search1" size={20} color="#777" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder ?? "Search..."}
          placeholderTextColor={Colors.lightBlack}
          value={searchText}
          onChangeText={(text) => setSearchText(text)}
          onSubmitEditing={handleSearch}
        />

        <TouchableOpacity onPress={handleClear} style={[styles.clearButton, searchText === '' ? { opacity: 0 } : null]}>
          <AntDesign name="closecircle" size={18} color="#777" />
        </TouchableOpacity>

      </View>
    </View >
  );
};