import {COLORS} from '../../Constants/Colors';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  MainContainer: {
    backgroundColor: COLORS.Dark_Blue,
    height: '100%',
    width: '100%',
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    // alignSelf: 'center',
  },
  bottomContainer: {
    backgroundColor: COLORS.Dark_Blue,
    height: '100%',
    width: '90%',
    marginLeft: 20,
    marginRight: 20,
    justifyContent: 'space-between',
  },
  image: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  cancel_Icon: {
    color: COLORS.white_white,
    fontSize: 40,
    marginTop: 30,
    width: 40,
    borderRadius: 10,
    backgroundColor: COLORS.light_Blue,
    opacity: 0.6,
  },
  texts: {
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },

  discount_Heading: {
    color: COLORS.Orangecolor,
    fontFamily: 'Poppins-Bold',
    fontSize: 25,
  },
  discount_Heading2: {
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
  },
  discount_Text: {
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
  },
  signup_Button: {
    width: '90%',
    fontFamily: 'Poppins-Medium',
    height: 55,
    backgroundColor: COLORS.Dark_White,
    padding: 10,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 2,
    borderRadius: 20,
    borderColor: COLORS.Dark_White,
    marginBottom: 15,
  },

  textInputs: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
});
export {styles};
