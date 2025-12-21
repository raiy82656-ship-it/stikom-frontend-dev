// State global sederhana
export const store = {
  state: {
    pageViews: 0 // jumlah halaman yg diakses
  },

  // memperbarui state
  setState(partial) {
    // ini cara untuk merubah data pada state hanya yang sesuai dengan property dari parameter partial (tidak merubah seluruh isi dari state)
    this.state = { ...this.state, ...partial };
    window.dispatchEvent(new CustomEvent("statechange", { detail: this.state }));
  },

  // funsi untuk nambah jumlah pageViews
  incrementPageViews() {
    this.setState({ pageViews: (this.state.pageViews || 0) + 1 });
  }
};