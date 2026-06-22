import { Pressable, StyleSheet, Text } from 'react-native';

interface propsFAB{
    label:string;
    onPress?:()=>void;
    position?:'left' | 'right';
  }

const FAB = ({
  label,
  onPress,
  position='right'
}:propsFAB) => {
  return (
    <Pressable 
    style={({pressed}) =>[
      styles.floatingButton,
      position==='right' ? styles.positionRight :styles.positionLeft,
      pressed ? { opacity: 0.7 } : { opacity: 1 },
    ]}
    onPress={onPress}
    >
       <Text style={{color:'white', justifyContent:'center'}}>{label}</Text>
    </Pressable>
  )
}
export default FAB

const styles=StyleSheet.create({
  floatingButton:{
    position: 'absolute',
    bottom: 20,
    backgroundColor: '#65558F',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    elevation: 3,
    shadowRadius: 4,
  },
  positionRight:{
    right:20,
  },
  positionLeft:{
    left:20,
  },
})

