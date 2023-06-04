import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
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
import {baseUrl} from '../../Constants';
import {heightPercentageToDP} from 'react-native-responsive-screen';
const LeaderBoard = ({navigation, route}) => {
  const reducerData = useSelector(state => state.reducer.token);
  const styles = useThemeAwareObject(createStyle);
  const [Data, setData] = useState([]);
  const [Top, setTop] = useState();
  const [Second, setSecond] = useState();
  const [Third, setThird] = useState();
  const [Others, setOthers] = useState([]);

  const [leaderBoard, setLeaderBoard] = usePostMutation();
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
        console.log(temp?.data?.leaderboard?.length);
        setData(temp?.data?.leaderboard);
        if (temp?.data?.leaderboard?.length >= 1) {
          setTop(temp?.data?.leaderboard[0]);
        }
        if (temp?.data?.leaderboard?.length >= 2) {
          setSecond(temp?.data?.leaderboard[1]);
        }
        if (temp?.data?.leaderboard?.length >= 3) {
          setThird(temp?.data?.leaderboard[2]);
        }
        if (temp?.data?.leaderboard?.length > 3) {
          var temp_others = temp?.data?.leaderboard.slice(3);
          setOthers(temp_others);
        }
      } else {
        Snackbar.show({
          text: temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
    } catch (e) {
      console.log(e);
      Snackbar.show({
        text: 'Network Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  return (
    <View style={styles.mainContainer}>
      {setLeaderBoard?.isLoading ? (
        <ActivityIndicator
          color={styles.indicatorColor}
          style={{
            justifyContent: 'center',
            alignContent: 'center',
            marginTop: heightPercentageToDP(50),
          }}
          size="large"
        />
      ) : (
        <>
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
                  source={
                    Second?.student?.profile_img
                      ? {uri: baseUrl.base + Second?.student?.profile_img}
                      : require('../../../assets/images/user.png')
                  }
                />
                <View style={styles.nameView}>
                  <Text numberOfLines={1} style={styles.topperName}>
                    {Second?.student?.full_name ?? 'no-User'}
                  </Text>
                </View>
                <View style={styles.pointView}>
                  <Ionicons name="md-star-outline" style={styles.pointText} />
                  <Text style={styles.pointText}>{Second?.score ?? 0}</Text>
                </View>
              </View>
              <View style={styles.secondTopperView}>
                <Text style={styles.rankText}>1st</Text>
                <Image
                  resizeMode={'contain'}
                  style={styles.imageViewFirst}
                  source={
                    Top?.student?.profile_img
                      ? {uri: baseUrl.base + Top?.student?.profile_img}
                      : require('../../../assets/images/user.png')
                  }
                />
                <View style={styles.nameView}>
                  <Text numberOfLines={1} style={styles.topperName}>
                    {Top?.student?.full_name ?? 'no-User'}
                  </Text>
                </View>
                <View style={styles.pointView}>
                  <Ionicons name="md-star-outline" style={styles.pointText} />
                  <Text style={styles.pointText}>{Top?.score ?? 0}</Text>
                </View>
              </View>
              <View style={styles.secondTopperView}>
                <Text style={styles.rankText}>3rd</Text>
                <Image
                  style={styles.imageView}
                  resizeMode={'contain'}
                  source={
                    Third?.student?.profile_img
                      ? {uri: baseUrl.base + Third?.student?.profile_img}
                      : require('../../../assets/images/user.png')
                  }
                />
                <View style={styles.nameView}>
                  <Text numberOfLines={1} style={styles.topperName}>
                    {Third?.student?.full_name ?? 'no-User'}
                  </Text>
                </View>
                <View style={styles.pointView}>
                  <Ionicons name="md-star-outline" style={styles.pointText} />
                  <Text style={styles.pointText}>{Third?.score ?? 0}</Text>
                </View>
              </View>
            </View>
          </View>
          <FlatList
            style={styles.flatList}
            ListEmptyComponent={
              <View style={styles.noDataView}>
                <Image
                  source={require('../../../assets/images/noData.png')}
                  style={styles.noData}
                />
                <Text style={styles.noDataText}>No Data </Text>
              </View>
            }
            data={Others}
            renderItem={({item}) => {
              return (
                <View style={styles.dataView}>
                  <Image
                    source={
                      item?.student?.profile_img
                        ? {uri: baseUrl.base + item?.student?.profile_img}
                        : require('../../../assets/images/user.png')
                    }
                    style={styles.flatListImage}
                  />
                  <View style={styles.infoView}>
                    <Text style={styles.name}>{item.student?.full_name}</Text>
                  </View>
                  <Ionicons name="md-star" style={styles.ratings} />
                  <Text style={styles.ratingText}> {item?.score}</Text>
                </View>
              );
            }}
          />
        </>
      )}
    </View>
  );
};

export default LeaderBoard;
