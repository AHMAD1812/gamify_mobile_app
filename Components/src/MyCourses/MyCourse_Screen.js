import React from 'react';
import {styles} from '../MyCourses/styles';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import ICON from 'react-native-vector-icons/EvilIcons';
import Text from '../../Custom/CustomText';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
const MyCourse_Screen = ({navigation}) => {
  const Data = [
    {
      image:
        'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
      Title: 'Android Development',
      Time: '1:10:5',
    },
    {
      image:
        'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
      Title: 'UIUX Design',
      Time: '1:10:5',
    },
    {
      image:
        'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8V2ViJTIwRGV2ZWxvcG1lbnR8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60',
      Title: 'Web Development',
      Time: '1:10:5',
    },
    {
      image:
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
      Title: 'Marketing',
      Time: '1:10:5',
    },
    {
      image:
        'https://media.istockphoto.com/id/1354397311/photo/top-view-of-laptop-with-text-python.jpg?b=1&s=170667a&w=0&k=20&c=8Umw4ppPIo6F9hySZBBTrhff6MRRLsqCbYw9juYZHrQ=',
      Title: 'Python',
      Time: '1:10:5',
    },
    {
      image:
        'https://media.istockphoto.com/id/1387900612/photo/automation-data-analytic-with-robot-and-digital-visualization-for-big-data-scientist.jpg?b=1&s=170667a&w=0&k=20&c=y04l1VybMF6_DfQqJD9s675R9DCxGr9dOnGrFCDEpxI=',
      Title: 'Artificial Intelligence',
      Time: '1:10:5',
    },
  ];
  return (
    <View style={styles.screenContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.bottomContainer}>
          <View style={styles.top_Icons}>
            <Text style={styles.text}>Hi Hamza</Text>
            <View style={styles.setWidth}>
              <Card style={styles.icon_card}>
                <TouchableOpacity>
                  <ICON name="cart" style={styles.icon} />
                </TouchableOpacity>
              </Card>
              <Card style={styles.icon_card}>
                <TouchableOpacity>
                  <ICON name="bell" style={styles.icon} />
                </TouchableOpacity>
              </Card>
            </View>
          </View>
          <Text style={styles.text2}>Lets Start Learning</Text>
        </View>
        <View style={styles.bottomContainer2}>
          <View style={styles.week_Row}>
            <Text style={styles.week_Row_txt1}>My Courses</Text>
          </View>
          <FlatList
            horizontal={true}
            contentContainerStyle={{marginLeft: 7, padding: 7}}
            showsHorizontalScrollIndicator={false}
            data={Data}
            renderItem={({item}) => {
              return (
                <View style={styles.container1}>
                  <View style={styles.container1_Image}>
                    <Image
                      source={{uri: item.image}}
                      style={styles.container1_Image}
                      imageStyle={{borderRadius: 25}}
                    />
                  </View>
                  <View style={styles.nested_Card}>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('videoplayer')}>
                      <Text numberOfLines={2} style={styles.nested_Card_Text1}>
                        {item.Title}
                      </Text>
                      <Text style={styles.nested_Card_Text2}>{item.Time}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
          <View style={styles.categories_Row}>
            <Text style={styles.week_Row_txt1}>Previous items</Text>
            <TouchableOpacity>
              <Text style={styles.week_Row_txt2}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            contentContainerStyle={{marginLeft: 7, padding: 7}}
            data={Data}
            renderItem={({item}) => {
              return (
                <View style={styles.bottom_Card_Container}>
                  <View style={styles.cardView}>
                    <Image
                      source={{uri: item.image}}
                      style={styles.bottom_Card_Image}
                    />
                    <View style={styles.bottom_Card_Text}>
                      <Text numberOfLines={1} style={styles.bottom_Card_Text1}>
                        SEO like a pro
                      </Text>
                      <Text numberOfLines={1} style={styles.bottom_Card_Text2}>
                        {item.Title}
                      </Text>
                    </View>
                  </View>
                  <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default MyCourse_Screen;
