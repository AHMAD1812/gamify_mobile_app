import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {StyleSheet, View} from 'react-native';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
    },
    topContainer: {
      height: hp(10),
      flexDirection: 'row',
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
      backgroundColor: theme.color.primaryColor,
    },
    iconView: {
      width: wp(90),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    backIcon: {
      marginHorizontal: wp(5),
      color: theme.color.textWhite,
      fontSize: theme.size.large,
    },
    heading: {
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.medium,
      width: wp(50),
      alignContent: 'center',
      alignSelf: 'center',
    },
    textContainer:
    {
alignSelf:'center'
    },
    input: {
      alignSelf:'center',
    },
    txt: {
      color: theme.color.textBlack,
      fontSize: theme.size.medium,
      marginTop: hp(2),
      width: wp(90),
      alignSelf: 'center',
    },

    submit: {
      backgroundColor: theme.color.primaryColor,
      marginBottom: hp(3),
    },
    submitText: {
      color: theme.color.textWhite,
      fontSize: theme.size.small,
    },
    errors: {
      // textAlign: 'center',
      fontSize: theme.size.small,
      marginLeft: wp(5),
      color: theme.color.textRed,
    },
    modal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(25),
      borderRadius: theme.radius.radius2,
      width: wp(90),
      alignSelf: 'center',
    },
    insideModalView: {
      flex: 1,
      marginTop: wp(4),
    },

    modalTextheading: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
      textAlign: 'center',
      fontFamily: theme.family.semiBold,
      marginTop: hp(2),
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
    indicatorStyle: {
      alignSelf: 'center',
      marginTop: hp(40),
    },
    indicatorColor: theme.color.primaryColor,
  });
  return styles;
};

export default createStyle;
