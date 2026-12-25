---
type: event
interface: DAssemblyDocEvents_FileSaveAsNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_FileSaveAsNotify2EventHandler

Pre-notifies the user program when a file is about to be saved with a new name and passes the new document name. This event is sent before SOLIDWORKS Design displays the File Save dialog.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FileSaveAsNotify2EventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the saved file

## Remarks

If developing a C++ application, use swAssemblyFileSaveAsNotify2 to register for this notification.

In the FileSaveAsNotify2 event handler, the user can specify the filename that the file should be saved as using IModelDoc2::SetSaveAsFileName. The user should also return S_false from the event handler to indicate the notification is handled. After an appropriate filename is provided and S_false is returned from the event handler, SOLIDWORKS Design does not display the File Save dialog, but uses the filename that was provided with IModelDoc2::SetSaveAsFileName.

If you do not set an alternative filename using IModelDoc2::SetSaveAsFileName and S_false is returned, then the document is not saved. You can omit using ModelDoc2::SetSaveAsFileName to not set an alternative filename.

NOTE: Because this event is very similar to the now obsolete IAssemblyDoc event FileSaveAsNotify, do not listen for both notifications at the same time.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
