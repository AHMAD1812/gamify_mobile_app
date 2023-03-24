import React, {useEffect, useState} from 'react';
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Image,
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {usePostMutation} from '../../Services';
import Snackbar from 'react-native-snackbar';
import {useSelector} from 'react-redux';
import moment from 'moment/moment';
const NotificationScreen = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);

  const [getNotificationApi, responseInfo] = usePostMutation();
  const Token = useSelector(state => state.reducer.token);
  const [notification, setNotification] = useState([]);

  useEffect(() => {
    getNotification();
  }, []);
  const getNotification = async () => {
    let url = 'get_notifications';
    let method = 'GET';
    let token = Token;
    try {
      let temp = await getNotificationApi({url, method, token}).unwrap();
      if (temp.status == 200) {
        setNotification(temp?.data);
      } else {
        Snackbar.show({
          text: temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <View style={styles.iconView}>
          <TouchableOpacity onPress={() => navigation.pop()}>
            <Ionicons name="ios-chevron-back" style={styles.backIcon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.heading}>Notifications</Text>
      </View>
      {responseInfo?.isLoading ? (
        <ActivityIndicator
          color={styles.indicatorColor}
          style={styles.indicatorStyle}
          size="large"
        />
      ) : (
        <FlatList
          style={styles.flatList}
          ListEmptyComponent={
            <View style={styles.noDataView}>
              <Image
                source={require('../../../assets/images/noData.png')}
                style={styles.noData}
              />
              <Text style={styles.noDataText}>No Notification Available </Text>
            </View>
          }
          data={notification}
          renderItem={({item}) => {
            return (
              <View style={styles.notificationView}>
                <View style={styles.textView}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('NotificationDetail', {
                        notification: item.message,
                        time: item.created_at,
                      })
                    }
                    style={styles.text}>
                    <Text numberOfLines={3} style={styles.notification}>
                      {item.message}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Ionicons name="ios-close-outline" style={styles.cross} />
                  </TouchableOpacity>
                </View>
                <View style={styles.time}>
                  <Ionicons name="ios-time-outline" style={styles.clock} />
                  <Text style={styles.timeText}>
                    {moment(item?.created_at).startOf('hour').fromNow()}
                  </Text>
                </View>
              </View>
            );
          }}
        />
      )}
    </ScrollView>
  );
};
export default NotificationScreen;
