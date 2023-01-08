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
    marginLeft: wp(5),
    marginRight: wp(5),
    marginTop: hp(10),
  },
  image: {
    height: hp(25),
    width: wp(70),
    borderRadius: 30,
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
  email: {
    fontSize: hp(2),
    fontFamily: 'Poppins-Regular',
    padding: hp(1.5),
    color: COLORS.black,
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
    justifyContent: 'center',
    borderColor: COLORS.Dark_Blue,
  },
  textInput: {
    fontSize: hp(2.5),
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Medium',
  },
});
export {styles};
