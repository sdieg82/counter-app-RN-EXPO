import { StyleSheet } from 'react-native';

import FAB from '@/components/FAB';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useState } from 'react';

// function getDevMenuHint() {
//   if (Platform.OS === 'web') {
//     return <ThemedText type="small">use browser devtools</ThemedText>;
//   }
//   if (Device.isDevice) {
//     return (
//       <ThemedText type="small">
//         shake device or press <ThemedText type="code">m</ThemedText> in terminal
//       </ThemedText>
//     );
//   }
//   const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
//   return (
//     <ThemedText type="small">
//       press <ThemedText type="code">{shortcut}</ThemedText>
//     </ThemedText>
//   );
// }


export default function HomeScreen() {
  const [counter, setCounter] = useState(0)


  return (
    <ThemedView style={styles.container}>
      <ThemedText type='title'>
        {counter}
      </ThemedText>

      <FAB
        label='+1'
        onPress={() => setCounter(counter + 1)}
        position='right'
        >
      </FAB>
      <FAB
        label='-1'
        onPress={() => setCounter(counter - 1)}
        position='left'
        >
      </FAB>
    </ThemedView>
       
  );
}
const styles = StyleSheet.create({
  container: {
    // flex:1,
    flex:1,
    justifyContent:'center',
    alignItems:'center',
        backgroundColor: '#fff',
    
    // justifyContent: 'space-between',
    // // flexDirection: 'row',
    // flexDirection:'column'
  },
  safeArea: {
    // flex: 1,
    // paddingHorizontal: Spacing.four,

    // gap: Spacing.three,
    // paddingBottom: BottomTabInset + Spacing.three,
    // maxWidth: MaxContentWidth,
  },
  heroSection: {
    
    
  },
  title: {
      fontSize: 120,
    fontWeight: '100',
  },
  code: {
    // textTransform: 'uppercase',
  },
  stepContainer: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // gap: Spacing.three,
    // alignSelf: 'stretch',
    // paddingHorizontal: Spacing.three,
    // paddingVertical: Spacing.four,
    // borderRadius: Spacing.four,
  },
  button: {
    // borderRadius: 5,
    // backgroundColor: 'blue',
    // padding: 10,
    // alignItems: 'center',
  }
});
