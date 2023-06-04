import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {useSelector} from 'react-redux';
import {COLORS} from '../Constants/Colors';
import Categories from '../src/Categories/index';
import CertificateScreen from '../src/Certificate';
import ChangePassword from '../src/Change Password';
import Chat from '../src/ChatScreen/index';
import CourseDetail from '../src/CourseDetail';
import TrackingCourse from '../src/CourseTracking/index';
import Favourite from '../src/FavouriteCourses';
import FilterScreen from '../src/FilterScreen/index';
import ForgotPassword from '../src/ForgetPass/index';
import LeaderBoard from '../src/LeaderBoard';
import NotificationDetail from '../src/NotificationDetails';
import NotificationScreen from '../src/NotificationScreen';
import Verification from '../src/OTPVarification/index';
import Points from '../src/PointsScreen';
import EditProfile from '../src/ProfileScreens/EditProfile/index';
import Search from '../src/SearchScreen/index';
import SetNewPassword from '../src/SetPasswordScreen/index';
import Settings from '../src/Settings';
import SignIn from '../src/SignInScreen/index';
import SignUp from '../src/SignUpScreen/index';
import VideoScreen from '../src/VideoScreen/index';
import Support from '../src/Support';
import Tabs from './Tabs';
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
          unmountonBlur: true,
        }}
      />
      <Stack.Screen
        name="SearchFile"
        component={Search}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
          unmountonBlur: true,
        }}
      />
      {/* <Stack.Screen
        name="MyCourses"
        component={MyCourseScreen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
          unmountonBlur: true,
        }}
      /> */}
      <Stack.Screen
        name="Favourite"
        component={Favourite}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          unmountonBlur: true,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="CourseDetail"
        component={CourseDetail}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
          unmountonBlur: true,
        }}
      />
      <Stack.Screen
        name="videoScreen"
        component={VideoScreen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          unmountonBlur: true,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="FilterScreen"
        component={FilterScreen}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          unmountonBlur: true,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfile}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          unmountonBlur: true,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="Tracking Course"
        component={TrackingCourse}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          unmountonBlur: true,
        }}
      />
      <Stack.Screen
        name="Certification"
        component={CertificateScreen}
        options={{
          unmountonBlur: true,
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
        }}
      />

      <Stack.Screen
        name="Chat"
        component={Chat}
        options={({route}) => ({
          unmountonBlur: true,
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
          unmountonBlur: true,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          unmountonBlur: true,
          headerTintColor: COLORS.Dark_White,
        }}
      />
      <Stack.Screen
        name="Points"
        component={Points}
        options={{
          headerShadowVisible: false,
          headerShown: false,
          unmountonBlur: true,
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
          unmountonBlur: true,
        }}
      />
      <Stack.Screen
        name="Notification"
        component={NotificationScreen}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
          unmountonBlur: true,
        }}
      />
      <Stack.Screen
        name="Support"
        component={Support}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
          unmountonBlur: true,
        }}
      />
      <Stack.Screen
        name="NotificationDetail"
        component={NotificationDetail}
        options={{
          headerShadowVisible: false,
          headerTintColor: COLORS.Dark_White,
          headerShown: false,
          unmountonBlur: true,
        }}
      />
    </Stack.Navigator>
  );
};
export default TopNavigation;
