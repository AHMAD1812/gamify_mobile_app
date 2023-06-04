import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import Text from '../../Custom/CustomText';
import TextInput from '../../Custom/CustomTextInput';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useThemeAwareObject} from '../../Theme';
import Snackbar from 'react-native-snackbar';
import createStyle from './styles';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import {useIsFocused} from '@react-navigation/native';

const Search = ({navigation}) => {
  const reducerData = useSelector(state => state.reducer.token);
  const [Courses, responseInfo] = usePostMutation();
  const [SearchCourse, Searchresponse] = usePostMutation();
  const [searchShow, setSearchShow] = useState(false);
  const [Search, setSearch] = useState(false);
  const isFocused = useIsFocused();
  const [data, setData] = useState();
  const styles = useThemeAwareObject(createStyle);
  useEffect(() => {
    isFocused && getCourses();
  }, [isFocused]);
  useEffect(() => {
    if (!Search) {
      getCourses();
    }
  }, [Search]);
  const SearchCourses = async () => {
    let url = 'search_courses';
    let method = 'POST';
    let token = reducerData;
    let body = {search: Search};
    try {
      let Temp = await SearchCourse({url, method, body, token}).unwrap();
      if (Temp.status == 200) {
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
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  const getCourses = async () => {
    let url = 'get_courses';
    let method = 'GET';
    let token = reducerData;
    try {
      let Temp = await Courses({url, method, token}).unwrap();
      if (Temp?.status == 200) {
        setData(Temp?.data);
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
    <View style={styles.screenContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="ios-chevron-back" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.topHeading}>All Courses</Text>
      </View>
      <View>
        <View style={styles.searchbar}>
          <Ionicons
            onPress={() => navigation.navigate('SearchFile')}
            name="search"
            style={styles.searchIcon}
          />

          <TextInput
            textContainer={styles.searchText}
            placeholderTextColor={styles.placeholderTextColor}
            placeholder="Search Course Name"
            value={Search}
            onChangeText={value => setSearch(value)}
          />
        </View>
        <TouchableOpacity
          onPress={() => SearchCourses()}
          style={styles.searchBtn}>
          <Text style={{color: 'white'}}>Search</Text>
        </TouchableOpacity>
      </View>
      {!responseInfo?.isLoading ? (
        <FlatList
          data={data}
          ListEmptyComponent={() => (
            <View style={styles.emptyView}>
              <Image
                style={styles.image}
                source={require('../../../assets/images/Favourite.png')}
              />
              <Text style={styles.emptyText}>No Data Found</Text>
            </View>
          )}
          contentContainerStyle={{flexGrow: 1}}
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
                  <Text style={styles.ratings}>4.9</Text>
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
      ) : (
        <ActivityIndicator
          color={styles.indicatorColor}
          style={styles.indicator}
          size="large"
        />
      )}
    </View>
  );
};

export default Search;
