const {merge} = require("webpack-merge");
const common = require("./webpack.common.js");

module.export = merge(common,{
    mode: "development",
    devtool: "inline-source-map",

    devServer: {
        static: "./dist",
        hot: true,
        open: true,
        port: 3000,
    },
});