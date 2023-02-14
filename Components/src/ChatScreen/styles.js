import {StyleSheet} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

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
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
  });
  return styles;
};

export default createStyle;
