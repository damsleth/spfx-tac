'use strict'

const gulp = require('gulp')
const build = require('@microsoft/sp-build-web')
build.configureWebpack.mergeConfig({
  additionalConfiguration: (generatedConfiguration) => {
    generatedConfiguration.plugins.forEach((plugin, i) => {
      if (plugin.options && plugin.options.mangle) {
        generatedConfiguration.plugins.splice(i, 1)
      }
    })

    return generatedConfiguration
  }
})
build.initialize(gulp)