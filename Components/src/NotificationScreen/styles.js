import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = Theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: Theme.color.opacityBlue,
      flex: 1,
    },
    topContainer: {
      height: hp(13),
      borderBottomStartRadius: Theme.radius.radius3,
      borderBottomEndRadius: Theme.radius.radius3,
      backgroundColor: Theme.color.primaryColor,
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
      color: Theme.color.textWhite,
      fontSize: Theme.size.large,
    },
    clearText: {
      color: Theme.color.textWhite,
      fontFamily: Theme.family.regular,
      fontSize: Theme.size.small,
    },
    heading: {
      color: Theme.color.textWhite,
      fontFamily: Theme.family.semiBold,
      fontSize: Theme.size.medium,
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
      backgroundColor: Theme.color.backgroundColor,
      borderRadius: Theme.radius.radius1,
    },
    textView: {
      flexDirection: 'row',
      width: wp(85),
      borderLeftWidth: 1,
      borderLeftColor: Theme.color.textBlue,
      alignSelf: 'center',
      justifyContent: 'center',
    },
    text: {
      width: wp(75),
    },
    notification: {
      color: Theme.color.textBlack,
      fontSize: Theme.size.small,
    },
    cross: {
      fontSize: Theme.size.medium,
      marginLeft: wp(2),
    },
    time: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: wp(1),
    },
    clock: {
      marginRight: wp(1),
      fontSize: Theme.size.xSmall,
      color: Theme.color.textBlue,
    },
    timeText: {
      fontSize: Theme.size.xSmall,
      color: Theme.color.textBlue,
    },
  });
  return styles;
};

export default createStyle;
