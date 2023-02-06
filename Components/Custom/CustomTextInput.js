import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {useThemeAwareObject} from '../Theme';
const CustomTextInput = props => {
  const createStyle = theme => {
    const themeStyle = StyleSheet.create({
      textInput: {
        borderRadius: theme.radius.radius1,
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: wp(1),
        width: wp(90),
        borderWidth: wp(0.3),
        marginTop: wp(3),
        borderColor: theme.color.primaryColor,
        backgroundColor: theme.color.backgroundColor,
      },
      textContainer: {
        color: theme.color.textBlack,
        marginLeft: wp(3),
        width: wp(78),
      },
      placeholderColor: theme.color.textBlack,
    });
    return themeStyle;
  };
  const styles = useThemeAwareObject(createStyle);

  return (
    <View style={[styles.textInput, props.textContainer]}>
      <TextInput
        placeholderTextColor={
          props.placeholderTextColor ?? styles.placeholderColor
        }
        keyboardType={props.keyboardType}
        placeholder={props.placeholder}
        maxLength={props.maxLength}
        numberOfLines={props.numberOfLines}
        editable={props.editable}
        secureTextEntry={props.secureTextEntry}
        onChangeText={props.onChangeText}
        multiline={props.multiline}
        scrollEnabled={props.scrollEnabled}
        onBlur={props.onBlur}
        spellCheck={props.spellCheck}
        allowFontScaling={false}
        style={[styles.textContainer, props.style]}
        value={props.value}
      />
      {props.icon}
    </View>
  );
};
export default CustomTextInput;
