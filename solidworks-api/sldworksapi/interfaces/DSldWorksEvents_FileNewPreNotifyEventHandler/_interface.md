---
type: event
interface: DSldWorksEvents_FileNewPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [file-io]
---

# DSldWorksEvents_FileNewPreNotifyEventHandler

Fired before a new document is created using either the SOLIDWORKS API or the SOLIDWORKS application.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_FileNewPreNotifyEventHandler(System.Int32 DocType, System.String TemplateName)
```

## Parameters

- `DocType` (System.Int32): Document type as defined by swDocumentTypes_e
- `TemplateName` (System.String): Template path name or file extension

## Remarks

Creating a new document using SOLIDWORKS includes:
- Clicking a document-type button on the New SOLIDWORKS Document dialog.
- Inserting a new component (part or assembly).

NOTE: This event is not raised when creating split parts.

You can cancel the creation of a new document by returning S_FALSE(1) from the event handler.

If developing a C++ application, use swAppFileNewPreNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
