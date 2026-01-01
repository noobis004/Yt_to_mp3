const { YtDlp } = require('ytdlp-nodejs')

const ytdlp = new YtDlp();

const url = process.argv[2]


async function downloadVideo() {
  try {
    const output = await ytdlp.downloadAsync(
      url,
      {
        format: {
            filter: "audioonly",
            type: "mp3",
            quality: 'highest',
        },
        output: "../downloads/%(title)s.%(ext)s",
      }
    );
    console.log('Download completed:', output);
  } catch (error) {
    console.error('Error:', error);
  }
}

downloadVideo();

