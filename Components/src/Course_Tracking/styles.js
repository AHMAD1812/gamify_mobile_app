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
  firstHeading: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    marginTop: 25,
    color: COLORS.black,
  },
  image: {
    marginTop: 20,
    height: 180,
    width: 320,
    alignSelf: 'center',
    borderRadius: 50,
  },

  secondHeading: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    marginTop: 15,
    alignSelf: 'center',
    color: COLORS.black,
  },
  graph: {
    marginTop: 10,
    height: 190,
    width: 210,
    alignSelf: 'center',
  },

  bottom_Card: {
    width: '90%',
    height: '15%',
    alignSelf: 'center',
    backgroundColor: COLORS.shadow_Blue,
    marginTop: 10,
    borderRadius: 30,
  },
  course: {
    width: 80,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
    alignContent: 'center',
    alignSelf: 'center',
    padding: 10,
    marginLeft: 10,
  },
  course_limit: {
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Bold',
    fontSize: 25,
    alignContent: 'center',
    alignSelf: 'center',
    marginLeft: 10,
  },
  Line: {
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
    fontSize: 55,
    alignContent: 'center',
    alignSelf: 'center',
    height: 90,
    marginLeft: 20,
  },

  completion: {
    width: 120,
    marginRight: 10,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Medium',
    alignContent: 'center',
    alignSelf: 'center',
    padding: 10,
    fontSize: 15,
  },

  completion_limit: {
    color: COLORS.Orangecolor,
    fontFamily: 'Poppins-Bold',
    alignContent: 'center',
    alignSelf: 'center',
    fontSize: 25,
  },
});
export {styles};
