import {View, StyleSheet, TouchableOpacity, TextInput} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Octicons from 'react-native-vector-icons/Octicons';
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
            <TouchableOpacity>
              <EvilIcons name="heart" style={[styles.cartIcon, props.style]} />
            </TouchableOpacity>
          </View>
        )}
        {props?.rightIcon && (
          <View style={styles.cartView}>
            <TouchableOpacity onPress={props?.onBellPress}>
              <EvilIcons name="bell" style={[styles.cartIcon, props.style]} />
            </TouchableOpacity>
          </View>
        )}
      </View>
      {props?.subText}
      {props?.searchBar && (
        <View style={styles.searchbar}>
          <Octicons
            // onPress={() => navigation.navigate('SearchFile')}
            name="search"
            style={styles.searchIcon}
          />

          <TextInput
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
            <Octicons name="filter" style={styles.filterIcon} />
          </TouchableOpacity>
        </View>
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
