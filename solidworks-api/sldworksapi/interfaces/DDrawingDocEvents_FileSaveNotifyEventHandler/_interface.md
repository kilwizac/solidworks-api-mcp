---
type: event
interface: DDrawingDocEvents_FileSaveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings, file-io]
---

# DDrawingDocEvents_FileSaveNotifyEventHandler

Pre-notifies the user program when a file is about to be saved and passes the current document name.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_FileSaveNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to save

## Remarks

When a user selects File, Save for a document that has never been saved, SOLIDWORKS generates FileSaveAsNotify2 instead of FileSaveNotify. You can return S_false to stop SOLIDWORKS from proceeding with the action that generated the notification.

If the user attempts to close the document and S_false is returned, then the document does not close; it remains open and is not saved.

If developing a C++ application, use swDrawingFileSaveAsNotify2 to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
