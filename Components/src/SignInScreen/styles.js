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
    bottomContainer: {
      flex: 1,
      width: wp(90),
      height: hp(75),
      marginTop: hp(8),
      alignSelf: 'center',
    },

    textContainer: {
      alignItems: 'center',
      marginTop: hp(10),
    },
    firstHeading: {
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.large,
      color: theme.color.textBlack,
    },
    firstPara: {
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },
    textInputContainer: {
      marginTop: wp(7),
    },
    placeholderTextColor: theme.color.textBlack,
    inputsContainer: {
      color: theme.color.textBlack,
    },
    forgetView: {
      marginTop: wp(1),
      alignSelf: 'flex-end',
    },
    eyeIcon: {
      fontSize: theme.size.large,
      color: theme.color.primaryColor,
    },
    forgetText: {
      color: theme.color.primaryColor,
      fontSize: theme.size.small,
    },

    signInbutton: {
      marginTop: hp(3),
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      shadowColor: theme.color.primaryColor,
      elevation: 3,
    },
    btnText: {
      fontSize: theme.size.small,
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
    },
    googleView: {
      marginTop: wp(7),
      backgroundColor: theme.color.backgroundColor,
      width: wp(90),
      height: hp(7),
      elevation: 3,
      flexDirection: 'row',
      borderRadius: theme.radius.radius2,
      alignSelf: 'center',
      alignItems: 'center',
    },
    auhenticLogo: {
      height: hp(4),
      width: hp(4),
      marginLeft: wp(4),
    },
    googleText: {
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      marginLeft: wp(10),
    },
    footer: {
      marginTop: wp(5),
    },
    bottomText: {
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      marginBottom: wp(5),
      alignSelf: 'center',
    },
    signupButton: {
      backgroundColor: theme.color.textWhite,
      elevation: 3,
      shadowColor: theme.color.textBlack,
      marginBottom: wp(3),
      shadowRadius: 10,
      borderRadius: theme.radius.radius2,
    },
    signUpBtnText: {
      fontSize: theme.size.small,
      color: theme.color.textBlue,
      fontFamily: theme.family.semiBold,
    },
    errors: {
      color: theme.color.textRed,
      fontFamily: theme.family.regular,
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
  });
  return styles;
};

export default createStyle;
