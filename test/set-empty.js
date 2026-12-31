'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const countries = require('../')()
const data = require('../data.json')

test('setEmpty keeps a single placeholder local to each list', function () {
  const originalLength = data.length
  countries.setEmpty('Choose').setEmpty('Select a Country')
  const other = require('../')()

  assert.equal(countries.getData().length, originalLength + 1)
  assert.deepEqual(countries.getData()[0], { value: '', label: 'Select a Country' })
  assert.equal(countries.getValue('choose'), undefined)
  assert.equal(other.getData().length, originalLength)
  assert.equal(data.length, originalLength)
  assert.equal(
    countries.getLabel(''),
    'Select a Country',
    'value "" should return "Select a Country"',
  )
  // Preserve current behavior: setEmpty does not normalize its labelMap key.
  assert.equal(
    countries.getValue('Select a Country'),
    undefined,
    'mixed-case placeholder lookup currently returns undefined',
  )
})
