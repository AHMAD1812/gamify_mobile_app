import React, {useState} from 'react';
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const NotificationScreen = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const notificationData = [
    {
      notification: 'No Comment',
      time: '8 Nov,2021',
    },
    {
      notification:
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa',
      time: '4 jan,2023',
    },
    {
      notification:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      time: '8 feb 2023',
    },
    {
      notification:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      time: '10 Dec,2022',
    },
    {
      notification:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      time: ' 2 March,2019',
    },
    {
      notification:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
      time: '15 Feb,2021',
    },
  ];
  const [data, setData] = useState(notificationData);
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <View style={styles.iconView}>
          <TouchableOpacity onPress={() => navigation.pop()}>
            <Ionicons name="ios-chevron-back" style={styles.backIcon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setData('')}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.heading}>Notifications</Text>
      </View>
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
        data={data}
        renderItem={({item}) => {
          return (
            <View style={styles.notificationView}>
              <View style={styles.textView}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('NotificationDetail', {
                      notification: item.notification,
                      time: item.time,
                    })
                  }
                  style={styles.text}>
                  <Text numberOfLines={3} style={styles.notification}>
                    {item.notification}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Ionicons name="ios-close-outline" style={styles.cross} />
                </TouchableOpacity>
              </View>
              <View style={styles.time}>
                <Ionicons name="ios-time-outline" style={styles.clock} />
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
            </View>
          );
        }}
      />
    </ScrollView>
  );
};
export default NotificationScreen;
