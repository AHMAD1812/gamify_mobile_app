import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
    width: '100%',
  },
  Type_Heading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    marginTop: 20,
    fontSize: 20,
    marginBottom: 15,
  },
  bottomContainer1: {
    marginLeft: 25,
    marginRight: 20,
    height: '100%',
  },
  today_card: {
    height: 430,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: COLORS.shadow_Blue,
    height: 130,
    borderRadius: 20,
  },
  inside_Card: {
    marginLeft: 15,
    marginTop: 15,
  },
  first_Row: {flexDirection: 'row'},
  name: {
    color: COLORS.black,
    fontFamily: 'Poppins-bold',
    fontSize: 18,
  },
  Time: {
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    marginLeft: 10,
    padding: 3,
    marginTop: 3,
  },
});
export {styles};
