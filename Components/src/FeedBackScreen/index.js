import React from 'react';
import {styles} from '../FeedBack_Screen/styles';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  multiline,
} from 'react-native';
import {TextInput} from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../Constants/Colors';
const Feedback = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <ScrollView>
        <View style={styles.bottom_Container}>
          <Text style={styles.firstHeading}>Rate your Experience</Text>
          <Text style={styles.courseText}>We'd Love to hear from you </Text>
          <View style={{flexDirection: 'row'}}>
            <Ionicons name="md-star-outline" style={styles.star} />
            <Ionicons name="md-star-outline" style={styles.star} />
            <Ionicons name="md-star-outline" style={styles.star} />
            <Ionicons name="md-star-outline" style={styles.star} />
            <Ionicons name="md-star-outline" style={styles.star} />

          </View>
          <Text style={styles.firstHeading}>Tell us what can we improved</Text>
          <View style={{justifyContent: 'space-between', flexDirection: 'row'}}>
            <TouchableOpacity style={styles.buttons}>
              <Text style={styles.buttons_txt}>Overall service</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttons}>
              <Text style={styles.buttons_txt}>Support</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.buttons_View}>
            <TouchableOpacity style={styles.buttons}>
              <Text style={styles.buttons_txt}>Speed & Efficiency</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttons}>
              <Text style={styles.buttons_txt}>Organizing</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            multiline={true}
            numberOfLines={4}
            maxLength={25}
            style={styles.feedback_Form}
            // placeholder="Tell us how we can improve"
            placeholderTextColor={COLORS.black}
          />
          <TouchableOpacity onPress={() => navigation.navigate('offer')}>
            <View style={styles.send_Btn}>
              <Text style={styles.btn_Txt}> Send</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Feedback;
