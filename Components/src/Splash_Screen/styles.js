import {COLORS} from '../../Constants/Colors';
import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  MainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageContainer: {
    flex: 1,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  },
  loader: {
    // marginTop: hp(10),
    bottom: hp(10),
  },
  image: {
    height: hp('16%'),
    width: wp('82%'),
  },
});
export {styles};
