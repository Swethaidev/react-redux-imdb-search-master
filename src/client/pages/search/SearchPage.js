import React, { Component, PropTypes } from 'react'
import { connect } from 'react-redux'
import FilmList from '../../components/FilmList'
import { proceedToDetails, setSelectedFilm, fetchFilmData } from './actions/Actions'

class SearchPage extends Component {

  constructor(props) {
    super(props)
    this.onClick = this.onClick.bind(this)
    this.onKeyUp = this.onKeyUp.bind(this)   // ✅ bind properly
  }

  onKeyUp(e) {   // ✅ old method syntax
    if (e.key === 'Enter') {
      const val = e.target.value.trim()
      if (val) this.props.fetchFilmData(val)
    }
  }

  onClick(index) {
    this.props.setSelectedFilm(this.props.filmData[index])
    this.props.proceedToDetails()
  }

  render() {
    const { filmData } = this.props

    return (
      <div className="film-search">
        <label className="branding-text-white annotation">Search</label>

        {/* ✅ call the bound method */}
        <input
          className="branding-text-black"
          type="text"
          id="one"
          placeholder="Search"
          onKeyUp={this.onKeyUp}
        />

        {filmData && filmData.length > 0 &&
          <FilmList data={filmData} onClick={(index) => this.onClick(index)} />
        }
      </div>
    )
  }
}

SearchPage.propTypes = {
  filmData: PropTypes.array.isRequired,
  setSelectedFilm: PropTypes.func.isRequired,
  proceedToDetails: PropTypes.func.isRequired
}

const mapStateToProps = (state) => {
  const { filmDataState } = state
  const { isLoading, filmData } = filmDataState || {
    isLoading: true,
    filmData: []
  }
  return { isLoading, filmData }
}

const mapDispatchToProps = (dispatch) => ({
  fetchFilmData: (inputText) => dispatch(fetchFilmData(inputText)),
  setSelectedFilm: (filmObject) => dispatch(setSelectedFilm(filmObject)),
  proceedToDetails: () => dispatch(proceedToDetails())
})

export default connect(mapStateToProps, mapDispatchToProps)(SearchPage)
