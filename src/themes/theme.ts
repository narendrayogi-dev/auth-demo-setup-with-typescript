export const myTheme = {
    // any keys
    colors: {
        background: '#000000',
    text: '#ffffff',
    primary: '#9b59b6'
    },
    components: {
        // any number of nesting
        button: {
            deepKey: {}
        }
    },
    utils: {
        // you can even use functions here
        hexToRGBA: () => {}
    },
    // or compute your themes with functions and spread operators
    // ...premiumFeatures,
    // ...getMyColors()
}