import React from 'react';
import { TouchableOpacity } from 'react-native';

const IconContainer = ({ backgroundColor, onPress, Icon, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        ...style,
        backgroundColor: '#777AF3',
        borderRadius: 10,
        height: 40,
        width: 40,
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Icon />
    </TouchableOpacity>
  );
};
export default IconContainer;
