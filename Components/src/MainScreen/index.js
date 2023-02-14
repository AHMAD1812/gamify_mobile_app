import React, {useEffect, useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import StatusBar from '../../Custom/CustomStatusBar';
import Text from '../../Custom/CustomText';
import Header from '../../Custom/CustomHeader';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';

const MainScreen = ({navigation}) => {
  const reducerData = useSelector(state => state.reducer.token);
  // console.log('ReducerData', reducerData);
  const [searchData, setSearhData] = useState('');
  const Data = [
    {
      image:
        'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'Mobile Development ',
      name: 'Hamza Shah',
      rating: '4.9',
      Price: '$75.00',
    },
    {
      image:
        'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'UIUX Design',
      name: 'Ahmad Imran',
      rating: '4.5',
      Price: '$75.00',
    },
    {
      image:
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
      startimage:
        'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
      heading: 'Marketing',
      name: 'Farhan Tariq',
      rating: '4.0',
      Price: '$75.00',
    },
  ];
  const DATA = [
    {
      title: 'Mobile Development',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8YW5kcm9pZCUyMGFwcCUyMGRldmVsb3BtZW50fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
    },
    {
      title: 'Illustration',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1141314072/photo/books-of-training-and-development-in-front-grey-wall.jpg?b=1&s=170667a&w=0&k=20&c=SKtEPltRjZ0BiQTpWXAa5hlDGgQBZsa0v0Swh5qbkX8=',
    },
    {
      title: 'UIUX Design',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1658204212985-e0126040f88f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=862&q=80',
    },
    {
      title: 'Graphics Design',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1280385511/photo/colorful-background.jpg?b=1&s=170667a&w=0&k=20&c=MuV8KwtwQ7Zc7wN5SoGyS0IcBKGCp8GvtQi-MwNdjzM=',
    },
    {
      title: 'Marketting',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=876&q=80',
    },
    {
      title: 'Article Writting',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1657615291686-faf7df10b1c8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OHx8QXJ0aWNhbCUyMFdyaXR0aW5nfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60',
    },
    {
      title: 'Web Development',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8V2ViJTIwRGV2ZWxvcG1lbnR8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60',
    },
    {
      title: 'Python',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1354397311/photo/top-view-of-laptop-with-text-python.jpg?b=1&s=170667a&w=0&k=20&c=8Umw4ppPIo6F9hySZBBTrhff6MRRLsqCbYw9juYZHrQ=',
    },
    {
      title: 'Artificial Intelligence',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1387900612/photo/automation-data-analytic-with-robot-and-digital-visualization-for-big-data-scientist.jpg?b=1&s=170667a&w=0&k=20&c=y04l1VybMF6_DfQqJD9s675R9DCxGr9dOnGrFCDEpxI=',
    },
    {
      title: 'Advance  Web',
      Time: '4:00',
      Price: '$75.00',
      image:
        'https://media.istockphoto.com/id/1190110382/photo/social-media-concept.jpg?b=1&s=170667a&w=0&k=20&c=trmjbgLOUGPniqhG6CQzavR8gjV8_FIvFKUkZY_lRuo=',
    },
  ];
  const [Courses, responseInfo] = usePostMutation();
  const [data, setData] = useState();
  const styles = useThemeAwareObject(createStyle);
  const [getid, setId] = useState();
  const handleSearch = term => {
    setSearhData(term);
  };
  useEffect(() => {
    getCourses();
  }, []);

  const getCourses = async () => {
    let url = 'get_courses';
    let method = 'GET';
    let token = reducerData;
    try {
      let Temp = await Courses({url, method, token}).unwrap();
      if (Temp.status == 200) {
        setData(Temp.data);
      }
    } catch (e) {
      console.log('Error', e);
    }
  };
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.screenContainer}>
      <StatusBar backgroundColor={styles.statusbarColor} />
      <Header
        leftIcon
        rightIcon
        onBellPress={() => navigation.navigate('Notification')}
        text={<Text style={styles.nameHeading}>Hi Hamza</Text>}
        subText={<Text style={styles.startText}>Lets Start Learning</Text>}
        searchBar
        value={searchData}
        onChangeText={handleSearch}
        onFilterPress={() => navigation.navigate('FilterScreen')}
      />

      <View style={styles.weekView}>
        <Text style={styles.weekText}>This Week</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal={true}
        data={Data}
        contentContainerStyle={{marginLeft: wp(3), padding: 7}}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) => {
          return (
            <TouchableOpacity
              onFocus={false}
              onPress={() => navigation.navigate('CourseDetail', {Data: item})}
              style={styles.courseView}>
              <View style={styles.ratingView}>
                <Image
                  source={{
                    uri: item.startimage,
                  }}
                  style={styles.starImage}
                />
                <Text style={styles.ratings}>{item.rating}</Text>
              </View>
              <Image source={{uri: item.image}} style={styles.courseImage} />
              <Text numberoflines={2} style={styles.courseHeading}>
                {item.heading}
              </Text>
              <Text style={styles.instructorName}>{item.name}</Text>
              <Text style={styles.coursePrice}>{item.Price}</Text>
            </TouchableOpacity>
          );
        }}
      />
      <View style={styles.weekView}>
        <Text style={styles.weekText}>Categories</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        contentContainerStyle={{marginLeft: 7, padding: 7}}
        data={DATA}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        renderItem={({item}) => {
          return (
            <TouchableOpacity style={styles.categoriesView}>
              <Image
                source={{uri: item.image}}
                style={styles.categoriesImage}
              />
              <Text style={styles.categoriesText}>{item.title}</Text>
            </TouchableOpacity>
          );
        }}
      />
      <View style={styles.weekView}>
        <Text style={styles.weekText}>Popular Courses</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={data}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          marginLeft: 7,
          padding: 7,
          marginTop: wp(3),
        }}
        renderItem={({item}) => {
          return (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CourseDetail', {data: item.id})
              }
              style={styles.popularCourseView}>
              <Image
                source={{uri: baseUrl.base + item.image}}
                style={styles.popularCourseImage}
              />
              <View style={styles.popularCourseTextView}>
                <Text numberOfLines={1} style={styles.popularCourseText}>
                  {item.title}
                </Text>
              </View>
              <Text style={styles.popularCourseTime}>{item.Time}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </ScrollView>
  );
};

export default MainScreen;
