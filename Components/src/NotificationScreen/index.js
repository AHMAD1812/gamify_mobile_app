import React from 'react';
import {FlatList, Text, View} from 'react-native';
import {Card} from 'react-native-paper';
import createStyle from './styles';
import {useThemeAwareObject} from '../../Theme';
import {ScrollView} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {TouchableOpacity} from 'react-native';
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
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <View style={styles.iconView}>
          <TouchableOpacity onPress={() => navigation.pop()}>
            <Feather name="chevron-left" style={styles.backIcon} />
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.heading}>Notifications</Text>
      </View>
      <FlatList
        style={styles.flatList}
        data={notificationData}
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
                  <Feather name="x" style={styles.cross} />
                </TouchableOpacity>
              </View>
              <View style={styles.time}>
                <Feather name="clock" style={styles.clock} />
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
