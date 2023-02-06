import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
    },
    topView: {
      height: hp(23),
      backgroundColor: theme.color.primaryColor,
      borderBottomEndRadius: theme.radius.radius4,
      borderBottomStartRadius: theme.radius.radius4,
    },
    title: {
      fontSize: theme.size.medium,
      marginLeft: wp(5),
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
      marginTop: hp(3),
    },
    bottomContainer: {
      backgroundColor: COLORS.Dark_White,
      width: wp(85),
      alignSelf: 'center',
      marginTop: hp(-15),
      borderRadius: theme.radius.radius3,
      elevation: 5,
      padding: 10,
    },
    profileView: {
      marginLeft: wp(5),
      marginRight: wp(5),
      marginTop: hp(1),
      backgroundColor: 'red',
    },
    firstRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: wp(80),
      alignSelf: 'center',
    },
    userDp: {
      borderRadius: theme.radius.radius2,
      width: hp(8),
      height: hp(8),
    },
    nameView: {
      width: wp(50),
    },
    name: {
      fontSize: theme.size.medium,
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
    },
    position: {
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
    },
    editIcon: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
    },
    bottomContainerBtn: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: wp(4),
      marginBottom: wp(4),
    },
    enrolledBtn: {
      width: wp(35),
      backgroundColor: theme.color.backgroundColor,
      padding: 5,
      borderRadius: theme.radius.radius2,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
    },
    pointBtn: {
      width: wp(35),
      borderRadius: theme.radius.radius2,
      backgroundColor: theme.color.primaryColor,
      borderColor: theme.color.primaryColor,
      padding: 5,
      borderWidth: 1,
    },
    enrolledText: {
      alignSelf: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.bold,
      color: theme.color.textBlack,
    },
    pointText: {
      alignSelf: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.bold,
      color: theme.color.textWhite,
    },
    InfoView: {
      width: wp(90),
      alignSelf: 'center',
    },
    infoContainer: {
      height: hp(8),
      flexDirection: 'row',
      backgroundColor: theme.color.backgroundColor,
      elevation: 2,
      borderRadius: theme.radius.radius2,
      marginTop: hp(2),
    },
    iconView: {
      height: hp(6),
      width: wp(13),
      marginLeft: wp(2),
      borderColor: theme.color.textBlue,
      borderWidth: 1,
      borderRadius: theme.radius.radius1,
      justifyContent: 'center',
      alignSelf: 'center',
    },
    infoTextView: {
      width: wp(60),
      marginLeft: wp(2),
      alignSelf: 'center',
    },
    infoText: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textBlack,
    },
    infoDeleteText: {
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
      color: theme.color.textRed,
    },
    infoIcons: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
      alignSelf: 'center',
    },
    iconDeleteView: {
      height: hp(6),
      width: wp(13),
      marginLeft: 10,
      borderColor: theme.color.textRed,
      borderWidth: 1,
      borderRadius: theme.radius.radius1,
      justifyContent: 'center',
      alignSelf: 'center',
    },
    infoIconArrow: {
      fontSize: theme.size.large,
      alignSelf: 'center',
      color: theme.color.textBlue,
    },
    deleteIcon: {
      color: theme.color.textRed,
      fontSize: theme.size.large,
      alignSelf: 'center',
    },
    deleteIconArrow: {
      color: theme.color.textRed,
      fontSize: theme.size.large,
      alignSelf: 'center',
    },

    footerView: {
      marginTop: hp(10),
    },
    modal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(30),
      borderRadius: theme.radius.radius2,
      width: wp(90),
      alignSelf: 'center',
    },
    insideModalView: {
      flex: 1,
      marginTop: wp(4),
    },
    alertImage: {
      height: wp(15),
      width: wp(15),
      alignSelf: 'center',
      tintColor: theme.color.textRed,
    },
    modalTextheading: {
      color: theme.color.textRed,
      fontSize: theme.size.medium,
      textAlign: 'center',
      fontFamily: theme.family.semiBold,
    },
    modalText: {
      color: theme.color.textBlue,
      fontSize: theme.size.small,
      textAlign: 'center',
      marginTop: wp(2),
      fontFamily: theme.family.medium,
    },
    modalFooter: {
      flexDirection: 'row',
      width: wp(80),
      alignSelf: 'center',
      // backgroundColor: 'red',
      justifyContent: 'space-between',
    },
    yesButton: {
      height: hp(6),
      width: wp(35),
      backgroundColor: theme.color.backgroundColor,
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      elevation: 5,
      alignSelf: 'center',
      marginBottom: wp(2),
    },
    noButton: {
      height: hp(6),
      width: wp(35),
      elevation: 5,
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: wp(2),
    },
    yesText: {
      fontSize: theme.size.medium,
      color: theme.color.textRed,
      textAlign: 'center',
      fontFamily: theme.family.medium,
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
