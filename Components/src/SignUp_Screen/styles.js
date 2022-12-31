import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    height: hp('95%'),
    width: wp('100%'),
    flex: 1,
  },
  bottomContainer: {
    marginLeft: wp(5),
    flex: 1,
    height: hp(20),
    marginRight: wp(5),
  },
  text_Container: {
    alignItems: 'center',
  },

  first_Heading: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: hp(3),
    marginTop: 10,
    color: COLORS.black,
  },
  first_Para: {
    fontFamily: 'Poppins-Regular',
    fontSize: hp(2),
    color: COLORS.black,
  },
  top_Buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('75%'),
    alignSelf: 'center',
    height: hp(10),
    borderRadius: 20,
    marginTop: hp(3),
  },
  top_First_Button: {
    width: wp(35),
    fontFamily: 'Poppins-Regular',
    borderWidth: 2,
    // padding: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 20,
    height: hp(13),
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Light_White,
  },
  text: {
    color: COLORS.Dark_White,
    fontSize: hp(3),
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
    backgroundColor: COLORS.Light_White,
    padding: 10,
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 20,
    borderColor: COLORS.Light_White,
    bottom: 20,
  },
  textInputs: {
    fontSize: hp(2.5),
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
  footer: {
    justifyContent: 'flex-end',
    flexDirection: 'column',
    flex: 1,
    bottom: 5,
  },
});
export {styles};
