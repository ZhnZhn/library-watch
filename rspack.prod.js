"use strict"

const path = require("path")
, HtmlRspackPlugin = require("html-rspack-plugin")
, babelConfig = require("./babel.config")
, { rspack } = require("@rspack/core");

module.exports = {
  mode: "production",
  cache: true,
  entry: {
    lib: [
       "react",                                        
       "react-dom/client",                                    
       "chart.js",                                 
       "raven-js"        
    ],
    app: {
      import: path.resolve("src", "index.jsx"),
      dependOn: "lib"
    }    
  },
  output: {
      path: path.resolve("app"),
      filename: "[name]_[chunkhash].js",
      chunkFilename: "[name]_[chunkhash].js",
      publicPath: "app/"
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /(node_modules)/,
        use: {
          loader: "babel-loader",
          options: {
             cacheDirectory: true,
             ...babelConfig
          }
        },        
        include: [
          path.join(__dirname),
          path.join(__dirname, "src"),
        ]
      }
    ]
  },
  resolve: {
    modules: ["node_modules"],
    extensions: [".js", ".jsx"]    
  },
  plugins : [          
    new HtmlRspackPlugin({ 
      minify: false,
      filename: path.resolve("index.html"),
      template: path.resolve("template", "index.ejs"),
      inject: false
    })
  ],
  optimization: {        
    minimize: true,    
    minimizer: [
       new rspack.SwcJsMinimizerRspackPlugin()
    ]
  },
  stats: {    
    colors: true
  }
}
