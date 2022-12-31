import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
  },
  bottomContainer: {
    height: 150,
    backgroundColor: COLORS.Dark_Blue,
    borderBottomEndRadius: 40,
    borderBottomStartRadius: 40,
    borderWidth: 2,
    borderColor: COLORS.Dark_Blue,
  },
  top_Icons: {
    flexDirection: 'row',
    marginTop: 40,
    marginLeft: 10,
    width: '90%',
    height: 50,
    justifyContent: 'space-between',
  },
  setWidth: {
    flexDirection: 'row',
  },
  icon_card: {
    backgroundColor: COLORS.Navy_Blue,
    height: 48,
    width: 45,
    marginLeft: 10,
    borderRadius: 10,
  },
  icon: {
    fontSize: 30,
    color: COLORS.Dark_White,
    alignSelf: 'center',
    alignContent: 'center',
    marginTop: 10,
  },
  text: {
    color: COLORS.Dark_White,
    fontSize: 25,
    fontFamily: 'Poppins-Bold',
    height: 50,
  },
  text2: {
    color: COLORS.Dark_White,
    fontSize: 15,
    marginLeft: 10,
    fontFamily: 'Poppins-Medium',
    height: 50,
  },

  bottomContainer2: {
    backgroundColor: COLORS.Dark_White,
    marginLeft: 15,
  },
  week_Row: {
    flexDirection: 'row',
    marginTop: 15,
    justifyContent: 'space-between',
  },
  week_Row_txt1: {
    fontFamily: 'Poppins-Bold',
    color: COLORS.black,
    fontSize: 19,
  },
  week_Row_txt2: {
    fontFamily: 'Poppins-Regular',
    color: COLORS.Orangecolor,
    fontSize: 18,
    marginRight: 15,
  },

  scrollView: {
    height: 320,
  },
  container1: {
    backgroundColor: COLORS.Dark_White,
    height: 290,
    width: 250,
    marginTop: 10,
    flex: 1,
    flexDirection: 'column',
    borderRadius: 25,
    marginRight: 20,
  },
  cards: {
    shadowColor: COLORS.graycolor,
    shadowOpacity: 0.2,
    elevation: 10,
    height: 290,
    width: 250,
    borderRadius: 25,
    borderColor: COLORS.Dark_White,
  },
  nested_Card: {
    borderRadius: 20,
    width: '80%',
    height: 75,
    backgroundColor: COLORS.shadow_Blue,
    justifyContent: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    bottom: 0,
    marginTop: 200,
  },
  nested_Card_Text1: {
    color: COLORS.Dark_Blue,
    fontSize: 18,
    marginLeft: 10,
    fontFamily: 'Poppins-Bold',
  },
  nested_Card_Text2: {
    color: COLORS.black,
    fontSize: 13,
    marginLeft: 10,
    fontFamily: 'Poppins-Regular',
  },
  container1_Image: {
    width: 250,
    height: 290,
    borderRadius: 25,
    position: 'absolute',
  },

  categories_Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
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
    marginTop: 15,
    marginRight: 30,
  },
  bottom_Card_Text1: {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    marginRight: 10,
    color: COLORS.black,
  },
  bottom_Card_Text2: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: COLORS.Dark_Blue,
  },
  bottom_Card_Icon: {
    fontSize: 35,
    alignSelf: 'center',
    justifyContent: 'flex-end',
    color: COLORS.Dark_Blue,
    marginRight: 10,
  },
});
export {styles};
