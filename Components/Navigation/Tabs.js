import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import Main_Screen from '../src/Main/Main_Screen';
import VideoChat from '../src/MyCourseVideo/VideoChatScreen/VideoChat';
import MyCourse_Screen from '../src/MyCourses/MyCourse_Screen';
import Profile from '../src/Profile_Screens/My_Profile_Screen/Profile';
const Tab = createBottomTabNavigator();
const Tabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="MainScreen"
      screenOptions={{
        tabBarAllowFontScaling: false,
        tabBarStyle: {position: 'relative'},
      }}>
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'Home',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="home-outline" color={color} size={size} />
          ),
        }}
        name="MainScreen"
        component={Main_Screen}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'MyCourses',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="analytics-outline" color={color} size={size} />
          ),
        }}
        name="MyCourses"
        component={MyCourse_Screen}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'Chat',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="chatbox-outline" color={color} size={size} />
          ),
        }}
        name="Chat"
        component={VideoChat}
      />
      <Tab.Screen
        options={{
          tabBarAllowFontScaling: false,
          tabBarLabel: 'profile',
          headerShown: false,
          tabBarIcon: ({color, size}) => (
            <Icon name="person-outline" color={color} size={size} />
          ),
        }}
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  );
};
export default Tabs;
