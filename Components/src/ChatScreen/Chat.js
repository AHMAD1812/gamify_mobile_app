import React, {useState} from 'react';
import {View, Text, Image, TextInput, Button} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles';
//  const DATA={
//     {

//     }
//  }
const Chat = ({navigation}) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    // Add the new message to the list of messages
    setMessages([...messages, input]);
    // Clear the input field
    setInput('');
  };
  return (
    <View style={styles.maincontainer}>
      <View style={styles.topcontainer}>
        <Icon name="arrow-back" style={styles.backArrow} />
        <Image
          style={styles.images}
          source={require('../../../assets/UIUXDesign.jpg')}
        />
        <Text style={styles.topNname}>Hamza Shah</Text>
      </View>
      <View style={styles.bottomcontainer}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={messages}
          renderItem={({item}) => {
            return (
              <View style={styles.textView}>
                <Text style={styles.messageText}>{item}</Text>
                <Text style={styles.time}>12:00</Text>
              </View>
            );
          }}
        />
      </View>
      <View style={styles.footer}>
        <TextInput
          style={styles.textInput}
          value={input}
          onChangeText={text => setInput(text)}
        />
        <Icon
          onPress={() => sendMessage()}
          name="send-sharp"
          style={styles.sendBtn}
        />
        {/* <Button title="Send" onPress={() => sendMessage()} /> */}
      </View>
    </View>
  );
};
export default Chat;
