module.exports={
    testEnvironment:"jsdom",//
    transform:{
        "^.+\\.[jt]sx?$":"babel-jest"//
    },
    moduleFileExtensions:["js","jsx"],//look for only js or jsx files
    setupFilesAfterEnv:["@testing-library/jest-dom"],//consider this package before run starts.
    reporters:[
        "default",
        [
            "jest-html-reporter",
            {
                pageTitle:"Test Report",
                outputPath:"reports/test-report.html"
            }
        ]
    ]


}