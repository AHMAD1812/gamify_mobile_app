import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '100%',
  },
  FirstContainer: {
    backgroundColor: COLORS.Dark_Blue,
    height: 120,
  },
  bottomContainer: {
    backgroundColor: COLORS.Dark_White,
    marginTop: -50,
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
    width: 210,
    alignItems: 'center',
    alignSelf: 'flex-end',
    justifyContent: 'space-between',
    height: 60,
  },
  FirstHeading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 25,
    marginTop: 20,
  },
  close_Icon: {
    color: COLORS.black,
    fontSize: 30,
    marginTop: 20,
  },
  Type_Heading: {
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    marginTop: 30,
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
  Card: {
    borderRadius: 10,
    height: 55,
    marginTop: 10,
  },
  checkbox_Card: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 55,
    width: '100%',
  },
  checkbox_Txt: {
    color: COLORS.black,
    fontSize: 20,
    alignItems: 'center',
    marginLeft: 10,
  },

  bottom_Button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 60,
    marginTop: 40,
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 5,
  },
  bottom_Button1: {
    width: 140,
    backgroundColor: COLORS.Dark_White,
    color: COLORS.Dark_Blue,
    alignContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 2,
  },
  bottom_Button2: {
    width: 180,
    borderRadius: 20,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 2,
  },
  button_text1: {
    alignSelf: 'center',
    padding: 10,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: COLORS.Dark_Blue,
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
