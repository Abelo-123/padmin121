import fs from 'fs';
import path from 'path';

function removeFile(p) {
    if (fs.existsSync(p)) {
        try {
            fs.unlinkSync(p);
            console.log('Successfully removed:', p);
        } catch (e) {
            console.error('Failed to remove:', p, e.message);
        }
    }
}

removeFile('d:/next/apps/mini-app-admin/powershell');
removeFile('d:/next/apps/mini-app-admin/powershell.bat');
removeFile('d:/next/apps/mini-app-admin/powershell.cmd');
removeFile('d:/next/apps/mini-app-admin/src/powershell');
removeFile('d:/next/apps/mini-app-admin/src/powershell.bat');
removeFile('d:/next/apps/mini-app-admin/src/powershell.cmd');
removeFile('d:/next/apps/mini-app-admin/server/powershell');
removeFile('d:/next/apps/mini-app-admin/server/powershell.bat');
removeFile('d:/next/apps/mini-app-admin/server/powershell.cmd');
removeFile('C:/Users/TEMP.DESKTOP-C3T8TRH.003/.gemini/antigravity-ide/powershell');
