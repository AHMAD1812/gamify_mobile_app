import React, {useCallback, useState} from 'react';
import {styles} from '../Checkout_Screen/styles';
import {Text, View, ScrollView, TouchableOpacity, Image} from 'react-native';
import {Card, Searchbar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';

const Checkout = ({navigation}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.bottomContainer1}>
        <View style={styles.today_card}>
          <Card style={styles.card}>
            <TouchableOpacity style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Image
                  source={require('../../../assets/webDesign.jpg')}
                  style={styles.Riview_Image}
                />
                <Text style={styles.name}>Android School</Text>
                <Text style={styles.Price}>$100.00</Text>
              </View>
            </TouchableOpacity>
          </Card>

          <Card style={styles.card}>
            <TouchableOpacity style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Image
                  source={require('../../../assets/GraphicDesign.jpg')}
                  style={styles.Riview_Image}
                />
                <Text style={styles.name}>Mobile responsive</Text>
                <Text style={styles.Price}>$75.00</Text>
              </View>
            </TouchableOpacity>
          </Card>
        </View>
        <Text style={styles.Type_Heading}>Payment Method</Text>
        <View style={styles.card_Payment_view}>
          <Card style={styles.card_Payment}>
            <TouchableOpacity style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Image
                  source={require('../../../assets/faces/face1.jpg')}
                  style={styles.card_Payment_Image}
                />
                <Image
                  source={require('../../../assets/visa.png')}
                  style={styles.card_Payment_Image}
                />
                <Text style={styles.card_Number}>9300 ***********</Text>
              </View>
            </TouchableOpacity>
          </Card>
          <TouchableOpacity>
            <Card style={styles.card_dlt}>
              <Icon name="trash" style={styles.trash_Icon} />
            </Card>
          </TouchableOpacity>
        </View>
        <View style={styles.card_Payment_view}>
          <Card style={styles.card_Payment}>
            <TouchableOpacity style={styles.inside_Card}>
              <View style={styles.first_Row}>
                <Image
                  source={require('../../../assets/faces/face1.jpg')}
                  style={styles.card_Payment_Image}
                />
                <Image
                  source={require('../../../assets/master.png')}
                  style={styles.card_Payment_Image}
                />
                <Text style={styles.card_Number}>9300 ***********</Text>
              </View>
            </TouchableOpacity>
          </Card>
          <TouchableOpacity>
            <Card style={styles.card_dlt}>
              <Icon name="trash" style={styles.trash_Icon} />
            </Card>
          </TouchableOpacity>
        </View>
        <Card style={styles.bottom_Card}>
          <View style={styles.bottom_Card_Inside}>
            <Text style={styles.invoice_txt}>Invoice</Text>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.battom_card_categories}>Balance</Text>
              <Text style={styles.battom_card_categories}>$175.00</Text>
            </View>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.battom_card_categories}>Cupon</Text>
              <Text style={styles.battom_card_categories}>$00</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 10,
              }}>
              <Text style={styles.invoice_txt}>Total</Text>
              <Text style={styles.invoice_txt}>$175.00</Text>
            </View>
          </View>
        </Card>
        <TouchableOpacity
          onPress={() => navigation.navigate('Confirmation')}
          style={styles.bottom_Button2}>
          <Text style={styles.button_text2}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Checkout;
