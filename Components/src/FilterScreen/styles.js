import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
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
    header: {
      backgroundColor: theme.color.primaryColor,
      height: hp(10),
      borderBottomStartRadius: theme.radius.radius4,
      borderBottomEndRadius: theme.radius.radius4,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    heading: {
      color: theme.color.textWhite,
      fontFamily: theme.family.medium,
      fontSize: theme.size.large,
      textAlign: 'center',
      width: wp(85),
    },
    backArrow: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
    },

    bottomContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
      width: wp(90),
      alignSelf: 'center',
    },
    typeHeading: {
      color: theme.color.textBlack,
      fontFamily: theme.family.medium,
      fontSize: theme.size.medium,
      marginTop: wp(5),
      marginBottom: wp(4),
    },
    buttonView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    allBtn: {
      height: hp(6.5),
      padding: 10,
      width: wp(27),
      backgroundColor: theme.color.primaryColor,
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
    },

    allBtnText: {
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
      alignSelf: 'center',
      color: theme.color.textWhite,
    },
    CheckBoxView: {
      borderRadius: theme.radius.radius1,
      backgroundColor: theme.color.backgroundColor,
      width: wp(90),
      alignSelf: 'center',
      shadowColor: theme.color.textBlack,
      elevation: 3,
      height: hp(7),
      alignItems: 'center',
      marginTop: wp(2),
      flexDirection: 'row',
    },

    checkboxTxt: {
      color: theme.color.textBlack,
      fontSize: theme.size.medium,
      alignItems: 'center',
      marginLeft: wp(2),
    },

    sliderBar: theme.color.primaryColor,
    sliderRemaining: theme.color.textBlack,
    sliderRange: {
      color: theme.color.textBlue,
      fontSize: theme.size.small,
    },
    slider: {
      width: '100%',
      height: 30,
    },
    footerButton: {
      width: wp(90),
      alignSelf: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: hp(7),
      marginBottom: wp(1),
    },
    resetButton: {
      width: wp(40),
      justifyContent: 'center',
      borderRadius: theme.radius.radius2,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
      backgroundColor: theme.color.backgroundColor,
    },
    nextButton: {
      width: wp(40),
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      backgroundColor: theme.color.textBlue,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
    },
    resetText: {
      textAlign: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.regular,
      color: theme.color.textBlue,
    },
    nextText: {
      textAlign: 'center',
      fontSize: theme.size.medium,
      fontFamily: theme.family.medium,
      color: theme.color.textWhite,
    },
  });
  return styles;
};

export default createStyle;
