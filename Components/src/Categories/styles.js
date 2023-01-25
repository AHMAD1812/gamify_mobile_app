import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: theme.color.backgroundColor,
    },

    first_Heading: {
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.large,
      alignSelf: 'center',
      color: COLORS.black,
      marginTop: hp(4),
    },
    topRow: {
      marginHorizontal: wp(5),
      marginTop: hp(5),
    },
    top_Button: {
      backgroundColor: COLORS.Dark_White,
      width: wp(40),
      borderWidth: 2,
      marginVertical: hp(2),
      marginHorizontal: hp(1),
      padding: 10,
      borderRadius: 20,
      borderColor: COLORS.Dark_Blue,
      shadowColor: COLORS.black,
      elevation: 3,
      shadowOpacity: 5,
      shadowRadius: 20,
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
  return styles;
};

export default createStyle;
