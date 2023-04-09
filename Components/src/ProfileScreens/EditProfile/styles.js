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
      marginBottom: hp(10),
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
    bioView: {
      flexDirection: 'row',
      height: hp(14),
      marginTop: hp(1),
      backgroundColor: theme.color.backgroundColor,
      elevation: 3,
      borderRadius: theme.radius.radius2,
      marginBottom: wp(1),
      zIndex: -1,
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
    },
    inputContainer: {
      width: wp(70),
      marginTop: 0,
      borderWidth: 0,
      // backgroundColor: 'red',
      padding: 5,
    },
    bioText: {
      color: theme.color.textBlack,
      width: wp(70),
      alignSelf: 'center',
      fontSize: theme.size.small,
      marginLeft: wp(4),
      fontFamily: theme.family.medium,
    },
    bottomCardText1: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      borderRadius: theme.radius.radius1,
      width: wp(70),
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
    crossIcon: {
      fontSize: theme.size.large,
      color: theme.color.textRed,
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
      width: wp(65),
      zIndex: 1,
      color: theme.color.textBlue,
    },
    dropdownStyle: {
      width: wp(65),
      marginLeft: wp(5),
      borderColor: theme.color.primaryColor,
      color: theme.color.textBlue,
    },
    modal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(30),
      borderRadius: theme.radius.radius2,
      width: wp(90),
      alignSelf: 'center',
    },
    reviewmodal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(40),
      borderRadius: theme.radius.radius2,
      width: wp(90),
      alignSelf: 'center',
    },
    insideModalView: {
      flex: 1,
      marginTop: wp(4),
    },
    modalImage: {
      height: wp(15),
      width: wp(15),
      alignSelf: 'center',
    },
    modalTextheading: {
      color: theme.color.textBlue,
      fontSize: theme.size.medium,
      textAlign: 'center',
      fontFamily: theme.family.semiBold,
    },
    modalText: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      textAlign: 'center',
      marginTop: wp(2),
      fontFamily: theme.family.medium,
    },
    modalButton: {
      height: hp(6),
      width: wp(30),
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: wp(2),
    },
    buttonTxt: {
      fontSize: theme.size.medium,
      color: theme.color.textWhite,
      textAlign: 'center',
      fontFamily: theme.family.medium,
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
  });
  return styles;
};

export default createStyle;
