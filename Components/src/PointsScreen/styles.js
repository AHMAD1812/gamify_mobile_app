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
    headerView: {
      height: hp(20),
      width: wp(100),
      backgroundColor: theme.color.primaryColor,
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    cross: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
      marginLeft: wp(5),
      marginTop: wp(5),
    },
    leaderBoard: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
      marginRight: wp(5),
      marginTop: wp(5),
    },
    userImage: {
      height: hp(15),
      width: hp(15),
      borderRadius: theme.radius.radius5,
      alignSelf: 'center',
      marginTop: wp(-16),
    },
    userName: {
      alignSelf: 'center',
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.medium,
    },
    pointView: {
      backgroundColor: theme.color.primaryColor,
      flexDirection: 'row',
      height: hp(10),
      width: wp(90),
      alignSelf: 'center',
      marginTop: wp(5),
      alignItems: 'center',
      borderRadius: theme.radius.radius2,
    },
    points: {
      justifyContent: 'center',
      width: wp(45),
      alignItems: 'center',
    },
    pointsText: {
      color: theme.color.textWhite,
      fontFamily: theme.family.medium,
      fontSize: theme.size.medium,
      marginLeft: wp(3),
    },
    pointsIcon: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
    },
    points: {
      flexDirection: 'row',
      width: wp(60),
      marginLeft: wp(5),
    },
    flatList: {
      marginTop: wp(5),
      width: wp(90),
      marginLeft: wp(5),
    },
    flatListView: {
      marginHorizontal: wp(2),
      marginVertical: wp(2.5),
      width: wp(42),
      backgroundColor: theme.color.backgroundColor,
      borderRadius: theme.radius.radius1,
      height: hp(16),
      alignItems: 'center',
      elevation: 3,
    },
    flatlistTitle: {
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
      fontSize: theme.size.xSmall,
      marginTop: wp(5),
    },
    flatlistScore: {
      color: theme.color.textBlack,
      fontFamily: theme.family.bold,
      fontSize: theme.size.medium,
      marginTop: wp(5),
    },
    totalView: {
      alignSelf: 'center',
      height: hp(17),
      width: wp(90),
      backgroundColor: theme.color.backgroundColor,
      borderRadius: theme.radius.radius1,
      elevation: 3,
      marginBottom: wp(2),
      marginTop: wp(2),
      // flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    strengthView: {
      height: hp(10),
      width: wp(30),
      marginLeft: wp(5),
      alignSelf: 'center',
    },
    strengthText: {
      alignSelf: 'center',
      color: theme.color.textBlack,
      fontFamily: theme.family.medium,
      fontSize: theme.size.large,
    },
    strength: {
      color: theme.color.textBlack,
      fontFamily: theme.family.medium,
      fontSize: theme.size.large,
    },
    chart: {
      backgroundColor: theme.color.primaryColor,
    },
    chartContainer: {
      height: hp(10),
      width: wp(20),
      marginLeft: wp(15),
    },
    chartText: {
      fontSize: theme.size.small,
    },
    indicator: {
      color: theme.color.primaryColor,
      alignSelf: 'center',
      justifyContent: 'center',
      flex: 1,
      alignItems: 'center',
    },
    indicatorColor: theme.color.primaryColor,
  });

  return styles;
};

export default createStyle;
