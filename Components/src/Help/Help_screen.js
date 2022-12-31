import React from 'react';
import {styles} from '../Help/styles';
import {Text, View, TouchableOpacity, Image} from 'react-native';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
const Help_Screen = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottomContainer2}>
        <View style={styles.First_Row}>
          <Text style={styles.FirstHeading}>Top Questions </Text>
          <Icon name="ios-search" style={styles.search_Icon} />
        </View>
        <View style={styles.btn_Row}>
          <TouchableOpacity style={styles.btn1}>
            <Text style={styles.btn_txt}>All</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn2}>
            <Text style={styles.btn_txt}>Staff Pick</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn3}>
            <Text style={styles.btn_txt}>Original</Text>
          </TouchableOpacity>
        </View>
        <Card style={styles.bottom_Card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Certification')}
            style={styles.bottom_Card_Container}>
            <Text style={styles.bottom_Card_Text1}>
              How to get Certificate?
            </Text>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </TouchableOpacity>
        </Card>
        <Card style={styles.bottom_Card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('offer')}
            style={styles.bottom_Card_Container}>
            <Text style={styles.bottom_Card_Text1}>
              How to get Premium Account ?
            </Text>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </TouchableOpacity>
        </Card>
        <Card style={styles.bottom_Card}>
          <TouchableOpacity style={styles.bottom_Card_Container}>
            <Text style={styles.bottom_Card_Text1}>How to get Subscribe?</Text>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </TouchableOpacity>
        </Card>
        <Card style={styles.bottom_Card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Certification')}
            style={styles.bottom_Card_Container}>
            <Text style={styles.bottom_Card_Text1}>
              How to get Certificate?
            </Text>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </TouchableOpacity>
        </Card>
        <Card style={styles.bottom_Card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Feedback')}
            style={styles.bottom_Card_Container}>
            <Text style={styles.bottom_Card_Text1}>
              Where to Give Feedback?
            </Text>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </TouchableOpacity>
        </Card>
        <Card style={styles.bottom_Card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Edit_Profile')}
            style={styles.bottom_Card_Container}>
            <Text style={styles.bottom_Card_Text1}>How to edit Profile?</Text>
            <Icon name="arrow-forward" style={styles.bottom_Card_Icon} />
          </TouchableOpacity>
        </Card>
      </View>
    </View>
  );
};

export default Help_Screen;
