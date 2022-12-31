import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
  },

  bottomContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
    borderTopEndRadius: 50,
    borderTopStartRadius: 50,
  },
  bottomContainer2: {
    marginLeft: 25,
    marginRight: 20,
  },
  First_Row: {
    flexDirection: 'row',
    width: '95%',
    marginTop: 20,
    justifyContent: 'space-between',
    height: 60,
  },
  FirstHeading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    marginTop: 20,
  },
  search_Icon: {
    color: COLORS.black,
    fontSize: 30,
    marginTop: 20,
  },

  btn_Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn1: {
    marginTop: 10,
    height: 50,
    width: 80,
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
  },
  btn2: {
    marginTop: 10,
    height: 50,
    width: 120,
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
  },
  btn3: {
    marginTop: 10,
    height: 50,
    width: 100,
    backgroundColor: COLORS.Dark_Blue,
    borderRadius: 20,
  },
  btn_txt: {
    fontSize: 20,
    alignSelf: 'center',
    padding: 8,
    color: COLORS.Dark_White,
  },
  bottom_Card: {
    height: 70,
    marginRight: 10,
    backgroundColor: COLORS.Dark_White,
    borderRadius: 20,
    marginTop: 10,
  },
  bottom_Card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
  },

  bottom_Card_Text1: {
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
    alignSelf: 'center',
    color: COLORS.black,
  },

  bottom_Card_Icon: {
    fontSize: 35,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    color: COLORS.Dark_Blue,
  },
});
export {styles};
