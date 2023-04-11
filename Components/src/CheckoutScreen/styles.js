import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
    width: '100%',
  },

  bottomContainer1: {
    marginLeft: 25,
    marginRight: 20,
    marginTop: 20,
    height: '100%',
  },
  today_card: {
    height: 190,
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: COLORS.Dark_White,
    height: 90,
    borderRadius: 30,
    borderColor: COLORS.Light_Black,
    borderWidth: 1,
  },
  inside_Card: {
    marginLeft: 15,
  },
  first_Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  Riview_Image: {
    height: 60,
    width: 65,
    borderRadius: 20,
    marginTop: 15,
    marginLeft: 10,
    padding: 10,
  },

  name: {
    color: COLORS.black,
    fontFamily: 'Poppins-bold',
    fontSize: 15,
    alignSelf: 'center',
  },
  Price: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    alignSelf: 'center',
    color: COLORS.Orangecolor,
    marginLeft: 10,
    marginRight: 10,
    marginTop: 3,
  },

  Type_Heading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    marginTop: 20,
    fontSize: 18,
    marginBottom: 15,
  },
  card_Payment_view: {
    height: 80,
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  card_Payment: {
    backgroundColor: COLORS.shadow_Blue,
    height: 70,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    width: '80%',
  },
  card_Payment_Image: {
    height: 40,
    width: 40,
    borderRadius: 10,
    marginTop: 15,
  },
  card_Number: {
    color: COLORS.black,
    fontFamily: 'Poppins-bold',
    fontSize: 17,
    marginTop: 15,
    marginRight: 10,
    alignSelf: 'center',
  },

  card_dlt: {
    height: 50,
    width: 50,
    borderRadius: 15,
    marginTop: 5,
    backgroundColor: COLORS.shadow_Blue,
    padding: 10,
  },
  trash_Icon: {
    color: COLORS.Orangecolor,
    fontSize: 30,
    alignSelf: 'center',
  },
  visa_Icon: {
    color: COLORS.Dark_Blue,
    alignSelf: 'center',
    fontSize: 30,
    padding: 20,
  },

  bottom_Card: {
    backgroundColor: COLORS.shadow_Blue,
    height: 150,
    borderRadius: 20,
    marginTop: 10,
  },
  bottom_Card_Inside: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
  },
  invoice_txt: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
  },
  battom_card_categories: {
    color: COLORS.black,
    fontSize: 15,
    marginTop: 5,
  },
  bottom_Button2: {
    width: '100%',
    borderRadius: 25,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 2,
    marginTop: 20,
  },
  button_text2: {
    alignSelf: 'center',
    padding: 10,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: COLORS.white_white,
  },
});
export {styles};
