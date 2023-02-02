import {StyleSheet} from 'react-native';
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
    topContainer: {
      height: hp(8),
      backgroundColor: theme.color.primaryColor,
      elevation: 2,
      borderBottomEndRadius: theme.radius.radius3,
      borderBottomStartRadius: theme.radius.radius3,
      justifyContent: 'center',
      flexDirection: 'row',
      alignItems: 'center',
    },
    backArrow: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
    },
    topHeading: {
      fontSize: theme.size.medium,
      color: theme.color.textWhite,
      textAlign: 'center',
      fontFamily: theme.family.medium,
      width: wp(85),
    },
    messageView: {
      width: wp(90),
      height: hp(10),
      alignSelf: 'center',
      marginTop: wp(2),
      borderRadius: 20,
      backgroundColor: theme.color.backgroundColor,
      marginBottom: wp(1),
      elevation: 3,
      flexDirection: 'row',
      alignItems: 'center',
    },
    userDp: {
      height: wp(14),
      width: wp(14),
      marginLeft: wp(1),
      borderRadius: theme.radius.radius5,
    },
    textView: {
      width: wp(57),
      // backgroundColor: 'red',
      marginLeft: wp(1),
    },
    userName: {
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
    },
    userStatus: {
      fontSize: theme.size.statusSize,
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
    },
    timeView: {
      alignSelf: 'flex-end',
      backgroundColor: 'red',
    },
    time: {
      alignSelf: 'flex-end',
      fontSize: theme.size.xSmall,
      marginBottom: wp(2),
      marginRight: wp(2),
    },
  });
  return styles;
};

export default createStyle;
