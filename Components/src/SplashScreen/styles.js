import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const createStyle = theme => {
  const styles = StyleSheet.create({
    MainContainer: {
      backgroundColor: theme.color.textWhite,
      flex: 1,
    },
    imageContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    loader: {
      color: theme.color.primaryColor,
      marginBottom: wp(10),
    },
    image: {
      marginTop: hp(10),
      height: hp(16),
      width: wp(82),
    },
    footerButton: {
      backgroundColor: theme.color.primaryColor,
      elevation: 1,
      shadowColor: theme.color.primaryColor,
      marginBottom: hp(4),
      borderRadius: theme.radius.radius2,
    },
    btnText: {
      fontSize: theme.size.small,
      color: theme.color.textWhite,
      fontFamily: theme.family.semiBold,
    },
  });
  return styles;
};

export default createStyle;
