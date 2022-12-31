import {StyleSheet} from 'react-native';
import {COLORS} from '../../Constants/Colors';
const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: COLORS.Dark_White,
    height: '93%',
  },
  bottom_Container: {
    height: '100%',
    marginLeft: 20,
    marginRight: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  scrollView: {
    height: '94%',
  },
  image: {
    marginTop: 10,
    height: 250,
    width: 340,
    borderRadius: 20,
  },
  firstHeading: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    marginTop: 25,
    color: COLORS.black,
  },
  courseText: {
    width: '90%',
    fontSize: 15,
    color: COLORS.black,
    marginTop: 20,
  },
  bottom_Navigator: {
    width: '100%',
  },
  container_Text: {
    fontSize: 18,
    color: COLORS.Dark_Blue,
    fontFamily: 'Poppins-Regular',
  },
});
export {styles};
