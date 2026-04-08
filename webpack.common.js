const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.export = {
    entry: "./src/index.js",

    output: {
        filename: "main.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },

    module: {
        rules: [
        {
            test: /\.css$/,
            use: ["style-loader", "css-loader"],
        },
        {
            test: /\.(png|jpg|jpeg|gif|svg)$/i,
            type: "asset/resource",
        },
        ],
    },

    plugins: [
        new HtmlWebpackPlugin({
        template: "./src/template.html",
        }),
    ],
}