import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: hp('100%'),
    width: wp('100%'),
  },
  FirstContainer: {
    backgroundColor: COLORS.Dark_Blue,
    height: hp(15),
  },
  bottomContainer: {
    backgroundColor: COLORS.Dark_White,
    marginTop: hp(-5),
    height: hp('100%'),
    flex: 1,
    borderTopEndRadius: 50,
    borderTopStartRadius: 50,
  },
  bottomContainer2: {
    marginLeft: wp(4),
    marginRight: wp(4),
  },
  First_Row: {
    flexDirection: 'row',
    marginTop: wp(2),
    alignItems: 'center',
    width: wp('92%'),
    justifyContent: 'space-between',
  },
  FirstHeading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: wp(7),
  },
  close_Icon: {
    color: COLORS.black,
    fontSize: wp(7),
  },
  Type_Heading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Medium',
    fontSize: wp(6),
    marginTop: wp(5),
  },
  btn_Row: {
    flexDirection: 'row',
    width: wp('92%'),
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  btn1: {
    height: hp(6.5),
    width: wp('30%'),
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
    justifyContent: 'center',
  },
  btn2: {
    height: hp(6.5),
    width: wp('30%'),
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
    justifyContent: 'center',
  },
  btn3: {
    height: hp(6.5),
    width: wp('30%'),
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
    justifyContent: 'center',
  },
  btn_txt: {
    fontSize: wp(6),
    alignSelf: 'center',
    color: COLORS.Dark_White,
  },
  Card: {
    borderRadius: 20,
    backgroundColor: COLORS.Dark_White,
    width: wp('92%'),
    shadowColor: COLORS.black,
    elevation: 5,
    height: hp(7),
    alignItems: 'center',
    marginTop: wp(2),
    flexDirection: 'row',
  },

  checkbox_Txt: {
    color: COLORS.black,
    fontSize: wp(5),
    alignItems: 'center',
    marginLeft: wp(2),
  },

  bottom_Button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('90%'),
    alignSelf: 'center',
  },
  bottom_Button1: {
    width: wp('40%'),
    backgroundColor: COLORS.Dark_White,
    justifyContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
  },
  bottom_Button2: {
    width: wp('40%'),
    borderRadius: 20,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 1,
  },
  button_text1: {
    textAlign: 'center',
    padding: wp(2),
    fontSize: wp(5),
    fontFamily: 'Poppins-Medium',
    color: COLORS.Dark_Blue,
  },
  button_text2: {
    textAlign: 'center',
    padding: wp(2),
    fontSize: wp(5),
    fontFamily: 'Poppins-Medium',
    color: COLORS.Dark_White,
  },
});
export {styles};
