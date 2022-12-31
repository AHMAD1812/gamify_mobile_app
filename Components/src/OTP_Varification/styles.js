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
    height: hp(25),
    width: hp(25),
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
    color: COLORS.black,
    fontSize: hp(1.9),
    marginTop: hp(1.5),
  },
  resend_Txt: {
    color: COLORS.Dark_Blue,
    fontSize: hp(2),
    fontFamily: 'Poppins-Bold',
  },

  button: {
    width: '55%',
    height: hp(7),
    backgroundColor: COLORS.shadow_Blue,
    alignSelf: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    marginTop: hp(3.5),
  },
  textInput: {
    fontSize: hp(2.4),
    textAlign: 'center',
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
  },
});
export {styles};
