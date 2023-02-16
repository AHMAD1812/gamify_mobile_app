import {StyleSheet, View} from 'react-native';
// import {COLORS} from '../../../Constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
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
    },

    bottomContainer: {
      width: wp(90),
      marginTop: hp(5),
      alignSelf: 'center',
      backgroundColor: theme.color.backgroundColor,
    },
    bottomCardContainer: {
      flexDirection: 'row',
      height: hp(8),
      alignItems: 'center',
      marginTop: hp(1),
      backgroundColor: theme.color.backgroundColor,
      shadowColor: theme.color.textBlack,
      elevation: 3,
      borderRadius: theme.radius.radius2,
    },
    bottomCardperson: {
      height: hp(6),
      width: wp(13),
      marginLeft: wp(3),
      borderWidth: 1,
      borderRadius: theme.radius.radius1,
      borderColor: theme.color.primaryColor,
      justifyContent: 'center',
    },
    bottomCardPersonIcon: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
      alignSelf: 'center',
    },
    bottomCardText: {
      width: wp('70%'),
      marginLeft: wp(2),
    },
    bottomCardText1: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },

    bottomCardTextToggle: {
      width: wp('60%'),
      marginLeft: wp(2),
    },
  });
  return styles;
};

export default createStyle;
