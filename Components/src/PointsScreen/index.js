import React, {useState, useRef, useEffect} from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import Text from '../../Custom/CustomText';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import Feather from 'react-native-vector-icons/Feather';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Points = ({navigation}) => {
  const data = useSelector(state => state.reducer.user);
  console.log(data);
  const styles = useThemeAwareObject(createStyle);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerView} />
      <View style={styles.pointBackgrond}>
        <Image
          style={styles.userImage}
          source={{uri: baseUrl.base + data.profile_img}}
        />
        <Text numberOfLines={1} style={styles.userName}>
          {data.full_name}
        </Text>
        <View style={styles.pointView}>
          <View style={styles.points}>
            <Feather name="star" style={styles.pointsIcon} />
            <Text style={styles.pointsText}>Points</Text>
            <Text numberOfLines={1} style={styles.pointsText}>
              2014
            </Text>
          </View>
          <View style={styles.rank}>
            <Feather name="trending-up" style={styles.pointsIcon} />
            <Text style={styles.rankText}>Rank</Text>
            <Text numberOfLines={1} style={styles.pointsText}>
              #10
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Points;
