import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.opacityBlue,
      flex: 1,
    },
    topContainer: {
      height: hp(13),
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
      backgroundColor: theme.color.primaryColor,
    },
    iconView: {
      flexDirection: 'row',
      width: wp(90),
      height: hp(5),
      justifyContent: 'space-between',
      marginHorizontal: wp(5),
      marginTop: wp(3),
      alignItems: 'center',
    },
    backIcon: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
    },
    clearText: {
      color: theme.color.textWhite,
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
    },
    heading: {
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.medium,
      alignSelf: 'center',
      marginTop: wp(3),
    },
    flatList: {
      marginTop: wp(4),
    },
    notificationView: {
      width: wp(90),
      marginBottom: wp(2),
      alignSelf: 'center',
      padding: 15,
      elevation: 3,
      backgroundColor: theme.color.backgroundColor,
      borderRadius: theme.radius.radius1,
    },
    textView: {
      flexDirection: 'row',
      width: wp(85),
      borderLeftWidth: 1,
      borderLeftColor: theme.color.textBlue,
      alignSelf: 'center',
      justifyContent: 'center',
    },
    text: {
      width: wp(75),
    },
    notification: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
    },
    cross: {
      fontSize: theme.size.medium,
      marginLeft: wp(2),
    },
    time: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: wp(1),
    },
    clock: {
      marginRight: wp(1),
      fontSize: theme.size.xSmall,
      color: theme.color.textBlue,
    },
    timeText: {
      fontSize: theme.size.xSmall,
      color: theme.color.textBlue,
    },
  });
  return styles;
};

export default createStyle;
