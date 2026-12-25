---
type: event
interface: DAssemblyDocEvents_FileDropPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_FileDropPostNotifyEventHandler

Post-notifies user applications when a part is dropped from File Explorer into an assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FileDropPostNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyFileDropPostNotify to register for this notification.

SOLIDWORKS passes the file name of the dropped part into the event handler. The event handler can use IAssemblyDoc::SetDroppedFileName to replace this document with a temporary document. For example, this is useful when the file being dropped is managed by a project data management (PDM) system or otherwise not accessible directly by SOLIDWORKS Design. Your application (the PDM system in this example) is responsible for ensuring that the files and references are properly updated.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
