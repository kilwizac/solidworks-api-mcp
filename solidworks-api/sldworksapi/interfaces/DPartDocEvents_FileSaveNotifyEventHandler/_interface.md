---
type: event
interface: DPartDocEvents_FileSaveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [file-io, parts]
---

# DPartDocEvents_FileSaveNotifyEventHandler

Pre-notifies the user program when a file is about to be saved and passes the current document name.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileSaveNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the saved file

## Remarks

When a user selects File, Save on a document that has never been saved, you receive a FileSaveAsNotify2 instead of FileSaveNotify.

If developing a C++ application, use swPartFileSaveNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
