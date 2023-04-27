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
      width: wp(90),
      flex: 1,
      marginTop: wp(5),
      alignSelf: 'center',
    },
    firstHeading: {
      fontFamily: theme.family.medium,
      alignSelf: 'center',
      fontSize: theme.size.large,
      marginTop: hp(5),
      color: theme.color.textBlack,
    },
    firstPara: {
      fontFamily: theme.family.regular,
      alignSelf: 'center',
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },
    avatarView: {
      height: hp(14),
      width: hp(14),
      borderRadius: theme.radius.radius5,
      backgroundColor: theme.color.avatarColor,
      elevation: 3,
      alignSelf: 'center',
      alignContent: 'center',
    },

    avatarIcon: theme.color.textBlack,
    avatarImage: {
      height: hp(14),
      width: hp(14),
      borderRadius: theme.radius.radius5,
    },
    cameraView: {
      alignSelf: 'center',
      height: hp(3.5),
      width: hp(3.5),
      borderRadius: theme.radius.radius4,
      backgroundColor: theme.color.primaryColor,
    },
    cameraIcon: {
      fontSize: hp(2),
    },
    imageError: {
      textAlign: 'center',
    },
    textInputContainer: {
      marginTop: wp(5),
    },
    inputsContainer: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
    },
    placeholderTextColor: theme.color.textBlack,
    btnText: {
      fontSize: theme.size.small,
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
    },
    signInbutton: {
      marginTop: hp(4),
      elevation: 3,
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      shadowColor: theme.color.primaryColor,
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
    bottomText: {
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      marginTop: hp(7),
      marginBottom: wp(5),
      alignSelf: 'center',
    },

    signupButton: {
      backgroundColor: theme.color.textWhite,
      elevation: 3,
      shadowRadius: 10,
      marginBottom: wp(3),
      borderRadius: theme.radius.radius2,
    },
    signUpBtnText: {
      fontSize: theme.size.small,
      color: theme.color.textBlue,
      fontFamily: theme.family.semiBold,
    },
    footer: {
      marginTop: hp(10),
    },
    eyeIcon: {
      fontSize: theme.size.large,
      color: theme.color.textBlue,
    },
    errors: {
      color: theme.color.textRed,
      fontFamily: theme.family.regular,
    },
  });
  return styles;
};

export default createStyle;
