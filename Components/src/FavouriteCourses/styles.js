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
      width: wp(75),
      marginRight: wp(5),
      alignSelf: 'center',
    },

    courseView: {
      backgroundColor: theme.color.backgroundColor,
      width: wp(90),
      marginTop: wp(4),
      elevation: 3,
      alignSelf: 'center',
      shadowRadius: theme.radius.radius3,
      borderRadius: theme.radius.radius3,
    },
    ratingView: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(4),
      elevation: 3,
      marginLeft: wp(2),
      marginTop: wp(2),
      width: wp(16),
      borderRadius: theme.radius.radius2,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 1,
    },
    starImage: {
      height: wp(5),
      width: wp(6),
    },
    ratings: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      marginLeft: wp(1),
    },
    courseImage: {
      width: wp(90),
      height: hp(20),
      borderRadius: theme.radius.radius2,
    },
    courseHeading: {
      fontFamily: theme.family.bold,
      fontSize: theme.size.small,
      marginLeft: wp(2),
      color: theme.color.textBlack,
    },
    instructorName: {
      fontFamily: theme.family.regular2,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      marginLeft: wp(2),
    },
    coursePrice: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textBlue,
      marginLeft: wp(2),
      marginTop: wp(1),
      marginBottom: hp(1),
    },
    emptyView: {
      alignSelf: 'center',
      justifyContent: 'center',
      flex: 1,
      alignItems: 'center',
    },
    image: {
      height: hp(20),
      width: wp(40),
      alignSelf: 'center',
    },
    emptyText: {
      color: theme.color.textBlack,
      textAlign: 'center',
      marginTop: wp(5),
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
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
