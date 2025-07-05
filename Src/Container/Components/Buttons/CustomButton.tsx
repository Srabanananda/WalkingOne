import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from "react-native";

export enum ButtonType {
    FILLED = 'filled',
    UNFILLED = 'unfilled',
}

type CustomButtonProps = {
    title: string;
    onPress?: () => void;
    disabled?: boolean;
    type?: ButtonType;
    style?: object;
    textStyle?: object;
    loading?: boolean;
};

const CustomButton = ({
    title,
    onPress,
    disabled = false,
    type = ButtonType.UNFILLED,
    style,
    textStyle,
    loading = false,
}: CustomButtonProps) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            style={[type == ButtonType.UNFILLED ? styles.unfilledbutton : styles.filledButton, style, disabled && styles.disabledButton]}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#fff" />
            ) : (
                <Text style={[type == ButtonType.UNFILLED ? styles.unfilledbuttonText : styles.filledbuttonText, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}
const styles = StyleSheet.create({
    unfilledbutton: {
        borderWidth: 1,
        borderColor: '#8B2323',
        borderRadius: 4,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 36,
    },
    filledButton: {
        backgroundColor: '#8B2323',
        height: 50,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    disabledButton: {
        backgroundColor: '#CCCCCC',
    },
    unfilledbuttonText: {
        color: '#8B2323',
        fontSize: 16,
        fontWeight: '500',
    },
    filledbuttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '500',
    },
})
export default CustomButton;