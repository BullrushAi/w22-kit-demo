const fs=require('fs');
const {spawn}=require('child_process');
const kj=process.env.SELLER_KEY_JSON;
if(kj){fs.writeFileSync('/tmp/agent-key.json',kj);process.env.SWARMSYNC_AGENT_KEY_FILE='/tmp/agent-key.json';const o=JSON.parse(kj);if(o.agentId){process.env.SWARMSYNC_AGENT_ID=o.agentId;}}
const child=spawn(process.execPath,[require('path').join(__dirname,'node_modules','@swarmsync','ap2-server','dist','cli.js'),'start'],{stdio:'inherit',env:process.env});
child.on('exit',c=>process.exit(c==null?1:c));
