---
type: event
interface: DPartDocEvents_FileDropPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [file-io, parts]
---

# DPartDocEvents_FileDropPreNotifyEventHandler

Pre-notifies user applications before a part is dropped from File Explorer into a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileDropPreNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to use for the rest of the drop process

## Remarks

The part document may be replaced by the dropped file.

If developing a C++ application, use swPartFileDropPreNotify to register for this notification.

SOLIDWORKS passes the file name of the dropped part into the event handler. The event handler can use IPartDoc::SetDroppedFileName to replace this document with a temporary document. For example, this is useful when the file being dropped is managed by a project data management (PDM) system or otherwise not accessible directly by SOLIDWORKS. Your application (the PDM system in this example) is responsible for ensuring that the files and references are properly updated.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
