import React from 'react';
import {useEffect} from 'react';
import {
  Image,
  ScrollView,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../../Custom/CustomHeader';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import {useSelector} from 'react-redux';
import createStyle from './styles';
import {ActivityIndicator} from 'react-native';
import Snackbar from 'react-native-snackbar';
import {useIsFocused} from '@react-navigation/native';
import {useState} from 'react';
import {baseUrl} from '../../Constants';
import {heightPercentageToDP} from 'react-native-responsive-screen';
const MyCourseScreen = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const reducerData = useSelector(state => state.reducer.token);
  const user = useSelector(state => state.reducer.user);
  const [data, setData] = useState();
  const [PreviousCourse, setPreviousCourse] = useState();
  const isFocused = useIsFocused();
  const [MyCourses, MyCourseResponse] = usePostMutation();

  useEffect(() => {
    isFocused && handleMyCourse();
  }, [isFocused]);

  const handleMyCourse = async () => {
    let url = 'get_student_courses';
    let method = 'GET';
    let token = reducerData;
    try {
      let Temp = await MyCourses({url, method, token}).unwrap();
      if (Temp.status == 200) {
        setData(Temp?.data?.current_courses);
        setPreviousCourse(Temp?.data?.previous_courses);
      } else {
        Snackbar.show({
          text: Temp?.message,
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
    <View style={styles.screenContainer} showsVerticalScrollIndicator={false}>
      <Header
        text={<Text style={styles.nameText}>Hi {user?.full_name} </Text>}
        leftIcon
        onFavouriteScreen={() => navigation.navigate('Favourite')}
        rightIcon
        onBellPress={() => navigation.navigate('Notification')}
        subText={<Text style={styles.startText}>Lets Start Learning</Text>}
      />
      {MyCourseResponse.isLoading ? (
        <ActivityIndicator
          color={styles.indicatorColor}
          style={styles.indicator}
          size="large"
        />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.weekRow}>My Courses</Text>
          <FlatList
            horizontal={true}
            ListEmptyComponent={
              <View style={styles.noDataView}>
                <Image
                  source={require('../../../assets/images/noData.png')}
                  style={styles.noData}
                />
                <Text style={styles.noDataText}>Add course First</Text>
              </View>
            }
            contentContainerStyle={{
              marginHorizontal: 10,
              padding: 5,
              marginTop: heightPercentageToDP(2),
            }}
            showsHorizontalScrollIndicator={false}
            data={data}
            renderItem={({item}) => {
              return (
                <View style={styles.myCourseContainer}>
                  <Image
                    source={{uri: baseUrl.base + item.poster}}
                    style={styles.courseImage}
                    imageStyle={{borderRadius: 25}}
                  />
                  <TouchableOpacity
                    style={styles.courseIntro}
                    onPress={() =>
                      navigation.navigate('videoScreen', {
                        courseId: item.id,
                      })
                    }>
                    <Text numberOfLines={1} style={styles.courseTitle}>
                      {item.title}
                    </Text>
                    <Text style={styles.courseTime}>{item.playing_time}</Text>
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
            ListEmptyComponent={
              <View style={styles.noDataView}>
                <Image
                  source={require('../../../assets/images/noData.png')}
                  style={styles.noData}
                />
                <Text style={styles.noDataText}>
                  No Previous Data Available
                </Text>
              </View>
            }
            data={PreviousCourse}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('videoScreen', {
                      courseId: item.id,
                    })
                  }
                  style={styles.previousItemView}>
                  <Image
                    source={{uri: baseUrl.base + item.poster}}
                    style={styles.previousImage}
                  />
                  <View style={styles.textView}>
                    <Text numberOfLines={1} style={styles.textHeading}>
                      {item.course_level}
                    </Text>
                    <Text numberOfLines={1} style={styles.textDescription}>
                      {item.title}
                    </Text>
                  </View>
                  <Ionicons name="arrow-forward" style={styles.arrowIcon} />
                </TouchableOpacity>
              );
            }}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default MyCourseScreen;
