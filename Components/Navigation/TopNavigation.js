import React from 'react';
import SignIn from '../src/SignInScreen/index';
import SignUp from '../src/SignUpScreen/index';
import ForgotPassword from '../src/ForgetPass/index';
import Verification from '../src/OTPVarification/index';
import SetNewPassword from '../src/SetPasswordScreen/index';
import Categories from '../src/Categories/index';
import Search from '../src/SearchScreen/index';
import VideoScreen from '../src/VideoScreen/index';
import CourseDetail from '../src/CourseDetail';
import Tabs from './Tabs';
import FilterScreen from '../src/FilterScreen/index';
import MyCourseScreen from '../src/MyCourses/index';
import VideoChat from '../src/VideoChat/index';
import Chat from '../src/ChatScreen/index';
import EditProfile from '../src/ProfileScreens/EditProfile/index';
import TrackingCourse from '../src/CourseTracking/index';
import CertificateScreen from '../src/Certificate';
import LeaderBoard from '../src/LeaderBoard';
import Settings from '../src/Settings';
import NotificationDetail from '../src/NotificationDetails';
import NotificationScreen from '../src/NotificationScreen';
import {useSelector} from 'react-redux';
// import TransactionScreen from '../src/TransactionHistory/index';
// import SuccessfullyScreen from '../src/SuccessfullScreen/index';
// import Popularity from '../src/Popularity/index';
// import Feedback from '../src/FeedBackScreen/index';
// import offer from '../src/OfferScreen/index';
// import HelpScreen from '../src/Help/index';
// import Checkout from '../src/CheckoutScreen/index';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {COLORS} from '../Constants/Colors';
import ChangePassword from '../src/Change Password';
import Points from '../src/PointsScreen';
const TopNavigation = () => {
  const data = useSelector(state => state.reducer);

  return data?.token ? <HomeStack /> : <AuthStack />;
};

const AuthStack = () => {
  const Stack = createNativeStackNavigator();
  const splashScreen = useSelector(state => state.splashScreen);
  return (
    <Stack.Navigator
      initialRouteName="SignIn"
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.Dark_Blue,
          headerShown: false,
        },
      }}>
      <Stack.Screen
        name="SignIn"
        component={SignIn}
        options={{
          title: 'Sign in your Account',
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPassword}
        options={{
          title: 'Forgot Password',
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="VerificationScreen"
        component={Verification}
        options={{
          title: 'Verification',
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="SetPassword"
        component={SetNewPassword}
        options={{
          title: 'Register',
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUp}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Categories"
        component={Categories}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
    </Stack.Navigator>
  );
};

const HomeStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={Tabs}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SearchFile"
        component={Search}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CourseDetail"
        component={CourseDetail}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="videoScreen"
        component={VideoScreen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="FilterScreen"
        component={FilterScreen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="MyCourses"
        component={MyCourseScreen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="VideoChat"
        component={VideoChat}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="EditProfile"
        component={EditProfile}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="Tracking Course"
        component={TrackingCourse}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Certification"
        component={CertificateScreen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="Chat"
        component={Chat}
        options={({route}) => ({
          headerTitleAlign: 'center',
          title: route.params.username,
          headerBackTitleVisible: false,
          headerTintColor: COLORS.Dark_Blue,
        })}
      />
      <Stack.Screen
        name="Settings"
        component={Settings}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Points"
        component={Points}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="LeaderBoard"
        component={LeaderBoard}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Notification"
        component={NotificationScreen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="NotificationDetail"
        component={NotificationDetail}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
export default TopNavigation;
