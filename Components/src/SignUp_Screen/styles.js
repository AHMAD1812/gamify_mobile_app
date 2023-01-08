import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    height: hp('100%'),
    width: wp('100%'),
    flex: 1,
  },

  text_Container: {
    alignItems: 'center',
  },

  first_Heading: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: hp(3),
    marginTop: hp(5),
    color: COLORS.black,
  },
  first_Para: {
    fontFamily: 'Poppins-Regular',
    fontSize: hp(2),
    color: COLORS.black,
  },

  inputs_Container: {
    marginTop: hp(2),
    borderRadius: 10,
    marginLeft: wp(5),
    width: wp('90%'),
    height: hp(7),
    borderColor: COLORS.Dark_Blue,
    justifyContent: 'center',
    borderWidth: 1,
  },
  inputText: {
    fontSize: hp(2),
    fontFamily: 'Poppins-Regular',
    padding: hp(1.5),
    color: COLORS.black,
  },
  button: {
    width: wp('90%'),
    fontFamily: 'Poppins-Medium',
    backgroundColor: COLORS.Dark_Blue,
    padding: 10,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 2,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    marginTop: hp(4),
  },
  textInput: {
    fontSize: hp(2.5),
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Medium',
  },
  bottom_Text: {
    marginBottom: hp(4),
    textAlign: 'center',
    fontSize: hp(2.5),
    color: COLORS.black,
  },
  signin_Button: {
    width: wp('90%'),
    fontFamily: 'Poppins-Medium',
    backgroundColor: COLORS.Dark_Off_White,
    padding: 10,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 20,
    borderColor: COLORS.Dark_Off_White,
  },
  textInputs: {
    fontSize: hp(2.5),
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
  footer: {
    justifyContent: 'flex-end',
    flex: 1,
    bottom: 5,
  },
});
export {styles};
