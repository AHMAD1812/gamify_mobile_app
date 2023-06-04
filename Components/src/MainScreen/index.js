import React, {useEffect, useState} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import StatusBar from '../../Custom/CustomStatusBar';
import Text from '../../Custom/CustomText';
import Header from '../../Custom/CustomHeader';
import {useThemeAwareObject} from '../../Theme';
import Snackbar from 'react-native-snackbar';
import createStyle from './styles';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import {ActivityIndicator} from 'react-native';
import {useIsFocused} from '@react-navigation/native';

const MainScreen = ({navigation}) => {
  const reducerData = useSelector(state => state.reducer.token);
  const user = useSelector(state => state.reducer.user);
  const [searchData, setSearhData] = useState('');
  const [Courses, responseInfo] = usePostMutation();
  const [data, setData] = useState();
  const [category, setCategory] = useState();
  const styles = useThemeAwareObject(createStyle);
  const isFocused = useIsFocused();
  const [getid, setId] = useState();
  const [allCategories, categoriesResponse] = usePostMutation();
  const handleSearch = term => {
    setSearhData(term);
  };
  useEffect(() => {
    isFocused && getCourses();
    isFocused && getCategories();
  }, [isFocused]);

  const getCourses = async () => {
    let url = 'get_courses';
    let method = 'GET';
    let token = reducerData;
    try {
      let Temp = await Courses({url, method, token}).unwrap();
      if (Temp.status == 200) {
        console.log('Temp:::::::', Temp?.data);
        setData(Temp.data);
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
  const getCategories = async () => {
    let url = 'get_categories';
    let method = 'GET';
    let token = reducerData;
    try {
      let Temp = await allCategories({url, method, token}).unwrap();
      if (Temp.status == 200) {
        setCategory(Temp.data);
      } else {
        Snackbar.show({
          text: Temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch {
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <View style={styles.screenContainer}>
      <Header
        leftIcon
        onFavouriteScreen={() => navigation.navigate('Favourite')}
        rightIcon
        onBellPress={() => navigation.navigate('Notification')}
        text={<Text style={styles.nameHeading}>Hi {user?.full_name}</Text>}
        subText={<Text style={styles.startText}>Lets Start Learning</Text>}
        searchBar
        // onSearchBarPress={() => navigation.navigate('SearchFile')}
        value={searchData}
        onChangeText={handleSearch}
        onSearch={() => navigation.navigate('SearchFile')}
        onFilterPress={() => navigation.navigate('SearchFile')}
      />
      {responseInfo?.isLoading ? (
        <ActivityIndicator
          color={styles.indicatorColor}
          style={styles.indicator}
          size="large"
        />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <StatusBar backgroundColor={styles.statusbarColor} />

          <View style={styles.weekView}>
            <Text style={styles.weekText}>This Week</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal={true}
            data={data}
            ListEmptyComponent={
              <View style={styles.noDataView}>
                <Image
                  source={require('../../../assets/images/noData.png')}
                  style={styles.noData}
                />
                <Text style={styles.noDataText}>No Data Found</Text>
              </View>
            }
            contentContainerStyle={{marginLeft: wp(3), padding: 7}}
            showsHorizontalScrollIndicator={false}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  onFocus={false}
                  onPress={() =>
                    navigation.navigate('CourseDetail', {data: item.id})
                  }
                  style={styles.courseView}>
                  <View style={styles.ratingView}>
                    <Image
                      source={{
                        uri: 'https://img.freepik.com/free-vector/start_53876-25533.jpg?w=2000',
                      }}
                      style={styles.starImage}
                    />
                    <Text style={styles.ratings}>
                      {item?.course_rating_avg_rating
                        ? item?.course_rating_avg_rating?.toFixed(1)
                        : '0'}
                    </Text>
                  </View>
                  <Image
                    source={{uri: baseUrl.base + item.poster}}
                    style={styles.courseImage}
                  />
                  <Text numberoflines={2} style={styles.courseHeading}>
                    {item.title}
                  </Text>
                  <Text style={styles.instructorName}>Hamza Shah</Text>
                  <Text style={styles.coursePrice}>{item.playing_time}</Text>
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
            data={category}
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            renderItem={({item}) => {
              return (
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('SearchFile', {category: item?.name})
                  }
                  style={styles.categoriesView}>
                  <Image
                    source={{uri: baseUrl.base + item.image}}
                    style={styles.categoriesImage}
                  />
                  <Text style={styles.categoriesText}>{item.name}</Text>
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
            ListEmptyComponent={
              <View style={styles.noDataView}>
                <Image
                  source={require('../../../assets/images/noData.png')}
                  style={styles.noData}
                />
                <Text style={styles.noDataText}>No Data Found</Text>
              </View>
            }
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
                    source={{uri: baseUrl.base + item.poster}}
                    style={styles.popularCourseImage}
                  />
                  <View style={styles.popularCourseTextView}>
                    <Text numberOfLines={1} style={styles.popularCourseText}>
                      {item.title}
                    </Text>
                  </View>
                  <Text style={styles.popularCourseTime}>
                    {item.playing_time}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default MainScreen;
