import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    height: hp('100%'),
    backgroundColor: COLORS.Dark_White,
  },
  bottomContainer: {
    width: wp('100%'),
    marginBottom: hp(2),
  },
  first_Heading: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: hp(3),
    alignSelf: 'center',
    color: COLORS.black,
    marginTop: hp(4),
  },
  top_Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 20,
    marginHorizontal: wp(5),
    marginTop: hp(5),
  },
  top_Button: {
    width: wp(40),
    fontFamily: 'Poppins-Regular',
    borderWidth: 2,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 25,
    backgroundColor: COLORS.Dark_White,
    borderColor: COLORS.Dark_Blue,
  },
  image: {
    height: hp(8),
    width: wp(20),
    borderRadius: 20,
    alignSelf: 'center',
  },
  text: {
    color: COLORS.black,
    marginTop: hp(2),
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: hp(1),
  },
});
export {styles};
