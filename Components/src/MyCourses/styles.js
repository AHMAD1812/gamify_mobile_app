import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    screenContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
    },
    topContainer: {
      backgroundColor: theme.color.primaryColor,
      borderBottomEndRadius: theme.radius.radius4,
      borderBottomStartRadius: theme.radius.radius4,
      height: hp(20),
    },
    topView: {
      flexDirection: 'row',
      marginTop: hp(2),
      alignSelf: 'center',
      width: wp(90),
      justifyContent: 'space-between',
    },
    nameText: {
      color: theme.color.textWhite,
      fontSize: theme.size.medium,
      fontFamily: theme.family.bold,
      width: wp(65),
    },

    heartIcon: {
      backgroundColor: theme.color.cartColor,
      height: hp(5),
      width: wp(10),
      justifyContent: 'center',
      borderRadius: theme.radius.radius1,
    },
    icon: {
      fontSize: theme.size.large,
      color: theme.color.textWhite,
      alignSelf: 'center',
    },

    sartText: {
      width: wp(90),
      alignSelf: 'center',
      color: theme.color.textWhite,
      fontSize: theme.size.medium,
      fontFamily: theme.family.medium,
    },
    weekRow: {
      marginTop: hp(1),
      width: wp(90),
      alignSelf: 'center',
      fontFamily: theme.family.bold,
      color: theme.color.textBlack,
      fontSize: theme.size.medium,
    },
    myCourseContainer: {
      width: wp(60),
      height: hp(25),
      borderRadius: theme.radius.radius2,
      marginBottom: hp(2),
      marginRight: wp(3),
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    courseImage: {
      width: wp(60),
      height: hp(25),
      borderRadius: theme.radius.radius2,
    },
    courseIntro: {
      borderRadius: theme.radius.radius2,
      width: wp(40),
      backgroundColor: theme.color.backgroundColor,
      position: 'absolute',
      bottom: wp(5),
      zIndex: 1,
    },
    courseTitle: {
      padding: wp(0.5),
      color: theme.color.textBlue,
      height: hp(6),
      fontSize: theme.size.small,
      textAlign: 'center',
      fontFamily: theme.family.semiBold,
    },
    courseTime: {
      color: theme.color.textOrange,
      fontSize: theme.size.small,
      textAlign: 'center',
      fontFamily: theme.family.regular,
    },
    weekView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: wp(90),
      alignSelf: 'center',
    },
    previousText: {
      fontFamily: theme.family.bold,
      color: theme.color.textBlack,
      fontSize: theme.size.medium,
    },
    seeAllText: {
      color: theme.color.textOrange,
      fontSize: theme.size.medium,
    },
    previousItemView: {
      alignSelf: 'center',
      height: hp(10),
      flexDirection: 'row',
      width: wp(90),
      alignItems: 'center',
      elevation: 2,
      backgroundColor: theme.color.backgroundColor,
      borderRadius: theme.radius.radius2,
      marginBottom: hp(1),
    },

    previousImage: {
      height: hp(7),
      width: wp(15),
      marginLeft: wp(1),
      borderRadius: theme.radius.radius1,
    },
    textView: {
      width: wp(60),
      alignItems: 'center',
    },
    textHeading: {
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },
    textDescription: {
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
      color: theme.color.textBlue,
    },
    arrowIcon: {
      fontSize: theme.size.large,
      color: theme.color.textBlue,
    },
  });
  return styles;
};

export default createStyle;
