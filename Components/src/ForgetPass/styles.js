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
    placeholderTextColor: theme.color.textBlack,
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
    bottomContainer: {
      width: wp(90),
      marginTop: hp(10),
      alignSelf: 'center',
    },
    image: {
      height: hp(25),
      width: wp(70),
      alignSelf: 'center',
    },
    inputsContainer: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
    },
    sendButton: {
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      elevation: 2,
      marginBottom: wp(4),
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
      marginTop: wp(1),
    },
  });
  return styles;
};

export default createStyle;
