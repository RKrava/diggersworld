module.exports = function override(config) {
  config.resolve.fallback = {
    ...config.resolve.fallback,
    buffer: require.resolve('buffer/'),
    crypto: require.resolve('crypto-browserify'),
    fs: false,
    http: require.resolve('stream-http'),
    https: false,
    net: false,
    path: require.resolve('path-browserify'),
    stream: require.resolve('stream-browserify'),
    tls: false,
    util: require.resolve('util/'),
    zlib: require.resolve('browserify-zlib')
  }

  return config
}
