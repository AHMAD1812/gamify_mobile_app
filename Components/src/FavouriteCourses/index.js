import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Text from '../../Custom/CustomText';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useThemeAwareObject} from '../../Theme';
import Snackbar from 'react-native-snackbar';
import createStyle from './styles';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import {useIsFocused} from '@react-navigation/native';

const Favourite = ({navigation}) => {
  const reducerData = useSelector(state => state.reducer.token);
  const [Courses, responseInfo] = usePostMutation();
  const isFocused = useIsFocused();
  const [data, setData] = useState();
  const styles = useThemeAwareObject(createStyle);

  useEffect(() => {
    isFocused && getCourses();
  }, [isFocused]);

  const getCourses = async () => {
    let url = 'get_favourite_courses';
    let method = 'GET';
    let token = reducerData;
    try {
      let Temp = await Courses({url, method, token}).unwrap();
      if (Temp.status == 200) {
        console.log('Favorites', Temp);
        setData(Temp.data);
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  return (
    <View style={styles.screenContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="ios-chevron-back" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.topHeading}>Favourites</Text>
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
              <Text style={styles.emptyText}>
                First Add Your Favourite Courses
              </Text>
            </View>
          )}
          contentContainerStyle={{marginLeft: wp(3), flexGrow: 1, padding: 7}}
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

export default Favourite;
