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

    nameText: {
      color: theme.color.textWhite,
      fontSize: theme.size.medium,
      fontFamily: theme.family.bold,
      width: wp(65),
    },
    startText: {
      width: wp(90),
      alignSelf: 'center',
      color: theme.color.textWhite,
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
    },
    noDataView: {
      width: wp(90),
      alignSelf: 'center',
      height: hp(25),
      // backgroundColor: 'red',
    },
    noData: {
      height: hp(20),
      width: wp(40),
      alignSelf: 'center',
    },
    noDataText: {
      alignSelf: 'center',
      color: theme.color.textBlack,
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
      padding: 5,
      backgroundColor: theme.color.backgroundColor,
      position: 'absolute',
      bottom: wp(5),
      zIndex: 1,
    },
    courseTitle: {
      color: theme.color.textBlue,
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
      paddingHorizontal: 10,
      alignItems: 'center',
      elevation: 2,
      backgroundColor: theme.color.backgroundColor,
      borderRadius: theme.radius.radius2,
      marginBottom: hp(1),
    },

    previousImage: {
      height: hp(7),
      width: wp(15),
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
    indicatorColor: theme.color.primaryColor,
    indicator: {
      color: theme.color.primaryColor,
      alignSelf: 'center',
      justifyContent: 'center',
      flex: 1,
      alignItems: 'center',
    },
  });

  return styles;
};

export default createStyle;
