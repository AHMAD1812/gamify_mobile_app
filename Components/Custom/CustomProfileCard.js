import React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Text from './CustomText';
import {useThemeAwareObject} from '../Theme';

const ProfilCard = props => {
  const styles = useThemeAwareObject(createStyle);
  return (
    <TouchableOpacity
      onPress={props?.onPress}
      style={[styles.mainContainer, props?.mainContainer]}>
      <View style={[props?.iconView]}>{props?.icon}</View>
      <View style={[styles.textView, props?.textView]}>
        <Text style={[styles.viewName, props?.viewName]}>{props.name}</Text>
      </View>
      {props?.rightIcon}
    </TouchableOpacity>
  );
};
export default ProfilCard;

const createStyle = theme => {
  const styles = StyleSheet.create({
    mainContainer: {
      width: wp(90),
      height: hp(8),
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.color.backgroundColor,
      elevation: 3,
      borderRadius: theme.radius.radius2,
    },
    textView: {
      width: wp(60),
      marginLeft: wp(2),
      alignSelf: 'center',
    },
    viewName: {
      color: theme.color.textBlack,
      fontSize: theme.size.small,
      fontFamily: theme.family.medium,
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
  });
  return styles;
};

{
  /* <View style={styles.infoContainer}>
<View style={styles.iconView}>
  <Ionicons name="person-outline" style={styles.infoIcons} />
</View>
<TouchableOpacity
  onPress={() => navigation.navigate('Settings')}
  style={styles.infoTextView}>
  <Text style={styles.infoText}>Settings</Text>
</TouchableOpacity>
<Ionicons name="arrow-forward" style={styles.infoIconArrow} />
</View> */
}
// infoContainer: {
//     height: hp(8),
//     flexDirection: 'row',
//     backgroundColor: theme.color.backgroundColor,
//     elevation: 2,
//     borderRadius: theme.radius.radius2,
//     marginTop: hp(2),
//   },
//   iconView: {
//     height: hp(6),
//     width: wp(13),
//     marginLeft: wp(2),
//     borderColor: theme.color.textBlue,
//     borderWidth: 1,
//     borderRadius: theme.radius.radius1,
//     justifyContent: 'center',
//     alignSelf: 'center',
//   },
//   infoTextView: {
//     width: wp(60),
//     marginLeft: wp(2),
//     alignSelf: 'center',
//   },
//   infoText: {
//     fontFamily: theme.family.medium,
//     fontSize: theme.size.small,
//     color: theme.color.textBlack,
//   },
//   infoDeleteText: {
//     fontFamily: theme.family.medium,
//     fontSize: theme.size.small,
//     color: theme.color.textRed,
//   },
//   infoIcons: {
//     color: theme.color.textBlue,
//     fontSize: theme.size.large,
//     alignSelf: 'center',
//   },
//   iconDeleteView: {
//     height: hp(6),
//     width: wp(13),
//     marginLeft: 10,
//     borderColor: theme.color.textRed,
//     borderWidth: 1,
//     borderRadius: theme.radius.radius1,
//     justifyContent: 'center',
//     alignSelf: 'center',
//   },
//   infoIconArrow: {
//     fontSize: theme.size.large,
//     alignSelf: 'center',
//     color: theme.color.textBlue,
//   },
