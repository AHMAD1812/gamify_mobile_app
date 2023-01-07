import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    height: hp('100%'),
    width: wp('100%'),
    backgroundColor: COLORS.Dark_White,
  },
  topView: {
    width: wp('100%'),
    height: hp(23),
    backgroundColor: COLORS.Dark_Blue,
    borderBottomEndRadius: 30,
    borderBottomStartRadius: 30,
  },
  title: {
    fontSize: hp(2.5),
    marginLeft: wp(5),
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Bold',
    marginTop: hp(2),
  },
  bottomContainer: {
    backgroundColor: COLORS.Dark_White,
    width: wp('84%'),
    alignSelf: 'center',
    marginTop: hp(-15),
    borderRadius: 30,
    shadowColor: COLORS.black,
    shadowOpacity: 0.2,
    elevation: 5,
  },
  profileView: {
    marginLeft: wp(5),
    marginRight: wp(5),
    marginTop: hp(1),
  },

  firstRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dp: {
    borderRadius: 20,
    width: hp(8),
    height: hp(8),
  },
  nameView: {
    width: wp('50%'),
    alignItems: 'center',
  },
  name: {
    fontSize: hp(2.2),
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
  },
  position: {
    fontSize: hp(2),
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
  },

  editIcon: {
    color: COLORS.Dark_Blue,
    fontSize: hp(3),
    alignSelf: 'center',
  },

  bottomButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
    marginBottom: hp(2),
  },
  bottomButton1: {
    width: wp(35),
    backgroundColor: COLORS.light_Blue,
    color: COLORS.Dark_Blue,
    alignContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
  },
  bottomButton2: {
    width: wp(35),
    borderRadius: 20,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 1,
  },
  buttontext1: {
    alignSelf: 'center',
    fontSize: 15,
    fontFamily: 'Poppins-Bold',
    color: COLORS.black,
  },
  buttontext2: {
    alignSelf: 'center',
    fontSize: 15,
    fontFamily: 'Poppins-Bold',
    color: COLORS.white_white,
  },
  bottomCardContainer: {
    height: hp(8),
    flexDirection: 'row',
    backgroundColor: COLORS.Dark_White,
    shadowColor: COLORS.black,
    elevation: 3,
    shadowOpacity: 5,
    shadowRadius: 20,
    borderRadius: 20,
    marginTop: hp(2),
  },
  bottomCardText: {
    width: wp('63%'),
    marginLeft: wp(2),
    alignSelf: 'center',
  },
  bottomCardDeleteText1: {
    fontFamily: 'Poppins-Medium',
    fontSize: hp(2),
    color: COLORS.Red,
  },
  bottomCardPersonIcon: {
    color: COLORS.Dark_Blue,
    fontSize: hp(3),
    alignSelf: 'center',
  },
  bottomCardperson: {
    height: hp(6),
    width: wp(13),
    marginLeft: 10,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
    borderRadius: 15,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  bottomCardDeleteperson: {
    height: hp(6),
    width: wp(13),
    marginLeft: 10,
    borderColor: COLORS.Red,
    borderWidth: 1,
    borderRadius: 15,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  bottomCardText1: {
    fontFamily: 'Poppins-Medium',
    fontSize: hp(2),
    color: COLORS.black,
  },
  bottomCardIcon: {
    fontSize: hp(3.5),
    alignSelf: 'center',
    color: COLORS.Dark_Blue,
  },
  bottomCardDeleteIcon: {
    color: COLORS.Red,
    fontSize: hp(3),
    alignSelf: 'center',
  },
  bottomCardDeleteIcon2: {
    color: COLORS.Red,
    fontSize: hp(3.5),
    alignSelf: 'center',
  },
  lastContainer: {
    marginLeft: 20,
    marginRight: 20,
  },
  footerView: {
    marginTop: hp(13),
  },
});
export {styles};
