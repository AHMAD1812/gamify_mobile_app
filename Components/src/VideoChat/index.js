import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import Text from '../../Custom/CustomText';
import {useThemeAwareObject} from '../../Theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import createStyle from './styles';
import {usePostMutation} from '../../Services';
import {useSelector} from 'react-redux';
import {useEffect} from 'react';
import Snackbar from 'react-native-snackbar';
import moment from 'moment/moment';
import {useState} from 'react';
import {baseUrl} from '../../Constants';
import Message from '../../Custom/CustomMessage';
const VideoChat = ({navigation}) => {
  const reducerToken = useSelector(state => state.reducer.token);
  const user = useSelector(state => state.reducer.user);

  const styles = useThemeAwareObject(createStyle);
  const [currentChat, chatResponse] = usePostMutation();
  const [message, setMessage] = useState();

  useEffect(() => {
    handleCurrentChat();
  }, []);

  const handleCurrentChat = async () => {
    let url = 'get_current_chats';
    let method = 'POST';
    let data = {type: 'current'};
    let token = reducerToken;
    try {
      let Temp = await currentChat({url, method, data, token}).unwrap();
      if (Temp.status == 200) {
        setMessage(Temp?.data?.data);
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
    <View style={styles.mainContainer}>
      <View style={styles.topContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="arrow-back-outline" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.topHeading}>Messages</Text>
      </View>
      <FlatList
        data={message}
        renderItem={({item}) => {
          return (
            <Message
              onPress={() =>
                navigation.navigate('Chat', {
                  username: item?.receiver?.full_name,
                })
              }
              mainContainer={styles.messageView}
              name={item?.receiver?.full_name}
              lastMessage={item?.last_message?.message}
              time={moment(item?.last_message?.created_at)
                .startOf('hour')
                .fromNow()}
              userImage={item?.receiver?.profile_img}
            />
          );
        }}
      />
    </View>
  );
};

export default VideoChat;
