import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    screenContainer: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(80),
    },
    topContainer: {
      backgroundColor: theme.color.primaryColor,
      borderBottomEndRadius: theme.radius.radius4,
      borderBottomStartRadius: theme.radius.radius4,
      borderColor: theme.color.primaryColor,
      height: hp(25),
    },
    headingView: {
      flexDirection: 'row',
      marginTop: hp(2),
      alignItems: 'center',
      alignSelf: 'center',
      width: wp(90),
      justifyContent: 'space-between',
    },
    nameHeading: {
      color: theme.color.textWhite,
      width: wp(65),
      fontSize: theme.size.medium,
      fontFamily: theme.family.semiBold,
    },
    cartView: {
      backgroundColor: theme.color.cartColor,
      height: hp(5),
      width: wp(10),
      justifyContent: 'center',
      borderRadius: theme.radius.radius1,
    },
    cartIcon: {
      fontSize: theme.size.large,
      color: theme.color.textWhite,
      alignSelf: 'center',
    },

    startText: {
      color: theme.color.textWhite,
      width: wp(90),
      alignSelf: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
    },
    ////SearchBar
    searchbar: {
      alignSelf: 'center',
      backgroundColor: theme.color.backgroundColor,
      marginTop: wp(4),
      width: wp(90),
      height: hp(5),
      flexDirection: 'row',
      borderRadius: theme.radius.radius1,
      paddingHorizontal: wp(2),
      alignItems: 'center',
    },
    searchIcon: {
      color: theme.color.textBlue,
      fontSize: theme.size.medium,
    },
    searchText: {
      width: wp(70),
      marginLeft: wp(1),
    },
    filterIcon: {
      color: theme.color.primaryColor,
      fontSize: theme.size.medium,
      marginLeft: wp(3),
    },

    weekView: {
      flexDirection: 'row',
      marginTop: hp(1),
      width: wp(90),
      alignSelf: 'center',
      justifyContent: 'space-between',
    },
    weekText: {
      fontFamily: theme.family.bold,
      color: theme.color.textBlack,
      fontSize: theme.size.medium,
    },
    seeAllText: {
      fontFamily: theme.family.regular,
      color: theme.color.textOrange,
      fontSize: theme.size.medium,
    },
    courseView: {
      backgroundColor: theme.color.backgroundColor,
      width: wp(60),
      elevation: 2,
      shadowRadius: theme.radius.radius3,
      borderRadius: theme.radius.radius3,
      marginRight: wp(4),
    },
    ratingView: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(5),
      marginLeft: wp(2),
      marginTop: wp(2),
      width: wp(18),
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
    },
    courseImage: {
      width: wp(60),
      height: hp(18),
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
    categoriesView: {
      backgroundColor: theme.color.backgroundColor,
      alignItems: 'center',
      width: wp(35),
      borderWidth: 1,
      borderColor: theme.color.primaryColor,
      shadowColor: theme.color.textBlack,
      elevation: 2,
      borderRadius: theme.radius.radius2,
      marginRight: wp(4),
      marginLeft: wp(2),
    },

    categories_Row: {
      flexDirection: 'row',
      width: wp(90),
      alignSelf: 'center',
      marginTop: hp(1),
      justifyContent: 'space-between',
    },

    categoriesImage: {
      height: hp(8),
      width: wp(25),
      marginTop: hp(2),
      borderRadius: theme.radius.radius1,
    },
    categoriesText: {
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
      marginBottom: hp(1),
    },
    popularCourseView: {
      height: hp(10),
      backgroundColor: theme.color.backgroundColor,
      flexDirection: 'row',
      width: wp(90),
      alignSelf: 'center',
      justifyContent: 'space-between',
      alignItems: 'center',
      elevation: 2,
      borderRadius: theme.radius.radius2,
      marginBottom: hp(1),
    },
    popularCourseImage: {
      height: hp(7),
      width: wp(17),
      marginLeft: wp(1),
      borderRadius: theme.radius.radius1,
    },
    popularCourseTextView: {
      width: wp(60),
    },
    popularCourseText: {
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.small,
      marginLeft: wp(4),
      color: theme.color.textBlack,
    },
    popularCourseTime: {
      fontSize: theme.size.small,
      color: theme.color.textOrange,
      marginRight: wp(4),
    },
    placeholderTextColor: theme.color.textBlack,
  });
  return styles;
};

export default createStyle;
