import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
    height: '100%',
    aspectRatio: 1 / 1.9,
  },
  bottomContainer: {
    flex: 2,
    marginLeft: wp(5),
    marginRight: wp(5),
  },
  image: {
    marginTop: wp(3),
    height: hp(25),
    width: wp(70),
    borderRadius: 30,
    alignSelf: 'center',
  },
  heading: {
    fontSize: 25,
    color: COLORS.black,
    fontFamily: 'Poppins-SemiBold',
    alignSelf: 'center',
  },
  para: {
    fontSize: hp(2),
    color: COLORS.graycolor,
    fontFamily: 'medium',
    alignSelf: 'center',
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
  otp: {
    fontSize: hp(2.5),
    fontFamily: 'Poppins-Regular',
    padding: hp(1.5),
    textAlign: 'center',
    color: COLORS.black,
  },
  resend_Btn: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  para2: {
    textAlign: 'center',
    color: COLORS.black,
    fontSize: hp(2),
    // backgroundColor: COLORS.Red,
    width: wp('90%'),
    marginTop: hp(1.5),
  },
  resend_Txt: {
    color: COLORS.Dark_Blue,
    fontSize: hp(2),
    fontFamily: 'Poppins-Bold',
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
  codeFieldRoot: {
    marginTop: hp(5),
  },
  cell: {
    width: wp(10),
    height: hp(6),
    backgroundColor: COLORS.Dark_White,
    elevation: 1,
    lineHeight: hp(5),
    fontSize: hp(3.5),
    color: COLORS.Dark_Blue,
    // borderWidth: 1,
    borderColor: COLORS.ImageBorder,
    textAlign: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  focusCell: {
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
  },
});
export {styles};
