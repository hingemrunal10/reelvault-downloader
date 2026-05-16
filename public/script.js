const input = document.getElementById("videoUrl");

// Auto paste detection

document.addEventListener("paste", async (e) => {

  const text = e.clipboardData.getData("text");

  input.value = text;

});

async function downloadVideo(){

  const url = document.getElementById("videoUrl").value;

  const quality = document.getElementById("quality").value;

  const result = document.getElementById("result");

  if(!url){

    alert("Please paste a video link");

    return;
  }

  result.innerHTML = `

    <div class="loader">

      <div class="spinner-border text-info"></div>

      <p class="mt-3">Fetching Video...</p>

      <div class="progress mt-3">
        <div class="progress-bar progress-bar-striped progress-bar-animated" style="width:100%">
          Processing
        </div>
      </div>

    </div>

  `;

  try{

    const response = await fetch("/download", {

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        url,
        quality
      })

    });

    const data = await response.json();

    if(data.error){

      result.innerHTML = `

        <div class="alert alert-danger">
          ${data.error}
        </div>

      `;

      return;
    }

    result.innerHTML = `

      <div class="result-card">

        <img src="${data.thumbnail}" alt="thumbnail">

        <h3>${data.title}</h3>

        <p class="mt-2">${data.platform} Video Detected</p>

        <a href="${data.download}" class="download-link" download>
          ⬇ Download Video
        </a>

      </div>

    `;

  }
  catch(error){

    result.innerHTML = `

      <div class="alert alert-danger">
        Failed to process video
      </div>

    `;
  }
}