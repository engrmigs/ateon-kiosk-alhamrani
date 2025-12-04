class SEOWriter {
  locationTemplate = `
  location $location$ {
      rewrite ^ /index.html break;
      sub_filter_once off;
      sub_filter '<meta toreplace>' '$subFilter$';
  }
`
  getResult() {
    return this.locationTemplate.replace('$subFilter$', "")
  }

  addLocation(content = "/default") {
    this.locationTemplate = this.locationTemplate.replace('$location$', content)
    return this
  }

  addTitle(content = "Default Title") {
    this.locationTemplate = this.locationTemplate.replace('$subFilter$', `<title>${content}</title> <meta name="og:title" content="${content}"> $subFilter$`)
    return this
  }

  addDescription(content = "Default Description") {
    this.locationTemplate = this.locationTemplate.replace('$subFilter$', `<meta name="description" content="${content}"> <meta name="og:description" content="${content}"> $subFilter$`)
    return this
  }

  addImage(content = "Default Image/No Image") {
    this.locationTemplate = this.locationTemplate.replace('$subFilter$', `<meta name="og:image" content="${content}"> $subFilter$`)
    return this
  }
}

module.exports = SEOWriter