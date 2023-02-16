import React from 'react';
import {View, Image, TouchableOpacity, StyleSheet} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Text from './CustomText';
import {useThemeAwareObject} from '../Theme';
import {baseUrl} from '../Constants';

const Message = props => {
  const styles = useThemeAwareObject(createStyle);
  return (
    <TouchableOpacity
      onPress={props?.onPress}
      style={[styles.mainView, props?.mainContainer]}>
      <Image
        source={{
          uri: props.userImage
            ? baseUrl.base + props.userImage
            : 'https://cdn3d.iconscout.com/3d/premium/thumb/user-6332708-5209354.png',
        }}
        style={[styles.userDp, props?.imageStyle]}
      />
      <View style={[styles.textView, props?.textViewStyle]}>
        <Text style={[styles.userName, props?.nameStyle]}>{props?.name}</Text>
        <Text
          numberOfLines={1}
          style={[styles.userStatus, props?.messageStyle]}>
          {props?.lastMessage}
        </Text>
      </View>
      <View style={[styles.timeView, props?.timeViewstyle]}>
        <Text style={[styles.time, props?.timeStyle]}>{props?.time}</Text>
      </View>
    </TouchableOpacity>
  );
};
export default Message;
const createStyle = theme => {
  const styles = StyleSheet.create({
    mainView: {
      width: wp(90),
      height: hp(10),
      alignSelf: 'center',
      marginTop: wp(2),
      borderRadius: theme.radius.radius2,
      backgroundColor: theme.color.backgroundColor,
      marginBottom: wp(1),
      elevation: 3,
      flexDirection: 'row',
      alignItems: 'center',
    },
    textView: {
      width: wp(57),
      marginLeft: wp(2),
    },
    userName: {
      fontSize: theme.size.small,
      color: theme.color.textBlack,
      fontFamily: theme.family.semiBold,
    },
    userStatus: {
      fontSize: theme.size.statusSize,
      color: theme.color.textBlack,
      fontFamily: theme.family.regular,
    },
    userDp: {
      height: wp(14),
      width: wp(14),
      marginLeft: wp(1),
      borderRadius: theme.radius.radius5,
      elevation: 3,
    },
    timeView: {
      alignSelf: 'flex-end',
      width: wp(15),
    },
    time: {
      fontSize: theme.size.xSmall,
      marginBottom: wp(2),
    },
  });
  return styles;
};
