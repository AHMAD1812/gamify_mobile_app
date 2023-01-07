import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../../Constants/Colors';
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
    height: 290,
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
    marginLeft: 20,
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
  icon2: {
    color: COLORS.Dark_Blue,
    fontSize: 30,
    opacity: 0.4,
  },
  container_Text2: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
    opacity: 0.4,
  },
  container_Text: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
  },
  card_ScrollView: {
    position: 'relative',
  },
  bottom_Cards: {
    marginLeft: 20,
    marginRight: 20,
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
    backgroundColor: COLORS.Dark_White,
    borderRadius: 20,
  },
  card_Image: {
    fontSize: 30,
    padding: 10,
    height: 70,
    width: 70,
    marginLeft: 10,
    borderRadius: 20,
    alignSelf: 'center',
    backgroundColor: COLORS.shadow_Red,
  },
  index_Number: {
    color: COLORS.black,
    fontSize: 30,
    height: 50,
    width: 40,
    alignSelf: 'center',
  },
  card_Text: {
    height: 50,
    marginRight: 20,
  },
  card_heading: {
    color: COLORS.black,
    fontSize: 18,
    padding: 5,
    fontFamily: 'Poppins-Bold',
  },
  card_Course_Mins: {
    color: COLORS.black,
    fontSize: 13,
    marginLeft: 5,
  },
  card_PlayBtn: {
    color: COLORS.black,
    fontSize: 30,
    marginRight: 20,
    alignSelf: 'center',
  },
});
export {styles};
