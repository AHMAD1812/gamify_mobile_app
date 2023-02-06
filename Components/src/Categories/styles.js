import {StyleSheet} from 'react-native';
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
    firstHeading: {
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.large,
      alignSelf: 'center',
      color: theme.color.textBlack,
      marginTop: hp(4),
    },
    topButton: {
      backgroundColor: theme.color.backgroundColor,
      width: wp(40),
      borderWidth: 1,
      marginVertical: wp(3),
      marginHorizontal: wp(2),
      padding: 10,
      borderRadius: theme.radius.radius2,
      borderColor: theme.color.textBlue,
      shadowColor: theme.color.textBlack,
      elevation: 3,
      shadowRadius: theme.radius.radius2,
    },
    image: {
      height: hp(8),
      width: wp(20),
      borderRadius: theme.radius.radius2,
      alignSelf: 'center',
    },
    text: {
      color: theme.color.textBlack,
      marginTop: hp(2),
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      textAlign: 'center',
      marginBottom: hp(1),
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
  });
  return styles;
};

export default createStyle;
