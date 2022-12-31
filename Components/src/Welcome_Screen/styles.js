import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainbackground: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
    justifyContent: 'center',
    height: hp('100%'),
    width: wp('100%'),
  },
  bottomContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    height: hp('16%'),
    width: wp('82%'),
    alignSelf: 'center',
  },
  buttonView: {
    width: wp('100%'),
    fontFamily: 'Poppins-Regular',
    alignSelf: 'center',
    bottom: hp(0.5),
  },
  button: {
    width: wp('90%'),
    fontFamily: 'Poppins-Regular',
    height: hp(7),
    backgroundColor: COLORS.Dark_Blue,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 20,
    alignSelf: 'center',
    borderColor: COLORS.Dark_White,
  },
  textInput: {
    fontSize: hp(2.5),
    color: COLORS.Dark_White,
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
  },
});
export {styles};
