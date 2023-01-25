import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
    width: '100%',
    justifyContent: 'space-between',
  },
  txt: {
    color: COLORS.black,
    fontSize: 15,
    marginLeft: 20,
    marginRight: 20,
  },
  Heading: {
    color: COLORS.black,
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    alignSelf: 'center',
  },
  images: {
    height: 300,
    width: 280,
    alignSelf: 'center',
    marginTop: 10,
  },

  bottomContainer1: {
    marginLeft: 25,
    marginRight: 20,
    marginTop: 20,
    height: '100%',
  },
  bottom_Button2: {
    width: '90%',
    borderRadius: 25,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 1,
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  button_text2: {
    alignSelf: 'center',
    padding: 10,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: COLORS.white_white,
  },
});
export {styles};
