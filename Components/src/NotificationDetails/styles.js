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
      height: hp(10),
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
      backgroundColor: theme.color.primaryColor,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    backIcon: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
      marginLeft: wp(4),
    },
    heading: {
      color: theme.color.textWhite,
      fontFamily: theme.family.medium,
      fontSize: theme.size.medium,
      alignSelf: 'center',
      width: wp(75),
    },

    notificationView: {
      width: wp(90),
      marginBottom: wp(2),
      marginTop: wp(4),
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
      justifyContent: 'flex-end',
    },
    clock: {
      marginRight: wp(1),
      fontSize: theme.size.small,
      color: theme.color.textBlue,
    },
    timeText: {
      fontSize: theme.size.xSmall,
      color: theme.color.textBlue,
    },
    noDataText: {
      alignSelf: 'center',
      color: theme.color.textBlack,
    },
  });
  return styles;
};

export default createStyle;
