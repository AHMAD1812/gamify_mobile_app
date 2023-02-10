import {width} from 'deprecated-react-native-prop-types/DeprecatedImagePropType';
import {StyleSheet, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {COLORS} from '../../Constants/Colors';
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.color.backgroundColor,
      flex: 1,
    },
    headerView: {
      height: hp(20),
      width: wp(100),
      backgroundColor: theme.color.primaryColor,
      borderBottomStartRadius: theme.radius.radius3,
      borderBottomEndRadius: theme.radius.radius3,
    },
    pointBackgrond: {
      flex: 1,
      backgroundColor: theme.color.opacityBlue,
    },
    userImage: {
      height: hp(15),
      width: hp(15),
      borderRadius: theme.radius.radius5,
      alignSelf: 'center',
      marginTop: wp(-16),
    },
    userName: {
      alignSelf: 'center',
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
      fontSize: theme.size.medium,
    },
    pointView: {
      backgroundColor: theme.color.primaryColor,
      height: hp(15),
      width: wp(90),
      alignSelf: 'center',
      marginTop: wp(5),
      flexDirection: 'row',
      borderRadius: theme.radius.radius2,
    },
    points: {
      justifyContent: 'center',
      width: wp(45),
      alignItems: 'center',
    },
    pointsText: {
      color: theme.color.textWhite,
      fontFamily: theme.family.medium,
      fontSize: theme.size.small,
    },
    pointsIcon: {
      color: theme.color.textWhite,
      fontSize: theme.size.medium,
    },
    rank: {
      backgroundColor: theme.color.backgroundColor,
      justifyContent: 'center',
      width: wp(45),
      alignItems: 'center',
      borderBottomEndRadius: theme.radius.radius2,
      borderTopEndRadius: theme.radius.radius2,
    },
  });
  return styles;
};

export default createStyle;
