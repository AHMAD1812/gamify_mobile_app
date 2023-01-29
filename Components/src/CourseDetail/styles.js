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
    bottomContainer: {
      // backgroundColor: 'red',
      marginTop: hp(2),
      width: wp(90),
      marginHorizontal: wp(4),
    },
    image: {
      marginTop: wp(8),
      height: hp(25),
      width: wp(90),
      borderRadius: theme.radius.radius3,
    },
    firstHeading: {
      fontSize: theme.size.medium,
      fontFamily: theme.family.medium,
      marginTop: wp(3),
      color: theme.color.textBlack,
      width: wp(90),
    },
    containerCourseTime: {
      flexDirection: 'row',
    },
    courseTime: {
      color: theme.color.textOrange,
      fontSize: theme.size.small,
      marginLeft: wp(2),
    },

    containerLFC: {
      width: wp(90),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignSelf: 'center',
      marginTop: hp(2),
    },
    containerIcons: {
      flexDirection: 'row',
      alignItems: 'center',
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
      fontSize: theme.size.medium,
      fontFamily: theme.family.medium,
      color: theme.color.textBlue,
    },
    buyNowBtn: {
      width: wp(40),
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      borderWidth: 1,
      backgroundColor: theme.color.textBlue,
    },

    buyNowText: {
      textAlign: 'center',
      fontSize: theme.size.medium,
      fontFamily: theme.family.medium,
      color: theme.color.textWhite,
    },

    modal: {
      backgroundColor: theme.color.backgroundColor,
      height: hp(30),
      borderRadius: theme.radius.radius3,
      width: wp(90),
      alignSelf: 'center',
    },

    block: {
      height: hp(6),
      width: wp(40),
      backgroundColor: theme.color.textBlue,
      borderRadius: theme.radius.radius2,
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: wp(2),
    },
    modalTextheading: {
      color: theme.color.textBlue,
      fontSize: theme.size.large,
      textAlign: 'center',
      fontFamily: theme.family.bold,
    },
    modalText: {
      marginTop: wp(2),
      marginHorizontal: wp(2),
      color: theme.color.textBlue,
      fontSize: theme.size.medium,
      textAlign: 'center',
      fontFamily: theme.family.regular,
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
    },
    modalImage: {
      height: wp(15),
      width: wp(15),
      alignSelf: 'center',
    },
  });
  return styles;
};

export default createStyle;
