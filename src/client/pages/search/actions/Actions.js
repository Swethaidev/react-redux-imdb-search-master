import { history, push } from 'react-router-redux'
import fetch from 'isomorphic-fetch'

// Async actions
// const apiKey = '966e5931'
// return fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(inputText.trim())}&apikey=${apiKey}`)

import {
  REQUEST_FILM_DATA,
  RECEIVE_FILM_DATA,
  SET_SELECTED_FILM
} from './ActionTypes'

const mapFilmData = (filmData) => filmData

const requestFilmData = (inputText) => ({
  type: REQUEST_FILM_DATA,
  inputText
})

const receiveFilmData = (json) => {
  let filmData = []
  if (json && json.Response === 'True' && Array.isArray(json.Search)) {
    filmData = json.Search.map(mapFilmData)
  }
  return {
    type: RECEIVE_FILM_DATA,
    filmData
  }
}

export const fetchFilmData = (inputText) => {
  return (dispatch) => {
    // Optional: guard empty queries
    if (!inputText || !inputText.trim()) {
      dispatch(receiveFilmData({ Response: 'False' }))
      return Promise.resolve()
    }

    const apiKey = '966e5931'         // <-- put your key here
    const q = encodeURIComponent(inputText.trim())  // encode user input

    dispatch(requestFilmData(inputText))

    return fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(inputText.trim())}&apikey=${apiKey}`)
    //return fetch(`https://www.omdbapi.com/?s=${q}&apikey=${apiKey}`)
      .then((response) => response.json())
      .then((json) => {
        dispatch(receiveFilmData(json))
      })
      .catch(() => {
        // Basic error path -> empty results
        dispatch(receiveFilmData({ Response: 'False' }))
      })
  }
}

// Route changes
export const proceedToDetails = (filmObject) => {
  return (dispatch, getState) => {
    const { selectedFilm } = getState()
    dispatch(push('/details'))
  }
}

// Page actions
let selectedFilm = ''

export const setSelectedFilm = (selectedFilm) => ({
  type: SET_SELECTED_FILM,
  selectedFilm
})
