import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import createStyle from './styles';
const VideoChat = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);

  const Messages = [
    {
      id: '1',
      userName: 'Hamza Shah',
      userImage: require('../../../assets/faces/face1.jpg'),
      messageItem: '4 mins Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '2',
      userName: 'Jawad',
      userImage: require('../../../assets/faces/face2.jpg'),
      messageItem: '10 mins Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '3',
      userName: 'Qaisar Rehan',
      userImage: require('../../../assets/faces/face3.jpg'),
      messageItem: '39 mins Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '4',
      userName: 'Arham Pasha',
      userImage: require('../../../assets/faces/face4.jpg'),
      messageItem: '3 hours Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '5',
      userName: 'Ahmad imran',
      userImage: require('../../../assets/faces/face5.jpg'),
      messageItem: '20 mins  Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '6',
      userName: 'Nasar',
      userImage: require('../../../assets/faces/face6.jpg'),
      messageItem: '20 mins  Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '7',
      userName: 'Faiqa',
      userImage: require('../../../assets/faces/face7.jpg'),
      messageItem: '20 mins  Ago',
      messageText: 'hey there Im using Gamify',
    },

    {
      id: '8',
      userName: 'Iram',
      userImage: require('../../../assets/faces/face8.jpg'),
      messageItem: '20 mins  Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '9',
      userName: 'Joseph',
      userImage: require('../../../assets/faces/face9.jpg'),
      messageItem: '20 mins  Ago',
      messageText: 'hey there Im using Gamify',
    },
    {
      id: '10',
      userName: 'Muneeb',
      userImage: require('../../../assets/faces/face10.jpg'),
      messageItem: '20 mins  Ago',
      messageText: 'hey there Im using Gamify',
    },
  ];
  return (
    <View style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="arrow-back-outline" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.topHeading}>Messages</Text>
      </View>
      <FlatList
        data={Messages}
        renderItem={({item}) => {
          return (
            <View>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Chat', {username: item.userName})
                }
                style={styles.messageView}>
                <Image
                  resizeMode="contain"
                  style={styles.userDp}
                  source={item.userImage}
                />
                <View style={styles.textView}>
                  <Text numberOfLines={1} style={styles.userName}>
                    {item.userName}
                  </Text>
                  <Text numberOfLines={2} style={styles.userStatus}>
                    {item.messageText}
                  </Text>
                </View>
                <Text style={styles.time}>{item.messageItem}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
};

export default VideoChat;
