import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { nanoid } from "nanoid";
import { isValidUrl, isValidShortcode } from "../utils/validate";
import { saveToStorage, isShortcodeTaken } from "../dataModel";
import { logEvent } from "../utils/logger";

export default function URLForm({ onNewLink }) {
  const [inputs, setInputs] = useState([{ url: "", validity: "", shortcode: "" }]);

  const handleChange = (i, e) => {
    const newInputs = [...inputs];
    newInputs[i][e.target.name] = e.target.value;
    setInputs(newInputs);
  };

  const addField = () => {
    if (inputs.length < 5) setInputs([...inputs, { url: "", validity: "", shortcode: "" }]);
  };

  const handleSubmit = () => {
    inputs.forEach(({ url, validity, shortcode }) => {
      if (!isValidUrl(url)) {
        alert("Invalid URL");
        logEvent("Invalid URL", { url });
        return;
      }

      let finalCode = shortcode || nanoid(6);
      if (shortcode && !isValidShortcode(shortcode)) {
        alert("Invalid shortcode");
        logEvent("Invalid shortcode", { shortcode });
        return;
      }

      if (isShortcodeTaken(finalCode)) {
        alert(`Shortcode "${finalCode}" already taken`);
        logEvent("Shortcode collision", { finalCode });
        return;
      }

      const expireTime = new Date(Date.now() + ((parseInt(validity) || 30) * 60000)).toISOString();
      const entry = { url, createdAt: new Date().toISOString(), expireAt: expireTime };

      saveToStorage(finalCode, entry);
      logEvent("Shortcode created", { finalCode, url, expireTime });
      onNewLink(finalCode, url);
    });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {inputs.map((input, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2 }}>
          <TextField label="Original URL" name="url" value={input.url} onChange={(e) => handleChange(i, e)} fullWidth />
          <TextField label="Validity (min)" name="validity" value={input.validity} onChange={(e) => handleChange(i, e)} type="number" />
          <TextField label="Custom Shortcode" name="shortcode" value={input.shortcode} onChange={(e) => handleChange(i, e)} />
        </Box>
      ))}
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button variant="outlined" onClick={addField}>+ Add More</Button>
        <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
      </Box>
    </Box>
  );
}
