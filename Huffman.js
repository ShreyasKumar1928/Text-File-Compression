export class HuffmanCoder {
    buildFrequencyTable(text) {
      const freq = {};
      for (const char of text) {
        freq[char] = (freq[char] || 0) + 1;
      }
      return freq;
    }
  
    buildTree(freq) {
      const nodes = Object.entries(freq).map(([char, f]) => [f, char]);
      while (nodes.length > 1) {
        nodes.sort((a, b) => a[0] - b[0]);
        const left = nodes.shift();
        const right = nodes.shift();
        nodes.push([left[0] + right[0], [left, right]]);
      }
      return nodes[0];
    }
  
    buildCodes(node, prefix = "", map = {}) {
      if (typeof node[1] === "string") {
        map[node[1]] = prefix;
      } else {
        this.buildCodes(node[1][0], prefix + "0", map);
        this.buildCodes(node[1][1], prefix + "1", map);
      }
      return map;
    }
  
    encode(text) {
      const freq = this.buildFrequencyTable(text);
      const tree = this.buildTree(freq);
      const codes = this.buildCodes(tree);
  
      let encoded = "";
      for (const char of text) {
        encoded += codes[char];
      }
      return { encoded, tree, codes };
    }
  
    decode(encoded, tree) {
      let result = "";
      let node = tree;
      for (const bit of encoded) {
        node = bit === "0" ? node[1][0] : node[1][1];
        if (typeof node[1] === "string") {
          result += node[1];
          node = tree;
        }
      }
      return result;
    }
  }
  