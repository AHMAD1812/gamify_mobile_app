import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
  },
  Main_Card: {
    width: '100%',
    height: 270,
  },
  videoP: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    height: 300,
  },
  bottom_Container: {
    width: '100%',
    borderTopEndRadius: 40,
    backgroundColor: COLORS.Dark_White,
    borderTopStartRadius: 40,
  },
  info: {
    flexDirection: 'row',
    height: 30,
    width: '100%',
    marginLeft: 10,
    marginRight: 10,
    marginTop: 30,
  },
  info_Person_Icon: {
    color: COLORS.Orangecolor,
    fontSize: 20,
  },
  info_Person_Name: {
    color: COLORS.black,
    marginLeft: 10,
    fontSize: 15,
  },
  info_Person_Bookmark: {
    color: COLORS.Orangecolor,
    fontSize: 20,
    alignContent: 'flex-end',
    backgroundColor: COLORS.Dark_Blue,
  },
  bottom_Context_Container: {
    marginLeft: 20,
    marginRight: 20,
  },
  firstHeading: {
    fontSize: 25,
    width: '90%',
    fontFamily: 'Poppins-Bold',
    color: COLORS.black,
  },
  courseTime: {
    color: COLORS.Orangecolor,
    fontSize: 15,
    marginLeft: 10,
  },
  containerCourseTime: {
    flexDirection: 'row',
  },
  secondHeading: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    marginTop: 15,
    color: COLORS.black,
  },
  courseText: {
    width: '85%',
    fontSize: 15,
    color: COLORS.black,
    fontFamily: 'Poppins-Regular',
  },
  container_LFC: {
    flexDirection: 'row',
    marginTop: 15,
    justifyContent: 'space-between',
  },
  container_Icons: {
    flexDirection: 'row',
  },
  icons: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
  },
  container_Text: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
  },
  card_ScrollView: {
    marginTop: 20,
    marginRight: 20,
    marginLeft: 20,
    position: 'relative',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    height: 80,
    marginTop: 15,
    borderRadius: 20,
  },
  card_Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: 80,
    marginBottom: 10,
    backgroundColor: COLORS.white_white,
    borderRadius: 20,
  },
  index_Number: {
    color: COLORS.black,
    fontSize: 30,
    padding: 10,
    marginTop: 5,
  },
  card_Text: {
    height: 50,
  },
  card_heading: {
    color: COLORS.black,
    fontSize: 15,
    padding: 5,
    color: COLORS.black,
  },
  card_Clock: {
    marginLeft: 5,
    color: COLORS.Orangecolor,
    fontSize: 20,
  },
  card_Course_Mins: {
    color: COLORS.Orangecolor,
    fontSize: 15,
    marginLeft: 5,
  },
  card_PlayBtn: {
    color: COLORS.Dark_Blue,
    fontSize: 60,
    padding: 10,
  },
  bottom_Button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 70,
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
    fontSize: 20,
    fontFamily: 'Poppins-Regular',
    color: COLORS.Dark_Blue,
  },
  button_text2: {
    alignSelf: 'center',
    padding: 10,
    fontSize: 20,
    fontFamily: 'Poppins-Regular',
    color: COLORS.white_white,
  },
});
export {styles};
