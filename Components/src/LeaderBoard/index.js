import React, {useEffect} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import Snackbar from 'react-native-snackbar';
import {usePostMutation} from '../../Services';

const LeaderBoard = ({navigation, route}) => {
  const reducerData = useSelector(state => state.reducer.token);
  const styles = useThemeAwareObject(createStyle);
  const [leaderBoard, setLeaderBoard] = usePostMutation();

  const pointsData = [
    {
      userImage: require('../../../assets/faces/face5.jpg'),
      name: 'App Lab',
      strength: '33.33',
      review: '60',
    },
    {
      userImage: require('../../../assets/faces/face7.jpg'),
      name: 'Jannatul Rimi',
      strength: '21.09',
      review: '60',
    },
    {
      userImage: require('../../../assets/faces/face6.jpg'),
      name: 'Abubakar',
      strength: '10.00',
      review: '50',
    },
    {
      userImage: require('../../../assets/faces/face8.jpg'),
      name: 'Naeem Khan',
      strength: '0.00',
      review: '30',
    },
    {
      userImage: require('../../../assets/faces/face5.jpg'),
      name: 'App Lab',
      strength: '33.33',
      review: '60',
    },
    {
      userImage: require('../../../assets/faces/face7.jpg'),
      name: 'Jannatul Rimi',
      strength: '21.09',
      review: '60',
    },
    {
      userImage: require('../../../assets/faces/face6.jpg'),
      name: 'Abubakar',
      strength: '10.00',
      review: '50',
    },
    {
      userImage: require('../../../assets/faces/face8.jpg'),
      name: 'Naeem Khan',
      strength: '0.00',
      review: '30',
    },
  ];
  console.log('Course Id', route?.params?.courseId);

  useEffect(() => {
    getLeaderBoard();
  }, []);
  const getLeaderBoard = async () => {
    let url = 'student_course_leaderboard';
    let method = 'POST';
    let token = reducerData;
    let data = {course_id: route.params?.courseId};
    try {
      let temp = await leaderBoard({
        url,
        method,
        body: data,
        token,
      }).unwrap();
      if (temp.status == 200) {
        console.log('Api hit:::', temp?.data?.leaderboard);
      } else {
        Snackbar.show({
          text: temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      console.log('error', e);
      Snackbar.show({
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.headerView}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Ionicons name="ios-chevron-back" style={styles.cross} />
        </TouchableOpacity>
        <View style={styles.topLeadersView}>
          <View style={styles.secondTopperView}>
            <Text style={styles.rankText}>2nd</Text>
            <Image
              style={styles.imageView}
              resizeMode={'contain'}
              source={require('../../../assets/faces/face4.jpg')}
            />
            <View style={styles.nameView}>
              <Text numberOfLines={1} style={styles.topperName}>
                jon Doe
              </Text>
            </View>
            <View style={styles.pointView}>
              <Ionicons name="md-star-outline" style={styles.pointText} />
              <Text style={styles.pointText}>2406</Text>
            </View>
          </View>
          <View style={styles.secondTopperView}>
            <Text style={styles.rankText}>1st</Text>
            <Image
              resizeMode={'contain'}
              style={styles.imageViewFirst}
              source={require('../../../assets/faces/face3.jpg')}
            />
            <View style={styles.nameView}>
              <Text numberOfLines={1} style={styles.topperName}>
                Camil Jonas
              </Text>
            </View>
            <View style={styles.pointView}>
              <Ionicons name="md-star-outline" style={styles.pointText} />
              <Text style={styles.pointText}>2406</Text>
            </View>
          </View>
          <View style={styles.secondTopperView}>
            <Text style={styles.rankText}>3rd</Text>
            <Image
              style={styles.imageView}
              resizeMode={'contain'}
              source={require('../../../assets/faces/face1.jpg')}
            />
            <View style={styles.nameView}>
              <Text numberOfLines={1} style={styles.topperName}>
                Hamza Shah
              </Text>
            </View>
            <View style={styles.pointView}>
              <Ionicons name="md-star-outline" style={styles.pointText} />
              <Text style={styles.pointText}>2406</Text>
            </View>
          </View>
        </View>
      </View>
      <FlatList
        style={styles.flatList}
        data={pointsData}
        renderItem={({item}) => {
          return (
            <View style={styles.dataView}>
              <Image
                source={(uri = item.userImage)}
                style={styles.flatListImage}
              />
              <View style={styles.infoView}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.strength}>
                  Strength {'  '}
                  {item.strength}
                </Text>
              </View>
              <Ionicons name="md-star" style={styles.ratings} />
              <Text style={styles.ratingText}> {item.review}</Text>
            </View>
          );
        }}
      />
    </ScrollView>
  );
};

export default LeaderBoard;
