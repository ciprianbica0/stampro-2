import React from 'react';
import { View } from 'react-native';
import tw from 'twrnc';

type ProgressBarProps = { percent: number };
export const ProgressBar: React.FC<ProgressBarProps> = ({ percent }) => {
  const capped = Math.max(0, Math.min(100, percent));
  return (
    <View style={tw`h-3 w-full bg-gray-200 rounded-full overflow-hidden`}> 
      <View style={[tw`h-3 bg-green-400`, { width: `${capped}%` }]} />
    </View>
  );
};

export default ProgressBar;
