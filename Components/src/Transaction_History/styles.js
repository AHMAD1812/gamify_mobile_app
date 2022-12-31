import {StyleSheet} from 'react-native';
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
    height: 250,
    width: 340,
    borderRadius: 20,
  },
  firstHeading: {
    fontSize: 25,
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
    marginTop: 20,
    backgroundColor: COLORS.shadow_Blue,
    borderRadius: 20,
  },
  index_Number: {
    color: COLORS.Dark_Blue,
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    alignSelf: 'center',
    marginTop: 5,
  },
  bottom_Card_Image: {
    height: 60,
    width: 55,
    borderRadius: 10,
    marginLeft: 15,
    alignSelf: 'center',
  },
  card_Text: {
    height: 50,
  },
  card_heading: {
    color: COLORS.black,
    fontSize: 17,
    padding: 5,
    alignSelf: 'center',
  },
});
export {styles};
