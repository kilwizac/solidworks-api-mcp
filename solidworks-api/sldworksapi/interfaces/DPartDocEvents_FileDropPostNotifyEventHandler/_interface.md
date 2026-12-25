---
type: event
interface: DPartDocEvents_FileDropPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [file-io, parts]
---

# DPartDocEvents_FileDropPostNotifyEventHandler

Post-notifies user applications when a part is dropped from File Explorer into a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileDropPostNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Full path and name of file dropped

## Remarks

The part document may be replaced by the dropped file.

SOLIDWORKS passes the file name of the dropped part into the event handler. The event handler can use IPartDoc::SetDroppedFileName to replace this document with a temporary document. For example, this is useful when the file being dropped is managed by a project data management (PDM) system or otherwise not accessible directly by SOLIDWORKS. Your application (the PDM system in this example) is responsible for ensuring that the files and references are properly updated.

If developing a C++ application, use swPartFileDropPostNotify to register for this notification.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
