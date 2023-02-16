import React from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const NotificationDetail = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Feather name="chevron-left" style={styles.backIcon} />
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
          <Feather name="clock" style={styles.clock} />
          <Text style={styles.timeText}>{route.params.time}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default NotificationDetail;
