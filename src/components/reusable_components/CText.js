import React from 'react';
import { Text } from 'react-native';

import PropTypes from 'prop-types';
import { textStyle } from '../styles/CTextStyle';
import { useTranslation } from '../../contexts/LocalizationContext';
import { colors } from '../../../assets';

const CText = (props) => {
    const { getLanguageKey } = useTranslation();

    return (
        <Text
            numberOfLines={props.numberOfLines}
            style={[textStyle(props), props.style]}
            onPress={!props.disabled ? props.onPress : () => { }}>
            {props.languageKey ? getLanguageKey(props.languageKey) : props.children}
        </Text>
    );
};

CText.propTypes = {
    children: PropTypes.node,
    semibold: PropTypes.bool,
    medium: PropTypes.bool,
    italic: PropTypes.bool,
    center: PropTypes.bool,
    color: PropTypes.string,
    size: PropTypes.any,
    style: PropTypes.any,
    primary: PropTypes.bool,
    numberOfLines: PropTypes.number,
    icomoon: PropTypes.bool,
    bold: PropTypes.bool,
    poppins: PropTypes.bool,
};

CText.defaultProps = {
    color: colors.$darkBlue,
};

export default CText;
