import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../Constants/Colors';

const styles = StyleSheet.create({
  mainContainer: {
    height: hp('100%'),
    width: wp('100%'),
    flex: 1,
    backgroundColor: COLORS.Dark_White,
  },
  bottomContainer: {
    flex: 1,
    marginLeft: wp(6),
    marginRight: wp(6),
  },
  text_Container: {
    alignItems: 'center',
  },
  first_Heading: {
    fontFamily: 'bold',
    fontSize: hp(4),
    marginTop: 60,
    color: COLORS.black,
  },
  first_Para: {
    fontFamily: 'Poppins-Regular',
    fontSize: hp(2),
    color: COLORS.black,
  },
  inputs_Container: {
    marginTop: hp(1),
    borderRadius: 10,
    justifyContent: 'center',
    height: hp(7),
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
    color: COLORS.black,
  },
  btnText: {
    fontSize: hp(2),
    fontFamily: 'Poppins-Regular',
    padding: hp(1.5),
    color: COLORS.black,
  },
  forget_Pass: {
    marginTop: hp(1),
    alignSelf: 'flex-end',
  },
  button: {
    width: wp('90%'),
    height: hp(7),
    marginTop: hp(3),
    fontFamily: 'Poppins-Medium',
    backgroundColor: COLORS.Dark_Blue,
    padding: hp(1),
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    justifyContent: 'center',
  },
  textInput: {
    fontSize: hp(2.5),
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Medium',
  },

  footer: {
    width: wp('100%'),
    fontFamily: 'Poppins-Regular',
    alignSelf: 'center',
    bottom: hp(0.5),
  },
  bottom_Text: {
    textAlign: 'center',
    fontSize: hp(2.5),
    marginBottom: 20,
    color: COLORS.black,
  },
  signup_Button: {
    width: wp(90),
    fontFamily: 'Poppins-Medium',
    height: hp(7),
    backgroundColor: COLORS.Dark_Off_White,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 20,
    justifyContent: 'center',
    borderColor: COLORS.Dark_Off_White,
  },
  textInputs: {
    fontSize: hp(2.5),
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
});
export {styles};
