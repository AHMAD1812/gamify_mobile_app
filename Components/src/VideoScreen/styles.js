import {StyleSheet, View} from 'react-native';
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
    videoPlayer: {
      height: hp(34),
      width: '100%',
    },
    backIconView: {
      height: hp(4),
      width: wp(10),
      borderRadius: theme.radius.radius1,
      backgroundColor: theme.color.primaryColor,
      position: 'absolute',
      zIndex: 1,
      justifyContent: 'center',
      marginLeft: wp(5),
      marginTop: wp(5),
    },
    backicon: {
      alignSelf: 'center',
      fontSize: theme.size.medium,
      color: theme.color.textWhite,
    },
    quizModal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(20),
      width: wp(100),
      padding: 10,
      alignSelf: 'center',
      borderRadius: theme.radius.radius2,
    },

    question: {
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.small,
    },
    questionStatement: {
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
    },
    textView: {
      width: wp(75),
    },
    options: {
      backgroundColor: theme.color.backgroundColor,
      elevation: 3,
      borderRadius: theme.radius.radius1,
      width: wp(90),
      alignSelf: 'center',
      padding: 15,
      marginTop: wp(2),
      marginBottom: wp(2),
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    checkView: {
      backgroundColor: theme.color.backgroundColor,
      marginLeft: wp(3),
      height: hp(3),
      width: hp(3),
      borderWidth: 1,
      borderColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkIcon: {
      fontSize: theme.size.small,
      alignSelf: 'center',
      color: theme.color.textBlue,
    },
    flatList: {
      width: wp(90),
    },
    optionText: {
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
    },
    submit: {
      backgroundColor: theme.color.primaryColor,
      height: hp(4),
      width: wp(30),
      alignSelf: 'flex-end',
      marginBottom: wp(4),
      marginTop: wp(4),
    },
    submitText: {
      color: theme.color.textWhite,
      fontFamily: theme.family.regular,
      fontSize: theme.size.small,
    },
    landScape: {
      height: '100%',
      width: '100%',
    },
    playBtnColor: theme.color.primaryColor,
    infoBackView: {
      borderTopEndRadius: theme.radius.radius4,
      borderTopStartRadius: theme.radius.radius4,
      backgroundColor: theme.color.backgroundColor,
    },
    infoDataContainer: {
      width: wp(90),
      alignSelf: 'center',
      marginTop: wp(2),
    },
    infoView: {
      flexDirection: 'row',
      marginTop: wp(2),
      alignItems: 'center',
    },
    personIcon: {
      color: theme.color.textOrange,
      fontSize: theme.size.medium,
    },

    instructorName: {
      color: theme.color.textBlack,
      marginLeft: wp(2),
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
    },

    courseTitle: {
      fontSize: theme.size.medium,
      fontFamily: theme.family.bold,
      color: theme.color.textBlack,
    },
    courseClock: {
      color: theme.color.textOrange,
      fontSize: theme.size.small,
    },
    courseTime: {
      color: theme.color.textOrange,
      fontSize: theme.family.small,
      marginLeft: wp(2),
    },
    containerCourseTimeView: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    containerLFC: {
      flexDirection: 'row',
      marginTop: wp(5),
      justifyContent: 'space-between',
    },
    iconView: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    icons: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
    },
    iconText: {
      fontSize: theme.size.medium,
      marginLeft: wp(2),
      color: theme.color.textBlue,
      fontFamily: theme.family.medium,
    },
    descriptionText: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      fontFamily: theme.family.regular,
    },
    descriptionScrollView: {
      alignSelf: 'center',
      width: wp(90),
      marginTop: wp(3),
    },
    flatList: {
      marginBottom: wp(3),
    },
    pdfView: {
      flexDirection: 'row',
      width: wp(89),
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: wp(1),
      marginBottom: wp(2),
      height: wp(20),
      backgroundColor: theme.color.backgroundColor,
      elevation: 2,
      borderRadius: theme.radius.radius2,
      alignSelf: 'center',
      padding: 1,
    },
    pdfImageView: {
      justifyContent: 'center',
      height: wp(12),
      width: wp(12),
      marginLeft: wp(2),
      borderRadius: theme.radius.radius1,
      backgroundColor: theme.color.pdfBackground,
    },
    pdfImage: {
      height: hp(4),
      width: wp(7),
      alignSelf: 'center',
    },
    pdfTextView: {
      width: wp(55),
    },
    pdfHeading: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      fontFamily: theme.family.semiBold,
    },
    writerName: {
      color: theme.color.textBlack,
      fontSize: theme.size.xSmall,
      fontFamily: theme.family.regular,
    },
    more: {
      color: theme.color.textBlack,
      fontSize: theme.size.medium,
      marginRight: wp(3),
    },
    footer: {
      width: wp(90),
      alignSelf: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: hp(7),
      marginBottom: wp(1),
    },
    favoriteButton: {
      width: wp(40),
      justifyContent: 'center',
      borderRadius: theme.radius.radius2,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
      backgroundColor: theme.color.backgroundColor,
    },
    favoriteText: {
      textAlign: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.regular,
      color: theme.color.textBlue,
    },
    watchNowButton: {
      width: wp(40),
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      backgroundColor: theme.color.textBlue,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
    },

    watchNowText: {
      textAlign: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
      color: theme.color.textWhite,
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
    indicatorColor: theme.color.primaryColor,
  });
  return styles;
};

export default createStyle;
