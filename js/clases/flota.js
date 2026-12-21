export default class Flota {
  constructor(bicis = []) {
    this.bicis = bicis;
  }

  add(bici) {
    if (this.bicis.filter((b) => b.id === bici.id).length)
      throw new Error("Id repetido: " + bici.id);
    else this.bicis.push(bici);
    return this;
  }

  get size() {
    return this.bicis.length;
  }

  searchById(id) {
    const result = this.bicis.filter((o) => o.id === id);
    if (!result.length) return null;
    else return result[0];
  }

  searchByType(type) {
    const result = this.bicis.filter((o) => o.type === type);
    if (!result.length) return null;
    else return result[0];
  }

  totalCost(days) {
    return this.bicis.reduce((p, c) => c.coste(days) + p.coste(days));
  }
}
