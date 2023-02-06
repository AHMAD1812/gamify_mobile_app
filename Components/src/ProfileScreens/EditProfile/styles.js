import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: COLORS.Dark_White,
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
      width: wp(85),
    },
    bottomContainer: {
      width: wp(90),
      alignSelf: 'center',
      marginTop: wp(10),
      marginBottom: hp(25),
    },
    avatarView: {
      height: hp(13),
      width: hp(13),
      borderRadius: theme.radius.radius2,
      backgroundColor: theme.color.avatarColor,
      elevation: 1,
      alignSelf: 'center',
      alignContent: 'center',
    },

    avatarIcon: theme.color.textBlack,
    avatarImage: {
      height: hp(13),
      width: hp(13),
      borderRadius: theme.radius.radius2,
    },
    cameraView: {
      alignSelf: 'center',
      height: hp(4),
      width: hp(4),
      borderRadius: theme.radius.radius4,
      backgroundColor: theme.color.primaryColor,
    },
    cameraIcon: {
      fontSize: theme.size.small,
    },
    camera: {
      color: theme.color.textWhite,
      alignSelf: 'center',
    },
    headingView: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      marginTop: hp(2),
      alignItems: 'center',
    },
    heading: {
      fontFamily: theme.family.medium,
      color: theme.color.textBlue,
      fontSize: theme.size.medium,
      marginTop: hp(2),
    },
    bottomCardContainer: {
      flexDirection: 'row',
      height: hp(8),
      alignItems: 'center',
      marginTop: hp(1),
      backgroundColor: theme.color.backgroundColor,
      elevation: 3,
      borderRadius: theme.radius.radius2,
      marginBottom: wp(1),
    },
    bottomCardPersonIcon: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
      alignSelf: 'center',
    },
    bottomCardperson: {
      height: hp(6),
      width: wp(13),
      marginLeft: wp(2),
      borderColor: theme.color.textBlue,
      borderWidth: 1,
      borderRadius: theme.radius.radius1,
      justifyContent: 'center',
      alignSelf: 'center',
    },
    inputContainer: {
      width: wp(75),
      marginTop: 0,
      borderWidth: 0,
    },
    bottomCardText1: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },
    bottomCardText2: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      backgroundColor: theme.color.opacityBlue,
      width: wp(70),
      borderRadius: theme.radius.radius1,
    },

    bottomCardIcon: {
      fontSize: theme.size.large,
      color: theme.color.textBlue,
    },
    footerBtn: {
      backgroundColor: theme.color.primaryColor,
      marginBottom: wp(5),
      borderRadius: theme.radius.radius2,
    },
    btnText: {
      color: theme.color.textWhite,
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
    },
    errors: {
      color: theme.color.textRed,
      fontFamily: theme.family.regular,
    },
    imageError: {
      color: theme.color.textRed,
      alignSelf: 'center',
      fontFamily: theme.family.regular,
    },
    dropDownColor: theme.color.textBlue,
    dropDownborderColor: theme.color.primaryColor,
    dropdownHeight: {
      height: hp(2),
      width: wp(90),
      marginTop: wp(5),
      color: theme.color.textBlue,
    },
    dropdownStyle: {
      width: wp(90),
      borderColor: theme.color.primaryColor,
      color: theme.color.textBlue,
    },
  });
  return styles;
};

export default createStyle;
