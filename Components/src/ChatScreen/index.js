import React, {useCallback, useEffect, useState} from 'react';
import {Bubble, GiftedChat, Send} from 'react-native-gifted-chat';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useThemeAwareObject} from '../../Theme';
import createStyle from './styles';
const Chat = ({navigation}) => {
  const styles = useThemeAwareObject(createStyle);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Hello developer',

        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'React Native',
          avatar: 'https://placeimg.com/140/140/any',
        },
      },
      {
        _id: 2,
        text: 'Hello ',
        createdAt: new Date(),
        user: {
          _id: 1,
          name: 'React Native',
          avatar: 'https://placeimg.com/140/140/any',
        },
      },
    ]);
  }, []);
  const renderBubble = props => {
    return (
      <Bubble
        {...props}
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
    return (
      <FontAwesome
        name="angle-double-down"
        style={styles.doubleArrow}
        // size={wp(5)}
      />
    );
  };

  const onSend = useCallback((messages = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, messages),
    );
  }, []);

  return (
    <GiftedChat
      messages={messages}
      onSend={messages => onSend(messages)}
      user={{
        _id: 1,
      }}
      renderBubble={renderBubble}
      alwaysShowSend={true}
      renderSend={renderSend}
      scrollToBottom
      scrollToBottomComponent={scrollToBottomComponent}
    />
  );
};
export default Chat;
