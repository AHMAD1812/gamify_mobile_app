import moment from 'moment';
import React from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const NotificationDetail = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Ionicons name="ios-chevron-back" style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.heading}>Notification Details</Text>
      </View>

      <View style={styles.notificationView}>
        <View style={styles.textView}>
          <View style={styles.text}>
            <Text style={styles.notification}>{route.params.notification}</Text>
          </View>
        </View>
        <View style={styles.time}>
          <Ionicons name="ios-time-outline" style={styles.clock} />
          <Text style={styles.timeText}>
            {' '}
            {moment(route.params?.time).startOf('hour').fromNow()}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default NotificationDetail;
