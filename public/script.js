window.onload = function () {
    const encodeBtn = document.getElementById("encode");
    const decodeBtn = document.getElementById("decode");
    const upload = document.getElementById("uploadedFile");
    const treeArea = document.getElementById("treearea");
    const tempText = document.getElementById("temptext");
  
    encodeBtn.onclick = async function () {
      const uploadedFile = upload.files?.[0];
      if (!uploadedFile) {
        alert("No file uploaded!");
        return;
      }
  
      const formData = new FormData();
      formData.append("file", uploadedFile);
  
      try {
        const res = await fetch("/compress", {
          method: "POST",
          body: formData,
        });
  
        if (!res.ok) throw new Error("Compression failed!");
  
        const { file: encoded, tree, ratio } = await res.json();
  
        // Save compressed file as JSON
        const blob = new Blob([JSON.stringify({ file: encoded, tree })], { type: "application/json" });
        const url = window.URL.createObjectURL(blob);
  
        const a = document.createElement("a");
        a.href = url;
        a.download = uploadedFile.name.replace(/\.txt$/i, "") + "_compressed.huff";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
  
        // Update UI
        treeArea.textContent = "Huffman Tree: " + JSON.stringify(tree);
        tempText.textContent = "Compression Ratio: " + ratio;
  
        alert("File compressed and downloaded!");
      } catch (err) {
        alert("Request failed: " + err.message);
      }
    };
  
    decodeBtn.onclick = async function () {
      const uploadedFile = upload.files?.[0];
      if (!uploadedFile) {
        alert("No file uploaded!");
        return;
      }
  
      const formData = new FormData();
      formData.append("file", uploadedFile);
  
      try {
        const res = await fetch("/decompress", {
          method: "POST",
          body: formData,
        });
  
        if (!res.ok) throw new Error("Decompression failed!");
  
        const { text } = await res.json();
  
        const blob = new Blob([text], { type: "text/plain" });
        const url = window.URL.createObjectURL(blob);
  
        const a = document.createElement("a");
        a.href = url;
        a.download = uploadedFile.name.replace(/\.huff$/i, "") + "_decompressed.txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
  
        alert("File decompressed and downloaded!");
      } catch (err) {
        alert("Request failed: " + err.message);
      }
    };
  };
  