import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {ColorPropType} from 'deprecated-react-native-prop-types';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    alignItems: 'center',
    height: hp('100%'),
    width: wp('100%'),
    // aspectRatio: 1 / 1.9,
  },
  bottomContainer: {
    // marginLeft: wp(10),
    // marginRight: wp(10),
  },
  image: {
    marginTop: hp(3),
    marginBottom: wp(3),
    height: hp(25),
    width: wp(70),
    borderRadius: 30,
    alignSelf: 'center',
  },
  inputs_Container: {
    width: wp('92%'),
    marginTop: hp(1),
    borderRadius: 10,
    alignSelf: 'center',
    height: hp(7),
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
    color: COLORS.black,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textInputs: {
    width: wp('80%'),
    fontSize: hp(2),
    fontFamily: 'Poppins-Regular',
    padding: hp(1.5),
    color: COLORS.black,
  },
  eyeIcon: {
    fontSize: hp(4),
    marginRight: wp(2),
    alignSelf: 'center',
    color: COLORS.Dark_Blue,
  },
  password: {
    fontSize: hp(2.2),
    color: COLORS.Dark_Blue,
    justifyContent: 'center',
    fontFamily: 'Regular',
    padding: 12,
  },

  signin_Button: {
    width: wp('92%'),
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
  bottomView: {
    width: wp('100%'),
    justifyContent: 'center',
  },
  btnText: {
    fontSize: hp(2.5),
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Medium',
  },
});

export {styles};
