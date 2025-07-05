import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, SafeAreaView } from 'react-native';
import { ButtonType, CustomButton } from '../../../Components/Buttons';


export default function LoginScreen() {
    return (
        <SafeAreaView style={styles.container}>
            {/* Logo and Title */}
            <View style={{ marginTop: 30, marginBottom: 50 }}>
                <Text style={styles.logo}>
                    <Text style={{ color: '#1A1A1A', fontWeight: 'bold' }}>W</Text>
                    <Text style={{ color: '#A32A2A', fontWeight: 'bold' }}>1</Text>
                </Text>
                <Text style={styles.logoSubtitle}>Walking1</Text>
            </View>

            {/* Welcome Text */}
            <Text style={styles.welcome}>Welcome back to W1</Text>
            <Text style={styles.loginHint}>Log In to your account</Text>

            {/* Email Button */}
            <TouchableOpacity style={styles.emailBtn}>
                <Text style={styles.emailBtnText}>Continue with Email</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerRow}>
                <View style={styles.divider} />
                <Text style={styles.orText}>or</Text>
                <View style={styles.divider} />
            </View>

            {/* Mobile No Button */}
            <CustomButton title='Continue with Mobile No.' type={ButtonType.UNFILLED} />

            {/* Sign up */}
            <View style={styles.signupRow}>
                <Text style={styles.signupHint}>Don’t have an account? </Text>
                <TouchableOpacity>
                    <Text style={styles.signupLink}>Sign up</Text>
                </TouchableOpacity>
            </View>

            {/* Policy Links */}
            <Text style={styles.policyHint}>
                By signing in, you agree to our{' '}
                <Text
                    style={styles.policyLink}
                    onPress={() => Linking.openURL('https://your-privacy-policy-link.com')}
                >
                    Privacy Policy
                </Text>{' '}
                and{' '}
                <Text
                    style={styles.policyLink}
                    onPress={() => Linking.openURL('https://your-terms-link.com')}
                >
                    Terms of Service
                </Text>
            </Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: '#fff',
        justifyContent: 'flex-start',
    },
    logo: {
        fontSize: 32,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    logoSubtitle: {
        color: '#2E3A43',
        fontSize: 12,
        marginTop: 2,
        marginLeft: 2,
    },
    welcome: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E3A43',
        marginBottom: 4,
    },
    loginHint: {
        fontSize: 13,
        color: '#888',
        marginBottom: 32,
    },
    emailBtn: {
        backgroundColor: '#8B2323',
        height: 50,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emailBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: '#bbb',
    },
    orText: {
        marginHorizontal: 8,
        color: '#555',
        fontSize: 15,
    },
    mobileBtn: {
        borderWidth: 1,
        borderColor: '#8B2323',
        borderRadius: 4,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 36,
    },
    mobileBtnText: {
        color: '#8B2323',
        fontSize: 16,
        fontWeight: '500',
    },
    signupRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 28,
    },
    signupHint: {
        color: '#444',
        fontSize: 14,
    },
    signupLink: {
        color: '#8B2323',
        fontWeight: '500',
        textDecorationLine: 'underline',
        fontSize: 14,
    },
    policyHint: {
        color: '#2E3A43',
        textAlign: 'center',
        fontSize: 12,
        position: 'absolute',
        bottom: 18,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
    },
    policyLink: {
        color: '#007AFF',
        textDecorationLine: 'underline',
    },
});