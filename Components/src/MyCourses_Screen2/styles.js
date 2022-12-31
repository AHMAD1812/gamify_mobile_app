import {StyleSheet, View} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    flex: 1,
  },
  bottom_Container: {
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20,
  },
  image: {
    marginTop: 30,
    height: 200,
    width: 340,
    borderRadius: 50,
  },
  firstHeading: {
    fontSize: 23,
    fontFamily: 'Poppins-Bold',
    marginTop: 25,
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
    backgroundColor: COLORS.shadow_Blue,
    borderRadius: 20,
  },
  index_Number: {
    color: COLORS.black,
    fontSize: 25,
    padding: 10,
    marginTop: 5,
  },
  card_Text: {
    height: 50,
  },
  card_heading: {
    color: COLORS.black,
    fontSize: 18,
    padding: 5,
  },
  card_Clock: {
    marginLeft: 5,
    color: COLORS.Orangecolor,
    fontSize: 15,
  },
  card_Course_Mins: {
    color: COLORS.Orangecolor,
    fontSize: 15,
    marginLeft: 5,
  },
  card_PlayBtn: {
    color: COLORS.Dark_Blue,
    fontSize: 50,
    padding: 10,
  },
});
export {styles};
