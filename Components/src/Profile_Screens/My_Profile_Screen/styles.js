import {ColorPropType} from 'deprecated-react-native-prop-types';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
  },
  Main_Card: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.Dark_Blue,
    borderBottomEndRadius: 30,
    borderBottomStartRadius: 30,
  },
  title: {
    fontSize: 20,
    marginLeft: 12,
    color: COLORS.Dark_White,
    fontFamily: 'Poppins-Bold',
    marginTop: 20,
  },
  card1: {
    borderRadius: 30,
    shadowColor: COLORS.graycolor,
    shadowOpacity: 0.2,
    elevation: 10,
  },
  bottom_Container: {
    backgroundColor: COLORS.Dark_White,
    height: 220,
    width: '84%',
    marginLeft: 30,
    marginRight: 30,
    marginTop: -120,
    borderTopEndRadius: 25,
    borderTopStartRadius: 25,
  },
  firstRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    marginTop: 10,
    fontSize: 15,
    color: COLORS.black,
    fontFamily: 'Poppins-Bold',
  },

  position: {
    fontSize: 12,
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
  },
  info_image: {
    borderRadius: 20,
    backgroundColor: COLORS.Dark_Blue,
    width: 70,
    height: 70,
  },
  edit_Icon: {
    color: COLORS.Dark_Blue,
    fontSize: 25,
    alignSelf: 'center',
  },

  bottom_Button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 70,
    marginRight: 20,
    marginTop: 20,
    marginBottom: 5,
    marginBottom: 20,
  },
  bottom_Button1: {
    width: 140,
    backgroundColor: COLORS.light_Blue,
    color: COLORS.Dark_Blue,
    alignContent: 'center',
    padding: 5,
    borderRadius: 20,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
  },
  bottom_Button2: {
    width: 140,
    borderRadius: 20,
    backgroundColor: COLORS.Dark_Blue,
    borderColor: COLORS.Dark_Blue,
    padding: 5,
    borderWidth: 1,
    marginLeft: 10,
  },
  button_text1: {
    alignSelf: 'center',
    fontSize: 15,
    fontFamily: 'Poppins-Bold',
    color: COLORS.black,
  },
  button_text2: {
    alignSelf: 'center',
    fontSize: 15,
    fontFamily: 'Poppins-Bold',
    color: COLORS.white_white,
  },
  bottom_Card: {
    height: 90,
    marginRight: 15,
    backgroundColor: COLORS.shadow_Blue,
    borderRadius: 20,
    marginBottom: 20,
  },
  bottom_Card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottom_Card_Image: {
    height: 65,
    width: 60,
    borderRadius: 10,
    marginTop: 15,
    marginLeft: 15,
  },
  bottom_Card_Text: {
    marginRight: 60,
  },
  bottom_Card_Person_Icon: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
    marginTop: 10,
    alignSelf: 'center',
  },
  bottom_Card_person: {
    height: 60,
    width: 60,
    marginLeft: 10,
    borderColor: COLORS.Dark_Blue,
    borderWidth: 1,
    borderRadius: 15,
    opacity: 0.8,
    alignSelf: 'center',
  },
  bottom_Card_Text1: {
    fontFamily: 'Poppins-Bold',
    fontSize: 13,
    alignContent: 'center',
    marginRight: 10,
    marginTop: 20,
    padding: 10,
    color: COLORS.black,
  },
  bottom_Card_Icon: {
    fontSize: 35,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    color: COLORS.black,
    marginRight: 10,
  },
  bottom_Context_Container: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 10,
  },

  lastContainer: {
    marginLeft: 20,
    marginRight: 20,
  },
  bottom_Card_Text_Logout: {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    marginRight: 40,
    marginTop: 20,
    padding: 10,
    color: COLORS.black,
  },
});
export {styles};
