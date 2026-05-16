
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { exec } = require("child_process");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use(express.static("public"));

if(!fs.existsSync("downloads")){
  fs.mkdirSync("downloads");
}

app.use("/downloads", express.static("downloads"));

app.post("/download", (req, res) => {

  const videoUrl = req.body.url;

  const quality = req.body.quality || "best";

  if(!videoUrl){

    return res.status(400).json({
      error:"No URL Provided"
    });
  }

  const fileName = `video_${Date.now()}.mp4`;

  const outputPath = `downloads/${fileName}`;

  let platform = "Video";

  if(videoUrl.includes("instagram")){
    platform = "Instagram";
  }
  else if(videoUrl.includes("facebook")){
    platform = "Facebook";
  }
  else if(videoUrl.includes("youtube")){
    platform = "YouTube";
  }
  else if(videoUrl.includes("tiktok")){
    platform = "TikTok";
  }

  const command = `python -m yt_dlp --no-check-certificates --restrict-filenames -f ${quality} -o "${outputPath}" --write-thumbnail --print title ${videoUrl}`;

  console.log(command);

  exec(command, (error, stdout, stderr) => {

    console.log(stdout);
    console.log(stderr);

    if(error){

      return res.status(500).json({
        error:"Failed to download video"
      });
    }

    const title = stdout.split("\n")[0] || "Video Downloaded";

    let thumbnail = "https://placehold.co/600x400/png";

    const files = fs.readdirSync("downloads");

    const thumb = files.find(file =>
      file.includes(fileName.replace(".mp4", "")) &&
      (
        file.endsWith(".jpg") ||
        file.endsWith(".webp") ||
        file.endsWith(".png")
      )
    );

    if(thumb){
      thumbnail = `/downloads/${thumb}`;
    }

    res.json({
      title,
      platform,
      thumbnail,
      download:`/downloads/${fileName}`
    });

  });

});

const PORT = 3000;

app.listen(PORT, () => {

  console.log(`🚀 Server running on http://localhost:${PORT}`);

});