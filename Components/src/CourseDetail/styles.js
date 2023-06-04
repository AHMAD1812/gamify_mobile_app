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
    header: {
      height: hp(10),
      backgroundColor: theme.color.primaryColor,
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
      justifyContent: 'center',
      flexDirection: 'row',
      alignItems: 'center',
    },
    headerName: {
      color: theme.color.textWhite,
      textAlign: 'center',
      fontSize: theme.size.medium,
      fontFamily: theme.family.semiBold,
      width: wp(75),
      marginRight: wp(5),
    },
    backArrow: {
      color: theme.color.textWhite,
      fontSize: theme.size.large,
    },
    bottomContainer: {
      width: wp(90),
      alignSelf: 'center',
    },
    image: {
      marginTop: wp(5),
      height: hp(25),
      width: wp(90),
      borderRadius: theme.radius.radius3,
    },
    instructorName: {
      fontSize: theme.size.small,
      fontFamily: theme.family.semiBold,
      color: theme.color.textBlack,
      marginLeft: wp(1),
    },
    personIcon: {
      color: theme.color.textOrange,
      fontSize: theme.size.medium,
    },
    courseTime: {
      color: theme.color.textOrange,
      fontSize: theme.size.small,
      marginLeft: wp(1),
    },
    containerIcons: {
      flexDirection: 'row',
      marginTop: wp(2),
    },
    timeView: {
      flexDirection: 'row',
      marginBottom: wp(5),
    },
    icons: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
    },
    containerText: {
      fontSize: theme.size.medium,
      color: theme.color.textBlue,
      fontFamily: theme.family.medium,
    },
    cardScrollView: {
      alignSelf: 'center',
      width: wp(90),
      marginTop: wp(0.5),
    },
    descriptionText: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      fontFamily: theme.family.regular,
    },
    bottomButton: {
      width: wp(90),
      alignSelf: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: hp(7),
      marginBottom: wp(1),
    },
    addCartBtn: {
      width: wp(40),
      justifyContent: 'center',
      borderRadius: theme.radius.radius2,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
      backgroundColor: theme.color.backgroundColor,
    },
    addcartText: {
      textAlign: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.regular,
      color: theme.color.textBlue,
    },
    buyNowBtn: {
      width: wp(40),
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      backgroundColor: theme.color.textBlue,
      borderColor: theme.color.textBlue,
      borderWidth: 1,
    },

    buyNowText: {
      textAlign: 'center',
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
      color: theme.color.textWhite,
    },

    modal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(37),
      borderRadius: theme.radius.radius3,
      width: wp(90),
      padding: 10,
      alignSelf: 'center',
    },
    successfulmodal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(30),
      borderRadius: theme.radius.radius3,
      width: wp(90),
      padding: 10,
      alignSelf: 'center',
    },
    modalButtonView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: wp(85),
      alignSelf: 'center',
    },
    block: {
      height: hp(7),
      width: wp(40),
      borderRadius: theme.radius.radius2,
      backgroundColor: theme.color.backgroundColor,
      justifyContent: 'center',
      elevation: 3,
      alignSelf: 'center',
      marginBottom: wp(1),
    },
    modalTextheading: {
      color: theme.color.textBlue,
      fontSize: theme.size.medium,
      marginTop: wp(2),
      textAlign: 'center',
      fontFamily: theme.family.semiBold,
    },
    modalText: {
      width: wp(80),
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      alignSelf: 'center',
      textAlign: 'center',
      marginTop: wp(2),
      fontFamily: theme.family.medium,
    },
    buttonTxt: {
      fontSize: theme.size.medium,
      color: theme.color.textWhite,
      textAlign: 'center',
      fontFamily: theme.family.medium,
    },
    FlatList: {
      marginBottom: wp(3),
    },
    text: {
      flex: 1,
      width: wp(80),
      alignSelf: 'center',
    },
    modalImage: {
      height: wp(15),
      width: wp(15),
      alignSelf: 'center',
    },
    snackbarColor: theme.color.textRed,
    snackbarText: theme.color.textWhite,
    indicatorColor: theme.color.primaryColor,
  });
  return styles;
};

export default createStyle;
