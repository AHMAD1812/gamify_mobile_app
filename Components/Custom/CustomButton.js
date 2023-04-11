import {ActivityIndicator, StyleSheet, TouchableOpacity} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {colors} from '../Constants';
import Text from '../Custom/CustomText';
import {useThemeAwareObject} from '../Theme';
const CustomButton = props => {
  const createStyle = theme => {
    const themeStyle = StyleSheet.create({
      mainContainer: {
        width: wp(90),
        height: hp(7),
        backgroundColor: theme.color.backgroundColor,
        borderRadius: theme.radius.radius1,
        alignSelf: 'center',
        justifyContent: 'center',
      },
      buttonText: {
        color: theme.color.textBlue,
        // fontFamily: theme.family.medium,
        fontSize: wp(4),
        alignSelf: 'center',
      },
      indicatorColor: theme.color.backgroundColor,
    });
    return themeStyle;
  };
  const styles = useThemeAwareObject(createStyle);

  return (
    <TouchableOpacity
      onPress={props.onPress ?? null}
      style={[styles.mainContainer, props.style]}>
      {props?.loading ? (
        <ActivityIndicator color={styles.indicatorColor} size="small" />
      ) : (
        <Text style={[styles.buttonText, props.textStyle]}>{props?.text}</Text>
      )}

      {props.icon}
    </TouchableOpacity>
  );
};
export default CustomButton;
