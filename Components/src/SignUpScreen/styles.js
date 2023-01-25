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
      height: hp(75),
      alignSelf: 'center',
    },
    firstHeading: {
      fontFamily: theme.family.medium,
      alignSelf: 'center',
      fontSize: theme.size.large,
      marginTop: hp(10),
      color: theme.color.textBlack,
    },
    firstPara: {
      fontFamily: theme.family.regular,
      alignSelf: 'center',
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },
    textInputContainer: {
      marginTop: wp(5),
    },
    inputsContainer: {
      color: theme.size.small,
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
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      shadowColor: theme.color.primaryColor,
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
      elevation: 5,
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
      marginTop: wp(5),
    },
    eyeIcon: {
      fontSize: theme.size.large,
      color: theme.color.textBlue,
    },
    errors: {
      color: theme.color.textRed,
      fontSize: theme.size.small,
      marginTop: wp(1),
    },
  });
  return styles;
};

export default createStyle;
