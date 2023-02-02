import CheckBox from '@react-native-community/checkbox';
import Slider from '@react-native-community/slider';
import React, {useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Text from '../../Custom/CustomText';
import createStyle from './styles';
// import {styles} from './styles';
import {useThemeAwareObject} from '../../Theme';
const FilterScreen = ({navigation}) => {
  const [isSelected, setSelection] = useState(false);
  const [Range, SetRange] = useState('0min');
  const [isSelect, setSelect] = useState(false);
  const [Selected, Selection] = useState(false);
  const styles = useThemeAwareObject(createStyle);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('MainScreen')}>
          <Ionicons name="arrow-back-outline" style={styles.backArrow} />
        </TouchableOpacity>
        <Text style={styles.heading}>Filter </Text>
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.typeHeading}>Type</Text>
        <View style={styles.buttonView}>
          <TouchableOpacity style={styles.allBtn}>
            <Text style={styles.allBtnText}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.allBtn}>
            <Text style={styles.allBtnText}>Staff Pick</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.allBtn}>
            <Text style={styles.allBtnText}>Original</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.typeHeading}>Class Level</Text>
        <View>
          <View style={styles.CheckBoxView}>
            <CheckBox
              value={isSelected}
              onValueChange={setSelection}
              tintColors={{true: '#3454b4', false: 'black'}}
            />
            <Text style={styles.checkboxTxt}>
              Bigenners {isSelected ? '' : ''}
            </Text>
          </View>
          <View style={styles.CheckBoxView}>
            <CheckBox
              value={Selected}
              onValueChange={Selection}
              tintColors={{true: '#3454b4', false: 'black'}}
            />
            <Text style={styles.checkboxTxt}>
              Intermediate {isSelected ? '' : ''}
            </Text>
          </View>
          <View style={styles.CheckBoxView}>
            <CheckBox
              value={isSelect}
              onValueChange={setSelect}
              tintColors={{true: '#3454b4', false: 'black'}}
            />
            <Text style={styles.checkboxTxt}>
              Advanced {isSelected ? '' : ''}
            </Text>
          </View>
        </View>
        <Text style={styles.typeHeading}>Class Length</Text>
        <Slider
          style={styles.slider}
          minimumTrackTintColor={styles.sliderBar}
          maximumTrackTintColor={styles.sliderRemaining}
          thumbTintColor={styles.sliderBar}
          value={0.5}
          onValueChange={value => SetRange(parseInt(value * 100) + 'min')}
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <Text style={styles.sliderRange}>0min</Text>
          <Text style={styles.sliderRange}>{Range}</Text>
        </View>
      </View>
      <View style={styles.footerButton}>
        <TouchableOpacity style={styles.resetButton}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity
          // onPress={() => navigation.navigate('Notification')}
          style={styles.nextButton}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FilterScreen;
