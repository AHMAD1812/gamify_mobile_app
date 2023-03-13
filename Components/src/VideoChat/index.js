import moment from 'moment/moment';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import Snackbar from 'react-native-snackbar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useSelector} from 'react-redux';
import Message from '../../Custom/CustomMessage';
import Text from '../../Custom/CustomText';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const VideoChat = ({navigation}) => {
  const reducerToken = useSelector(state => state.reducer.token);
  const user = useSelector(state => state.reducer.user);
  const styles = useThemeAwareObject(createStyle);
  const [currentChat, chatResponse] = usePostMutation();
  const [message, setMessage] = useState();

  useEffect(() => {
    handleCurrentChat();
    console.log('chat Response ', chatResponse);
  }, []);
  const handleCurrentChat = async () => {
    let url = 'get_current_chats';
    let method = 'POST';
    let data = {type: 'current'};
    let token = reducerToken;
    try {
      let Temp = await currentChat({url, method, body: data, token}).unwrap();
      console.log('Temp', Temp);
      if (Temp.status == 200) {
        console.log('Data:::', Temp?.data);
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
          <Ionicons name="ios-chevron-back" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.topHeading}>Messages</Text>
      </View>
      {chatResponse.isLoading ? (
        <ActivityIndicator
          color={styles.indicatorColor}
          style={styles.indicator}
          size="large"
        />
      ) : (
        <FlatList
          data={message}
          ListEmptyComponent={
            <View style={styles.noDataView}>
              <Image
                source={require('../../../assets/images/noData.png')}
                style={styles.noData}
              />
              <Text style={styles.noDataText}>No Chat Found</Text>
            </View>
          }
          renderItem={({item}) => {
            return (
              <Message
                onPress={() =>
                  navigation.navigate(
                    'Chat',
                    user?.id == item?.sender?.id
                      ? {
                          username: item?.receiver?.full_name,
                          id: item?.receiver?.id,
                        }
                      : {
                          username: item?.sender?.full_name,
                          id: item?.sender?.id,
                        },
                  )
                }
                mainContainer={styles.messageView}
                name={
                  user?.id == item?.sender?.id
                    ? item?.receiver?.full_name
                    : item?.sender?.full_name
                }
                lastMessage={item?.last_message?.message}
                time={moment(item?.last_message?.created_at)
                  .startOf('hour')
                  .fromNow()}
                userImage={
                  user?.id == item?.sender?.id
                    ? item?.receiver?.profile_img
                    : item?.sender?.profile_img
                }
              />
              // <Message
              //   onPress={() =>
              //     navigation.navigate('Chat', {
              //       username: item?.receiver?.full_name,
              //       id: item?.receiver.id,
              //     })
              //   }
              //   mainContainer={styles.messageView}
              //   name={item?.receiver?.full_name}
              //   lastMessage={item?.last_message?.message}
              //   time={moment(item?.last_message?.created_at)
              //     .startOf('hour')
              //     .fromNow()}
              //   userImage={item?.receiver?.profile_img}
              // />
            );
          }}
        />
      )}
    </View>
  );
};

export default VideoChat;
