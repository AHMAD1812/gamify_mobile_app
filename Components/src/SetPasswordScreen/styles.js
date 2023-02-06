import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../Constants/Colors';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
    },
    bottomContainer: {
      width: wp(90),
      marginTop: wp(10),
      alignSelf: 'center',
    },
    image: {
      marginTop: hp(3),
      marginBottom: wp(3),
      height: hp(25),
      width: wp(70),
      borderRadius: 30,
      alignSelf: 'center',
    },
    textInputContainer: {
      marginTop: wp(5),
      justifyContent: 'space-between',
    },
    placeholderTextColor: theme.color.textBlack,
    inputsContainer: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      width: wp(77),
    },
    eyeIcon: {
      fontSize: theme.size.large,
      color: COLORS.Dark_Blue,
    },
    signInbutton: {
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      marginBottom: wp(2),
      marginTop: hp(3),
      shadowColor: theme.color.primaryColor,
    },
    btnText: {
      fontSize: theme.size.small,
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
    },
    errors: {
      color: theme.color.textRed,
      fontSize: theme.size.small,
      marginTop: wp(1),
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
  });
  return styles;
};
export default createStyle;
