---
type: event
interface: DAssemblyDocEvents_FileSaveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, file-io]
---

# DAssemblyDocEvents_FileSaveNotifyEventHandler

Pre-notifies the user program when a file is about to be saved and passes the current document name.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FileSaveNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the saved file

## Remarks

If developing a C++ application, use swAssemblyFileSaveNotify to register for this notification.

When a user saves a document for the first time, SOLIDWORKS generates a FileSaveAsNotify2 event instead of a FileSaveNotify event.

If the user attempts to close the document and S_false is returned, then the document does not close; it remains open and is not saved.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
