import { colors, fonts } from '../../../assets';

const {
    urbanistRegular,
    urbanistSemiBold,
    urbanistMedium,
    urbanistBold,
    urbanistLight,
} = fonts;

const fontStyle = (props) => {
    const { semibold, medium, bold, regular, light } = props;
    if (regular) {
        return urbanistRegular;
    } else if (bold) {
        return urbanistBold;
    } else if (semibold) {
        return urbanistSemiBold;
    } else if (medium) {
        return urbanistMedium;
    } else if (light) {
        return urbanistLight;

    }

    else {
        return urbanistRegular;
    }
};

export const textStyle = (props) => {
    const { center, color, size, primary, poppins } = props;
    const fontFamily = fontStyle(props);

    return {
        fontFamily,
        marginBottom: poppins ? -3 : 0,
        textAlign: center ? 'center' : 'left',
        color: primary ? colors.$primary : color,
        fontSize: size,
    };
};

