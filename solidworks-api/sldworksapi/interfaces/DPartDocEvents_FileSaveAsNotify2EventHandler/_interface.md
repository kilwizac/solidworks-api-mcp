---
type: event
interface: DPartDocEvents_FileSaveAsNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [file-io, parts]
---

# DPartDocEvents_FileSaveAsNotify2EventHandler

Sends pre-notification before displaying the File, Save dialog.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileSaveAsNotify2EventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the saved file

## Remarks

In this event handler, the user can specify the filename that the file should be saved to by using IModelDoc2::SetSaveAsFileName and also returning S_false from the event handler. After providing an appropriate filename and after S_false is returned from the event handler, the File, Save dialog is not displayed; instead, the filename that was provided with IModelDoc2::SetSaveAsFileName is used.

If developing a C++ application, use swPartFileSaveAsNotify2 to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
