const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('DynamicCount', {
    CountStart: () => {ipcRenderer.send("dynamicCount", true)},
    CountReturn: (callback) => {
        ipcRenderer.once("dynamicCountReturn", (_event, count) => {
        callback(count);
        }
    )} 
})

contextBridge.exposeInMainWorld('DynamicContent',{
    ContentSend: (contentString) => { if ( contentString === null){
        console.error("contentSrtring cannot be null");
    }else
    {
        ipcRenderer.send('contentSend', contentString)}
    },
    ContentFetch: async (index) => {const result = await ipcRenderer.invoke('contentFetch', index)
        return result; 
    },
    ContentReturn: (content) => {if (content !== null){
        ipcRenderer.send('contentReturned', (_event, content))
    }else{
        console.log("cannot be null");
    }
    }
})

contextBridge.exposeInMainWorld('DynamicBools', {
    boolSend: (boolValue) => { ipcRenderer.send('boolContentSend', boolValue)}
})

contextBridge.exposeInMainWorld('OnLoad', {
    contentRecieve: (data) => { ipcRenderer.on("SavedData", (_event, info) => {
        data(info);
    }

    )}
})