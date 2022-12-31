// import {Text, StyleSheet} from 'react-native';
import {Text, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {COLORS} from '../Constants/Colors';
const CustomText = props => {
  return (
    <Text
      numberOfLines={props.numberOfLines ?? null}
      allowFontScaling={false}
      style={props.style ?? Style.textContainer}>
      {props.children}
    </Text>
  );
};
export default CustomText;

const Style = StyleSheet.create({
  textContainer: {
    color: COLORS.Red,
    fontSize: hp(2),
    fontFamily: 'Poppins-Regular',
  },
});
