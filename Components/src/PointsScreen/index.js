import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  useWindowDimensions,
  View,
  TouchableOpacity,
} from 'react-native';
import {DonutChart} from 'react-native-circular-chart';
import Feather from 'react-native-vector-icons/Feather';
import MateriallIcons from 'react-native-vector-icons/MaterialIcons';
import {useSelector} from 'react-redux';
import {baseUrl} from '../../Constants';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';

const Points = ({navigation}) => {
  const data = useSelector(state => state.reducer.user);
  const styles = useThemeAwareObject(createStyle);
  const chartData = [
    {name: 'Correct', value: 128, color: styles.chart.backgroundColor},
    {name: 'Total', value: 405, color: styles.mainContainer.backgroundColor},
  ];
  const pointsData = [
    {title: 'QUIZ COMPLETED', score: '63'},
    {title: 'QUESTION ANSWERED', score: '405'},
    {title: 'CORRECT ANSWER', score: '128'},
    {title: 'INCORRECT ANSWER', score: '277'},
  ];

  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.headerView}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Feather name="x" style={styles.cross} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('LeaderBoard')}>
          <MateriallIcons name="leaderboard" style={styles.leaderBoard} />
        </TouchableOpacity>
      </View>
      <Image
        style={styles.userImage}
        source={{uri: baseUrl.base + data.profile_img}}
      />
      <Text numberOfLines={1} style={styles.userName}>
        {data.full_name}
      </Text>
      <View style={styles.pointView}>
        <View style={styles.points}>
          <Feather name="star" style={styles.pointsIcon} />
          <Text style={styles.pointsText}>Total Points</Text>
        </View>
        <Text numberOfLines={1} style={styles.pointsText}>
          2014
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
                <Text style={styles.flatlistScore}>{item.score}</Text>
              </View>
            );
          }}
        />
      </View>
      <View style={styles.totalView}>
        <View style={styles.strengthView}>
          <Text style={styles.strengthText}>Strength</Text>
          <Text style={styles.strength}>{(405 / 128).toFixed(3)}</Text>
        </View>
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
          animationType="slide"
        />
      </View>
    </ScrollView>
  );
};

export default Points;
