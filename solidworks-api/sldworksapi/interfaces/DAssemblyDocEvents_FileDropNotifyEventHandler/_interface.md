---
type: event
interface: DAssemblyDocEvents_FileDropNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_FileDropNotifyEventHandler

Fired when a part is dropped from File Explorer into an assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FileDropNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): File name of the part

## Remarks

If developing a C++ application, use swAssemblyFileDropNotify to register for this notification.

IAssemblyDoc::SetDroppedFileConfigName allows you to set the configuration name for the recently dropped part, thereby avoiding the configuration name selection dialog.

SOLIDWORKS passes the file name of the dropped part into the event handler. The event handler can use IAssemblyDoc::SetDroppedFileName to replace this document with a temporary document. For example, this is useful when the file being dropped is managed by a project data management (PDM) system or otherwise not accessible directly by SOLIDWORKS Design. Your application (the PDM system in this example) is responsible for ensuring that the files and references are properly updated.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
