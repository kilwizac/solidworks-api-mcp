---
type: event
interface: DAssemblyDocEvents_FileDropPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_FileDropPreNotifyEventHandler

Pre-notifies user applications before a part is dropped from File Explorer into an assembly document.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FileDropPreNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to use for the rest of the drop process

## Remarks

If developing a C++ application, use swAssemblyFileDropPreNotify to register for this notification.

SOLIDWORKS passes the file name of the dropped part into the event handler. The event handler can use IAssemblyDoc::SetDroppedFileName to replace this document with a temporary document. For example, this is useful when the file being dropped is managed by a project data management (PDM) system or otherwise not accessible directly by SOLIDWORKS Design. Your application (the PDM system in this example) is responsible for ensuring that the files and references are properly updated.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
