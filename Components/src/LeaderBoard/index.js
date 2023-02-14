import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useSelector} from 'react-redux';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';

const LeaderBoard = ({navigation}) => {
  const data = useSelector(state => state.reducer.user);
  const styles = useThemeAwareObject(createStyle);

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

  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.headerView}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Feather name="chevron-left" style={styles.cross} />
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
              <Feather name="star" style={styles.pointText} />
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
              <Feather name="star" style={styles.pointText} />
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
              <Feather name="star" style={styles.pointText} />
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
              <AntDesign name="star" style={styles.ratings} />
              <Text style={styles.ratingText}> {item.review}</Text>
            </View>
          );
        }}
      />
    </ScrollView>
  );
};

export default LeaderBoard;
