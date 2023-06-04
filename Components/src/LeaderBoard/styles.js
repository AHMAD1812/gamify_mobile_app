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
    headerView: {
      height: hp(40),
      width: wp(100),
      backgroundColor: theme.color.primaryColor,
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
    },
    cross: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
      marginLeft: wp(5),
      marginTop: wp(5),
    },
    topLeadersView: {
      flexDirection: 'row',
      width: wp(90),
      height: hp(25),
      marginTop: wp(5),
      alignItems: 'center',
      alignSelf: 'center',
    },
    rankText: {
      color: theme.color.textWhite,
      fontSize: theme.size.medium,
      fontFamily: theme.family.semiBold,
    },
    secondTopperView: {
      width: wp(30),
      alignItems: 'center',
    },
    imageView: {
      height: hp(9),
      width: hp(9),
      borderRadius: theme.radius.radius5,
    },
    imageViewFirst: {
      height: hp(13),
      width: hp(13),
      borderRadius: theme.radius.radius5,
    },
    nameView: {
      width: wp(25),
    },
    topperName: {
      color: theme.color.textWhite,
      fontSize: theme.size.xSmall,
      fontFamily: theme.family.regular,
      alignSelf: 'center',
      justifyContent: 'center',
      alignContent: 'center',
      alignItems: 'center',
    },
    pointView: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      padding: 5,
      height: hp(4),
      width: wp(25),
      borderRadius: theme.radius.radius1,
      backgroundColor: theme.color.cartColor,
    },
    pointText: {
      color: theme.color.textWhite,
      fontSize: theme.size.small,
    },
    dataView: {
      width: wp(90),
      height: hp(10),
      backgroundColor: theme.color.backgroundColor,
      elevation: 5,
      borderRadius: theme.radius.radius1,
      marginBottom: wp(3),
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
    },
    flatList: {
      marginTop: wp(5),
    },
    flatListImage: {
      height: hp(7),
      width: hp(7),
      borderRadius: theme.radius.radius5,
      marginLeft: wp(3),
    },
    infoView: {
      width: wp(57),
      marginLeft: wp(2),
      padding: 5,
    },
    name: {
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
    },
    strength: {
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
      opacity: 0.5,
    },
    ratings: {
      color: theme.color.primaryColor,
      fontSize: theme.size.small,
    },
    ratingText: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
    },
    noDataView: {
      width: wp(90),
      alignSelf: 'center',
      height: hp(25),
    },
    noDataText: {
      alignSelf: 'center',
      color: theme.color.textBlack,
    },
    noData: {
      height: hp(20),
      width: wp(40),
      // tintColor: theme.color.opacityBlue,
      // backgroundColor: theme.color.opacityBlue,
      alignSelf: 'center',
    },
    indicatorColor: theme.color.primaryColor,
  });

  return styles;
};

export default createStyle;
