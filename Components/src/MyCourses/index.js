import React from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {Card} from 'react-native-paper';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const MyCourseScreen = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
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
    <ScrollView
      style={styles.screenContainer}
      showsVerticalScrollIndicator={false}>
      <View style={styles.topContainer}>
        <View style={styles.topView}>
          <Text numberOfLines={1} style={styles.nameText}>
            Hi Hamza
          </Text>
          <TouchableOpacity style={styles.heartIcon}>
            <EvilIcons name="cart" style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.heartIcon}>
            <EvilIcons name="bell" style={styles.icon} />
          </TouchableOpacity>
        </View>
        <Text style={styles.sartText}>Lets Start Learning</Text>
      </View>
      <Text style={styles.weekRow}>My Courses</Text>
      <FlatList
        horizontal={true}
        contentContainerStyle={{marginHorizontal: 10, padding: 5}}
        showsHorizontalScrollIndicator={false}
        data={Data}
        renderItem={({item}) => {
          return (
            <View style={styles.myCourseContainer}>
              <Image
                source={{uri: item.image}}
                style={styles.courseImage}
                imageStyle={{borderRadius: 25}}
              />
              <TouchableOpacity
                style={styles.courseIntro}
                onPress={() => navigation.navigate('videoScreen')}>
                <Text numberOfLines={2} style={styles.courseTitle}>
                  {item.Title}
                </Text>
                <Text style={styles.courseTime}>{item.Time}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
      <View style={styles.weekView}>
        <Text style={styles.previousText}>Previous items</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        contentContainerStyle={{marginLeft: 7, padding: 7}}
        data={Data}
        renderItem={({item}) => {
          return (
            <View style={styles.previousItemView}>
              <Image source={{uri: item.image}} style={styles.previousImage} />
              <View style={styles.textView}>
                <Text numberOfLines={1} style={styles.textHeading}>
                  SEO like a pro
                </Text>
                <Text numberOfLines={1} style={styles.textDescription}>
                  {item.Title}
                </Text>
              </View>
              <Ionicons name="arrow-forward" style={styles.arrowIcon} />
            </View>
          );
        }}
      />
    </ScrollView>
  );
};

export default MyCourseScreen;
