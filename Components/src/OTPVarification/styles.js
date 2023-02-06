import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
    },
    bottomContainer: {
      width: wp(90),
      alignSelf: 'center',
    },
    image: {
      marginTop: wp(3),
      height: hp(25),
      width: wp(70),
      alignSelf: 'center',
    },
    heading: {
      fontSize: theme.size.large,
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
      alignSelf: 'center',
    },
    para: {
      fontSize: theme.size.small,
      color: theme.color.textGray,
      fontFamily: theme.family.medium,
      alignSelf: 'center',
    },
    textView: {
      marginTop: hp(3),
      justifyContent: 'flex-end',
      flexDirection: 'row',
    },
    verification: {
      alignSelf: 'center',
      fontSize: theme.size.small,
    },
    resendTxt: {
      color: COLORS.Dark_Blue,
      fontSize: theme.size.small,
      fontFamily: theme.family.bold,
    },
    verifyButton: {
      backgroundColor: theme.color.primaryColor,
      elevation: 1,
      marginTop: wp(5),
      marginBottom: wp(3),
      borderRadius: theme.radius.radius2,
    },
    verifyBtnText: {
      fontSize: theme.size.small,
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
    },
    codeFieldRoot: {
      marginTop: hp(5),
    },
    cell: {
      width: wp(12),
      height: hp(8),
      backgroundColor: theme.color.backgroundColor,
      elevation: 2,
      lineHeight: hp(5),
      fontSize: theme.size.large,
      padding: 10,
      color: theme.color.textBlue,
      textAlign: 'center',
      borderRadius: theme.radius.radius1,
    },
    focusCell: {
      borderColor: theme.color.textBlue,
      borderWidth: 1,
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
