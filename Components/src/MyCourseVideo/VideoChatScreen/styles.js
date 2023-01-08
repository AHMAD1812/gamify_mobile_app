import {StyleSheet, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    height: hp('100%'),
    flex: 1,
  },
  container: {
    width: wp('90%'),
    height: hp(10),
    alignSelf: 'center',
    marginTop: wp(2),
    borderRadius: 20,
    backgroundColor: COLORS.Dark_White,
    shadowColor: COLORS.black,
    marginBottom: wp(1),
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  topContainer: {
    height: hp(10),
    backgroundColor: COLORS.Dark_White,
    borderBottomEndRadius: 30,
    borderBottomStartRadius: 30,
    justifyContent: 'center',
  },
  topHeading: {
    fontSize: wp(7),
    color: COLORS.black,
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
  dp: {
    height: wp(14),
    width: wp(14),
    marginLeft: wp(1),
    borderRadius: 30,
  },
  textContainer: {
    width: wp('57%'),
    marginLeft: wp(1),
  },
  Name: {
    fontSize: wp(4),
    color: COLORS.black,
    fontFamily: 'Poppins-Medium',
  },
  status: {
    marginTop: wp(0.5),
    fontSize: wp(3.5),
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
  },
  timeView: {
    padding: 5,
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  time: {
    alignSelf: 'flex-end',
    fontSize: wp(2.5),
  },
});
export {styles};
