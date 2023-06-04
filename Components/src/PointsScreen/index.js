import React, {useEffect} from 'react';
import {useState} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {DonutChart} from 'react-native-circular-chart';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import Snackbar from 'react-native-snackbar';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {ActivityIndicator} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';

const Points = ({navigation}) => {
  const [getPoints, responseInfo] = usePostMutation();
  const UserToken = useSelector(state => state.reducer.token);
  const data = useSelector(state => state.reducer.user);
  const styles = useThemeAwareObject(createStyle);
  const [Answer, setAnswer] = useState('0');
  const [TotalAnswer, setTotalAnswer] = useState('0');
  const [TotalScore, setTotalScore] = useState();
  const isFocused = useIsFocused();

  useEffect(() => {
    isFocused && GetScore();
  }, [isFocused]);
  // useEffect(() => {
  //   GetScore();
  // }, []);
  const GetScore = async () => {
    let url = 'user_stats';
    let method = 'GET';
    let token = UserToken;
    try {
      let Temp = await getPoints({url, method, token}).unwrap();
      if (Temp.status == 200) {
        console.log(Temp);
        setTotalScore(Temp?.data?.stats);
        setTotalAnswer(Temp?.data?.stats?.question_answered);
        setAnswer(Temp?.data?.stats?.correct_answered);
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
  const percentages = (
    (TotalScore?.correct_answered / TotalScore?.question_answered) *
    100
  ).toFixed(2);
  const pointsData = [
    {title: 'Total QUIZ ', score: TotalScore?.total_quiz},
    {title: 'QUESTION ANSWERED', score: TotalScore?.question_answered},
    {title: 'CORRECT ANSWER', score: TotalScore?.correct_answered},
    {title: 'INCORRECT ANSWER', score: TotalScore?.incorrect_answered},
  ];
  const chartData = [
    {
      name: 'Total',
      value: TotalAnswer,
      color: styles.mainContainer.backgroundColor,
    },
    {
      name: 'Correct',
      value: Answer,
      color: styles.chart.backgroundColor,
    },
  ];
  return (
    <>
      {responseInfo?.isLoading ? (
        <ActivityIndicator
          size={'large'}
          style={styles?.indicator}
          color={styles.indicatorColor}
        />
      ) : (
        <ScrollView style={styles.mainContainer}>
          <View style={styles.headerView}>
            <TouchableOpacity onPress={() => navigation.pop()}>
              <Ionicons name="md-close" style={styles.cross} />
            </TouchableOpacity>
          </View>
          <Image
            style={styles.userImage}
            // source={{uri: baseUrl.base + data.profile_img}}
            source={
              data.profile_img
                ? {uri: baseUrl.base + data.profile_img}
                : require('../../../assets/images/user.png')
            }
          />
          <Text numberOfLines={1} style={styles.userName}>
            {data.full_name}
          </Text>
          <View style={styles.pointView}>
            <View style={styles.points}>
              <Ionicons name="md-star-outline" style={styles.pointsIcon} />
              <Text style={styles.pointsText}>Total Points</Text>
            </View>
            <Text numberOfLines={1} style={styles.pointsText}>
              {TotalScore?.points ? TotalScore?.points : '0'}
            </Text>
          </View>

          <View style={styles.flatlist}>
            <FlatList
              contentContainerStyle={{
                alignItems: 'center',
              }}
              numColumns={2}
              data={pointsData}
              renderItem={({item}) => {
                return (
                  <View style={styles.flatListView}>
                    <Text style={styles.flatlistTitle}>{item.title}</Text>
                    {item?.score == null ? (
                      <Text style={styles.flatlistScore}>0</Text>
                    ) : (
                      <Text style={styles.flatlistScore}>{item.score}</Text>
                    )}
                  </View>
                );
              }}
            />
          </View>
          <View style={styles.totalView}>
            {/* <View style={styles.strengthView}> */}
            <Text style={styles.strengthText}>IQ</Text>
            <Text style={styles.strength}>
              {TotalScore?.question_answered == 0 ||
              TotalScore?.question_answered == null ||
              TotalScore?.correct_answered == 0 ||
              TotalScore?.correct_answered == null ||
              TotalScore?.incorrect_answered == null
                ? '0'
                : percentages}
              %
            </Text>
            {/* </View> */}

            {/* {TotalAnswer == '0' || TotalAnswer == null || Answer == null ? (
              <View style={{justifyContent: 'center'}}>
                <Text style={{color: 'black'}}>No Data Available</Text>
              </View>
            ) : (
              <DonutChart
                data={chartData}
                strokeWidth={10}
                radius={50}
                containerWidth={70 * 2}
                labelTitleStyle={styles.chartText}
                labelValueStyle={styles.chartText}
                containerHeight={60 * 2}
                containerStyle={styles.chartContainer}
                type="round"
                startAngle={0}
                endAngle={360}
                animationType="fade"
              />
            )} */}
          </View>
        </ScrollView>
      )}
    </>
  );
};

export default Points;
