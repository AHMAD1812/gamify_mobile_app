import React, {useEffect, useState} from 'react';
import {ActivityIndicator} from 'react-native';
import {Bubble, GiftedChat, Send} from 'react-native-gifted-chat';
import Snackbar from 'react-native-snackbar';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useSelector} from 'react-redux';
import {usePostMutation} from '../../Services';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Chat = ({navigation, route}) => {
  const styles = useThemeAwareObject(createStyle);
  const [messages, setMessages] = useState([]);
  const [initChat, responseInfo] = usePostMutation(); //initial chat
  const [sinChat, singleResponse] = usePostMutation(); //single chat
  const [sendChat, sendChatResponse] = usePostMutation(); //Send Chat
  const [chatId, setChatId] = useState();
  const reducerData = useSelector(state => state.reducer.token);
  const user = useSelector(state => state.reducer.user);
  useEffect(() => {
    initiateChat();
  }, []);

  console.log('chatId', chatId, 'route.params.id', route.params.id);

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
      } else {
        Snackbar.show({
          text: temp?.message,
          textColor: styles.snackbarText,
          backgroundColor: styles.snackbarColor,
          duration: Snackbar.LENGTH_SHORT,
        });
      }
      console.log('temp', temp);
    } catch (e) {
      console.log('e', e);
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
                item.sender.id == user.id ? 'black' : 'white'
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

  const onSend = async message => {
    let url = 'add_message';
    let method = 'POST';
    let token = reducerData;
    let data = {type: 'text', message: message[0].text, chat_id: chatId};
    try {
      let temp = await sendChat({url, method, body: data, token}).unwrap();
      if (temp.status == 200) {
        console.log('Add Message API Hit', temp);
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

    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, message),
    );
  };

  return responseInfo.isLoading ? (
    <ActivityIndicator />
  ) : (
    <GiftedChat
      messages={messages}
      onSend={messages => onSend(messages)}
      user={{
        _id: user?.id,
      }}
      // renderBubble={renderBubble}
      alwaysShowSend={true}
      renderSend={renderSend}
      scrollToBottom
      scrollToBottomComponent={scrollToBottomComponent}
    />
  );
};
export default Chat;
