import {View, StyleSheet, TouchableOpacity, TextInput} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Text from './CustomText';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {useThemeAwareObject} from '../Theme';
const customHeader = props => {
  const styles = useThemeAwareObject(createStyle);
  return (
    <View style={props.style ?? styles.topView}>
      <View style={styles.firstRow}>
        <Text style={[styles.text, props.style]}>{props.text}</Text>
        {props?.leftIcon && (
          <View style={styles.cartView}>
            <TouchableOpacity onPress={props?.onFavouriteScreen}>
              <Ionicons
                name="heart-outline"
                style={[styles.cartIcon, props.style]}
              />
            </TouchableOpacity>
          </View>
        )}
        {props?.rightIcon && (
          <View style={styles.cartView}>
            <TouchableOpacity onPress={props?.onBellPress}>
              <Ionicons
                name="notifications-outline"
                style={[styles.cartIcon, props.style]}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
      {props?.subText}
      {props?.searchBar && (
        <TouchableOpacity
          onPress={() => navigation.navigate('SearchFile')}
          style={styles.searchbar}>
          <Ionicons
            onPress={() => navigation.navigate('SearchFile')}
            name="search"
            style={styles.searchIcon}
          />

          <TextInput
            onPressIn={props?.onSearch}
            style={styles.searchText}
            placeholderTextColor={styles.placeholderTextColor}
            placeholder="Search"
            value={props.value}
            onChangeText={props.onChangeText}
            onChange={props.onChange}
          />
          <TouchableOpacity
            onPress={props?.onFilterPress}
            // onPress={() => navigation.navigate('FilterScreen')}
          >
            <Ionicons name="ios-filter" style={styles.filterIcon} />
          </TouchableOpacity>
        </TouchableOpacity>
      )}
    </View>
  );
};
export default customHeader;

const createStyle = theme => {
  const styles = StyleSheet.create({
    topView: {
      height: hp(20),
      backgroundColor: theme.color.primaryColor,
      borderBottomStartRadius: theme.radius.radius4,
      borderBottomEndRadius: theme.radius.radius4,
    },
    firstRow: {
      marginTop: wp(2),
      width: wp(90),
      alignSelf: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    text: {
      width: wp(65),
    },
    cartView: {
      backgroundColor: theme.color.cartColor,
      height: hp(5),
      width: wp(10),
      justifyContent: 'center',
      borderRadius: theme.radius.radius1,
    },
    cartIcon: {
      fontSize: theme.size.large,
      color: theme.color.textWhite,
      alignSelf: 'center',
    },
    searchbar: {
      alignSelf: 'center',
      backgroundColor: theme.color.backgroundColor,
      marginTop: wp(4),
      width: wp(90),
      height: hp(5),
      flexDirection: 'row',
      borderRadius: theme.radius.radius1,
      paddingHorizontal: wp(2),
      alignItems: 'center',
    },
    searchIcon: {
      color: theme.color.textBlue,
      fontSize: theme.size.medium,
    },
    searchText: {
      width: wp(70),
      marginLeft: wp(1),
    },
    filterIcon: {
      color: theme.color.primaryColor,
      fontSize: theme.size.medium,
      marginLeft: wp(3),
    },
  });
  return styles;
};
