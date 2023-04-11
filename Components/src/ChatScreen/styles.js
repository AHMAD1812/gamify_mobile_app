import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const createStyle = theme => {
  const styles = StyleSheet.create({
    sendMsgBackground: theme.color.textBlue,
    sendMsgColor: theme.color.textWhite,
    sendIcon: {
      fontSize: theme.size.xLarge,
      color: theme.color.textBlue,
      marginRight: wp(2),
    },
    doubleArrow: {
      color: theme.color.textBlack,
      fontSize: theme.size.large,
    },
    // req: {
    //   backgroundColor: theme.color.ChatReq,
    //   width: wp(70),
    //   alignSelf: 'center',
    //   borderRadius: theme.radius.radius1,
    //   marginBottom: hp(2),
    // },
    reqText: {
      color: theme?.color?.textRed,
      fontSize: theme.size.small,
      fontFamily: theme.family.regular,
      alignSelf: 'center',
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
    indicatorColor: theme.color.primaryColor,
  });

  return styles;
};

export default createStyle;
