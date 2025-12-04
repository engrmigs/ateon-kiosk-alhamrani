class SitemapWriter {
  locationTemplate = `\n\t<url>
    <!-- $ls$ -->
  </url>`;
  getResult() {
    return this.locationTemplate.replace('<!-- $ls$ -->', "")
  }

  addLocation(content, baseDomain) {
    this.locationTemplate = this.locationTemplate.replace("<!-- $ls$ -->", `<loc>${baseDomain}${content}</loc><!-- $ls$ -->`)
    return this
  }

  addLastModified(dt = new Date()) {
    const year = dt.getFullYear()
    const month = this.pad(dt.getMonth() + 1, 2)
    const day = this.pad(dt.getDay(), 2)
    this.locationTemplate = this.locationTemplate.replace("<!-- $ls$ -->", `\n\t\t<lastmod>${year}-${month}-${day}</lastmod> <!-- $ls$ -->`)
    return this
  }

  addChangeFrequency(content = "daily") {
    this.locationTemplate = this.locationTemplate.replace("<!-- $ls$ -->", `\n\t\t<changefreq>${content}</changefreq> <!-- $ls$ -->`)
    return this
  }

  addPriority(content = "0.8") {
    this.locationTemplate = this.locationTemplate.replace("<!-- $ls$ -->", `\n\t\t<priority>${content}</priority> <!-- $ls$ -->`)
    return this
  }

  pad(n, width, z) {
    z = z || '0';
    n = n + '';
    return n.length >= width ? n : new Array(width - n.length + 1).join(z) + n;
  }
}

module.exports = SitemapWriter