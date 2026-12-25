---
type: event
interface: DDrawingDocEvents_AutoSaveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [drawings, file-io]
---

# DDrawingDocEvents_AutoSaveNotifyEventHandler

Fired when the drawing document is automatically saved.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_AutoSaveNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): Filename to which to save the drawing document

## Remarks

If developing a C++ application, use swDrawingAutoSaveNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
