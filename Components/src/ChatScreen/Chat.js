import React, {useState, useCallback, useEffect} from 'react';
import {View, Text, Image, TextInput, Button} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {FlatList} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Ionicons';
import {Bubble, GiftedChat, Send} from 'react-native-gifted-chat';
import styles from './styles';
import {COLORS} from '../../Constants/Colors';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Chat = ({navigation}) => {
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
            backgroundColor: COLORS.Dark_Blue,
          },
        }}
        textStyle={{
          right: {
            color: COLORS.Dark_White,
          },
        }}
      />
    );
  };
  const renderSend = props => {
    return (
      <Send {...props}>
        <View>
          <MaterialCommunityIcons
            name="send-circle"
            size={wp(12)}
            style={{marginRight: 5}}
            color={COLORS.Dark_Blue}
          />
        </View>
      </Send>
    );
  };
  const scrollToBottomComponent = () => {
    return (
      <FontAwesome name="angle-double-down" size={wp(8)} color={COLORS.black} />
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
// <View style={styles.maincontainer}>
//   <View style={styles.topcontainer}>
//     <Icon name="arrow-back" style={styles.backArrow} />
//     <Image
//       style={styles.images}
//       source={require('../../../assets/UIUXDesign.jpg')}
//     />
//     <Text style={styles.topNname}>Hamza Shah</Text>
//   </View>
//   <View style={styles.bottomcontainer}>
//     <FlatList
//       showsVerticalScrollIndicator={false}
//       data={messages}
//       renderItem={({item}) => {
//         return (
//           <View style={styles.textView}>
//             <Text style={styles.messageText}>{item}</Text>
//             <Text style={styles.time}>12:00</Text>
//           </View>
//         );
//       }}
//     />
//   </View>
//   <View style={styles.footer}>
//     <TextInput
//       style={styles.textInput}
//       value={input}
//       onChangeText={text => setInput(text)}
//     />
//     <Icon
//       onPress={() => sendMessage()}
//       name="send-sharp"
//       style={styles.sendBtn}
//     />
//     {/* <Button title="Send" onPress={() => sendMessage()} /> */}
//   </View>
// </View>
