import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.backgroundColor,
      // backgroundColor: theme.color.opacityBlue,
      flex: 1,
    },
    topContainer: {
      height: hp(12),
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
      backgroundColor: theme.color.primaryColor,
    },
    noDataView: {
      width: wp(90),
      alignSelf: 'center',
      height: hp(25),
    },
    noData: {
      height: hp(20),
      width: wp(40),
      // tintColor: theme.color.opacityBlue,
      // backgroundColor: theme.color.opacityBlue,
      alignSelf: 'center',
    },
    noDataText: {
      alignSelf: 'center',
      color: theme.color.textBlack,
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
      fontSize: theme.size.large,
      marginLeft: wp(2),
      color:theme.color.textBlack
    },
    time: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginTop: wp(1),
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
    indicatorStyle: {
      alignSelf: 'center',
      marginTop: hp(40),
    },
    indicatorColor: theme.color.primaryColor,
  });
  return styles;
};

export default createStyle;
