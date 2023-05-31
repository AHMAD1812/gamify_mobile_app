import React, {useEffect, useRef, useState} from 'react';
import {ActivityIndicator, Alert, Text, View} from 'react-native';
import {Bubble, GiftedChat, Send} from 'react-native-gifted-chat';
import {io} from 'socket.io-client';
import Snackbar from 'react-native-snackbar';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useSelector} from 'react-redux';
import {usePostMutation} from '../../Services';
// import socketServices from '../../Services/SocketServices';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
import {baseUrl} from '../../Constants';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {useIsFocused} from '@react-navigation/native';

const Chat = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState();
  const [initChat, responseInfo] = usePostMutation(); //initial chat
  const [sinChat, singleResponse] = usePostMutation(); //single chat
  const [sendChat, sendChatResponse] = usePostMutation(); //Send Chat
  const [chatId, setChatId] = useState();
  const isFocused = useIsFocused();

  const socket = useRef(null);
  const reducerData = useSelector(state => state.reducer.token);
  // const user = useSelector(state => state.reducer.user);
  const SOCKET_URL = 'http://163.172.62.21:9443';
  const userData = useSelector(state => state.reducer.user);
  useEffect(() => {
    initiateChat();
  }, []);

  useEffect(() => {
    socket.current = io(SOCKET_URL, {
      transports: ['websocket'],
      jsonp: false,
      forceNew: true,
    });
    socket.current.on('connect', data => {
      // console.log('Socket Connected');
    });
    return () => socket.current?.close();
  }, []);

  useEffect(() => {
    isFocused &&
      socket.current?.on('message_receive', msg => {
        // if (msg?.data?.chat?.id == chatId) {
        //   setMessages([msg?.data?.message, ...messages]);
        // }
        console.log('Hello', msg);
        console.log('chatId', chatId);

        if (msg?.data?.message?.sender?.id != userData?.id) {
          // console.log('msgId', msg?.data?.message?.chatId, chatId);
          if (msg?.data?.message?.chat_id == chatId) {
            //  console.log("msg.data.message",msg.data.message)
            let data = {};
            data['_id'] = msg?.data?.message?.id;
            data['text'] = msg?.data?.message?.message;
            data['createdAt'] = msg?.data?.message?.created_at;
            data['user'] = {
              _id: msg?.data?.message?.sender?.id,
              name: msg?.data?.message?.sender?.full_name,
              avatar: `https://ui-avatars.com/api/?background=${
                msg?.data?.message?.sender?.id == userData?.id
                  ? 'black'
                  : 'white'
              }&color=FFF&name=${msg?.data?.message?.sender?.full_name}`,
            };
            setMessages(previousMessages =>
              GiftedChat.append(previousMessages, data),
            );
          }
        }
      });
    return () => {
      socket.current.off('message_receive');
    };
  }, [chatId, isFocused, messages, userData]);

  const initiateChat = async () => {
    let url = 'initiate_chat';
    let method = 'POST';
    let data = {receiver_id: route.params.id};
    let token = reducerData;
    try {
      let temp = await initChat({url, method, body: data, token}).unwrap();
      if (temp.status == 200) {
        singleChat(temp?.data?.chat?.id);
        setChatId(temp?.data?.chat?.id);
        setPending(temp?.data?.chat?.chat_request);
      } else {
        Snackbar.show({
          text: temp?.message,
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

  const singleChat = async id => {
    let url = 'get_chat';
    let method = 'POST';
    let token = reducerData;
    let data = {chat_id: id};
    try {
      let temp = await sinChat({url, method, body: data, token}).unwrap();
      if (temp.status == 200) {
        let arr = [];
        temp?.data?.message?.data.length > 0 &&
          temp?.data?.message?.data.map(item => {
            let data = {};
            data['_id'] = item.id;
            data['text'] = item.message;
            data['createdAt'] = item.created_at;
            data['user'] = {
              _id: item.sender.id,
              name: item.sender.full_name,
              avatar: `https://ui-avatars.com/api/?background=${
                item.sender.id == userData.id ? 'black' : 'white'
              }&color=FFF&name=${item.sender.full_name}`,
            };

            arr.push(data);
          });
        setMessages([...arr]);
      } else {
        Snackbar.show({
          text: temp?.message,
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

  const renderBubble = props => {
    return (
      <Bubble
        wrapperStyle={{
          right: {
            backgroundColor: styles.sendMsgBackground,
          },
        }}
        textStyle={{
          right: {
            color: styles.sendMsgColor,
          },
        }}
      />
    );
  };

  const renderSend = props => {
    return (
      <Send {...props}>
        <MaterialCommunityIcons name="send-circle" style={styles.sendIcon} />
      </Send>
    );
  };
  const scrollToBottomComponent = () => {
    return <FontAwesome name="angle-double-down" style={styles.doubleArrow} />;
  };

  // "currentMessage":{
  //   "_id":20,
  //   "createdAt":"2023-02-24T12:04:18.000000Z",
  //   "text":"I'm fine",
  //   "user":{
  //      "_id":3,
  //      "avatar":"https://ui-avatars.com/api/?background=white&color=FFF&name=Ali",
  //      "name":"Ali"
  //   }
  const onSend = async message => {
    if (pending == 'pending') {
      Snackbar.show({
        text: 'Your request is not accepted ',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
    // if (message) {
    //   socket.current.emit('message_send', {
    //     message: {
    //       _id: message[0]._id,
    //       created_At: message[0].createdAt,
    //       text: message[0].text,
    //       chatId: chatId,
    //       user: {
    //         _id: userData?.id,
    //         avatar: userData?.profile_img
    //           ? baseUrl.base + userData?.profile_img
    //           : 'https://ui-avatars.com/api/?background=0dbc3f&color=FFF&name=${userData?.full_name}',
    //         name: userData.full_name,
    //       },
    //     },
    //   });
    // } else {
    //   console.log('Error Alert ');
    // }

    let url = 'add_message';
    let method = 'POST';
    let token = reducerData;
    let data = {type: 'text', message: message[0].text, chat_id: chatId};

    try {
      let temp = await sendChat({url, method, body: data, token}).unwrap();

      if (temp.status == 200) {
        socket.current.emit('message_receive', temp?.data);
      }

      // message: {
      //   _id: message[0]._id,
      //   created_At: message[0].createdAt,
      //   text: message[0].text,
      //   chatId: chatId,
      //   user: {
      //     _id: userData?.id,
      //     avatar: userData?.profile_img
      //       ? baseUrl.base + userData?.profile_img
      //       : 'https://ui-avatars.com/api/?background=0dbc3f&color=FFF&name=${userData?.full_name}',
      //     name: userData.full_name,
      //   },
      // },
      // });
      else {
        Snackbar.show({
          text: temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
      setMessages(previousMessages =>
        GiftedChat.append(previousMessages, message),
      );
    } catch (e) {
      Snackbar.show({
        text: 'NetWork Error',
        textColor: styles.snackbarText,
        backgroundColor: styles.snackbarColor,
        duration: Snackbar.LENGTH_SHORT,
      });
    }
  };
  function MyCustomView() {
    return (
      <View style={styles.req}>
        {pending == 'pending' ? (
          <Text style={styles.reqText}>Your request is Pending!</Text>
        ) : pending == 'rejected' ? (
          <Text style={{alignSelf: 'center', marginTop: 10, color: '#D21312'}}>
            Your request is rejected!
          </Text>
        ) : (
          <Text style={{alignSelf: 'center', marginTop: 10, color: '#D21312'}}>
            Your request is Approved!
          </Text>
        )}
      </View>
    );
  }
  return responseInfo.isLoading ? (
    <ActivityIndicator
      size={'large'}
      color={styles.indicatorColor}
      style={{marginTop: heightPercentageToDP(45)}}
    />
  ) : (
    ((
      <View>
        <Text style={{color: '#D21312'}}>{pending}</Text>
      </View>
    ),
    (
      <GiftedChat
        messages={messages}
        onSend={messages => onSend(messages)}
        user={{
          _id: userData?.id,
          avatar: userData?.profile_img
            ? baseUrl.base + userData?.profile_img
            : 'https://ui-avatars.com/api/?background=0dbc3f&color=FFF&name=${userData?.full_name}',
          name: userData.full_name,
        }}
        // renderBubble={renderBubble}
        alwaysShowSend={true}
        renderFooter={() => <MyCustomView />}
        renderSend={renderSend}
        // scrollToBottom
        scrollToBottomComponent={scrollToBottomComponent}
      />
    ))
  );
};
export default Chat;
