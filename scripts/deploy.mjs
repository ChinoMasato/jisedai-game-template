import * as ftp from "basic-ftp";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

async function deploy() {
  const client = new ftp.Client();
  client.ftp.verbose = true;
  
  const host = process.env.FTP_HOST || "sv7089.xserver.jp";
  const user = process.env.FTP_USER;
  const password = process.env.FTP_PASSWORD;
  const remoteDir = process.env.FTP_REMOTE_DIR || `/u-zu.co.jp/public_html/${user}_game`;

  if (!user || !password) {
    console.error("エラー: .env ファイルに FTP_USER と FTP_PASSWORD を設定してください。");
    process.exit(1);
  }

  try {
    console.log(`Connecting to FTP server: ${host}...`);
    await client.access({
      host,
      user,
      password,
      secure: true
    });
    console.log("Connected successfully.");

    // Ensure remote directory exists
    await client.ensureDir(remoteDir);
    await client.clearWorkingDir();
    
    // Upload the dist folder
    const localDir = path.resolve(__dirname, "../dist");
    console.log(`Uploading ${localDir} to ${remoteDir}...`);
    await client.uploadFromDir(localDir);

    console.log("Deployment complete!");
    console.log(`Your game should be live at: http://u-zu.co.jp/${user}_game/`);

  } catch (err) {
    console.error("Deployment failed:", err);
  } finally {
    client.close();
  }
}

deploy();
