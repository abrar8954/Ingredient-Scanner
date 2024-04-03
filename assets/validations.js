import * as yup from 'yup';


export default {
    createProfileValidationSchema: yup.object().shape({
        name: yup.string()
            .min(3, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Your name is required"),
        age: yup
            .string()
            .max(3, "Too Long")
            .required('Age is Required'),

        country: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Country is required"),

        language: yup.string()
            .min(3, "Mininum 3 characters")
            .max(50, "Too Long")
            .required("Language is required"),



    }),

    personalDataValidationSchema: yup.object().shape({
        name: yup.string()
            .min(3, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Your name is required"),

        age: yup
            .string()
            .max(3, "Too Long")
            .required('Age is Required'),

        country: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Country is required"),


    }),

    languageValidationSchema: yup.object().shape({
        lang: yup.string()
            .min(3, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Language is required"),

        reportResultLang: yup.string()
            .min(3, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Language is required"),

    }),

}
