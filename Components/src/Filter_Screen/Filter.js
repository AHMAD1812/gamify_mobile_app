import React, {useCallback, useState} from 'react';
import {styles} from '../Filter_Screen/styles';
import CheckBox from '@react-native-community/checkbox';
import {Text, View, TouchableOpacity, Image} from 'react-native';
import {Card} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import Slider from '@react-native-community/slider';
const Filter_Screen = ({navigation}) => {
  const [isSelected, setSelection] = useState(false);
  const [Range, SetRange] = useState('0min');
  const [isSelect, setSelect] = useState(false);
  const [Selected, Selection] = useState(false);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.FirstContainer}></View>
      <View style={styles.bottomContainer}>
        <View style={styles.bottomContainer2}>
          <View style={styles.First_Row}>
            <Text style={styles.FirstHeading}>Filter </Text>
            <Icon name="close" style={styles.close_Icon} />
          </View>
          <Text style={styles.Type_Heading}>Type</Text>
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
          <Text style={styles.Type_Heading}>Class Level</Text>
          <View>
            <Card style={styles.Card}>
              <View style={styles.checkbox_Card}>
                <CheckBox
                  value={isSelected}
                  onValueChange={setSelection}
                  tintColors={{true: '#3454b4', false: 'black'}}
                />
                <Text style={styles.checkbox_Txt}>
                  Bigenners {isSelected ? '' : ''}
                </Text>
              </View>
            </Card>
            <Card style={styles.Card}>
              <View style={styles.checkbox_Card}>
                <CheckBox
                  value={Selected}
                  onValueChange={Selection}
                  tintColors={{true: '#3454b4', false: 'black'}}
                />
                <Text style={styles.checkbox_Txt}>
                  Intermediate {isSelected ? '' : ''}
                </Text>
              </View>
            </Card>
            <Card style={styles.Card}>
              <View style={styles.checkbox_Card}>
                <CheckBox
                  value={isSelect}
                  onValueChange={setSelect}
                  tintColors={{true: '#3454b4', false: 'black'}}
                />
                <Text style={styles.checkbox_Txt}>
                  Advanced {isSelected ? '' : ''}
                </Text>
              </View>
            </Card>
          </View>
          <Text style={styles.Type_Heading}>Class Length</Text>
          <Slider
            style={{
              width: '100%',
              height: 30,
              marginTop: 10,
            }}
            minimumTrackTintColor="#3454b4"
            maximumTrackTintColor="black"
            thumbTintColor="#3454b4"
            value={0.5}
            onValueChange={value => SetRange(parseInt(value * 100) + 'min')}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={{fontSize: 18, color: '#3454b4'}}>0min</Text>
            <Text style={{fontSize: 18, color: '#3454b4'}}>{Range}</Text>
          </View>
        </View>
        <View style={styles.bottom_Button}>
          <TouchableOpacity style={styles.bottom_Button1}>
            <Text style={styles.button_text1}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Notification')}
            style={styles.bottom_Button2}>
            <Text style={styles.button_text2}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Filter_Screen;
