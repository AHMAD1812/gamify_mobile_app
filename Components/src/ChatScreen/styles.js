import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  maincontainer: {
    height: hp('100%'),
    width: wp('100%'),
    flex: 1,
    backgroundColor: COLORS.Dark_White,
  },
  topcontainer: {
    width: wp('100%'),
    flexDirection: 'row',
    backgroundColor: COLORS.Dark_Blue,
    alignItems: 'center',
    height: hp(8),
    // justifyContent: 'center',
  },
  backArrow: {
    marginLeft: wp(5),
    fontSize: hp(4),
    color: COLORS.Dark_White,
  },
  images: {
    marginLeft: wp(1),
    height: hp(5.5),
    width: hp(5.5),
    borderRadius: 30,
  },
  topNname: {
    marginLeft: wp(5),
    fontFamily: 'Poppins-Medium',
    color: COLORS.Dark_White,
    fontSize: hp(2.5),
  },
  bottomcontainer: {
    marginLeft: wp(2),
    marginRight: wp(2),
    flex: 1,
    height: hp('100%'),
  },
  footer: {
    flexDirection: 'row',
    width: wp('90%'),
    height: hp(5),
    marginLeft: wp(2),
    marginRight: wp(5),
  },
  messageText: {
    color: COLORS.black,
    marginTop: hp(0.5),
    marginBottom: hp(0.5),
    fontSize: hp(2.2),
  },
  textView: {
    backgroundColor: COLORS.shadow_Blue,
    marginTop: hp(1),
    marginBottom: hp(1),
  },
  time: {
    textAlign: 'right',
    alignSelf: 'flex-end',
  },
  textInput: {
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
    padding: 10,
    width: wp('88%'),
  },
  sendBtn: {
    marginLeft: wp(1),
    fontSize: hp(4),
    color: COLORS.Dark_Blue,
    alignSelf: 'center',
    alignContent: 'center',
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default styles;
