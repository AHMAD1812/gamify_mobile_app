import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
    height: hp('100%'),
    width: wp('100%'),
  },
  bottomContainer: {
    marginLeft: wp(3),
    marginRight: wp(3),
    marginTop: hp(5),
    backgroundColor: COLORS.Dark_White,
  },
  images: {
    alignSelf: 'center',
    width: wp(25),
    height: wp(25),
    borderRadius: 20,
  },
  cameraCard: {
    backgroundColor: COLORS.Dark_Blue,
    marginLeft: wp(20),
    marginTop: hp(-4),
    height: hp(5),
    width: hp(5),
    borderRadius: 10,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  camera: {
    fontSize: hp(3),
    color: COLORS.Dark_White,
    alignSelf: 'center',
  },
  headingView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: hp(2),
  },
  heading: {
    fontFamily: 'Poppins-Medium',
    color: COLORS.Dark_Blue,
    fontSize: hp(2.3),
    marginTop: hp(3),
  },
  bottomCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: hp(8),
    alignContent: 'center',
    alignItems: 'center',
    marginTop: hp(1),
    backgroundColor: COLORS.Dark_White,
    shadowColor: COLORS.black,
    elevation: 3,
    shadowOpacity: 5,
    shadowRadius: 20,
    borderRadius: 20,
  },
  bottomCardPersonIcon: {
    color: COLORS.Dark_White,
    fontSize: hp(3),
    marginTop: 10,
    alignSelf: 'center',
  },
  bottomCardperson: {
    height: hp(6),
    width: wp(12),
    marginLeft: wp(3),
    borderRadius: 15,
    backgroundColor: COLORS.Dark_Blue,
  },
  bottomCardText1: {
    fontFamily: 'Poppins-Medium',
    fontSize: hp(2),
    color: COLORS.black,
  },
  bottomCardIcon: {
    fontSize: hp(3),
    alignSelf: 'center',
    justifyContent: 'flex-end',
    color: COLORS.Dark_Blue,
    marginRight: wp(1),
  },
  bottomContextContainer: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 10,
  },
  bottomCardText: {
    width: wp('75%'),
  },
  bottomCardTextToggle: {
    width: wp('60%'),
    marginLeft: wp(1),
  },
});
export {styles};
