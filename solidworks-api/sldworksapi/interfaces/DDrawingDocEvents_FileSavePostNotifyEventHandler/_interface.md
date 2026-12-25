---
type: event
interface: DDrawingDocEvents_FileSavePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, file-io]
---

# DDrawingDocEvents_FileSavePostNotifyEventHandler

Post-notifies the user program when a drawing is saved in SOLIDWORKS.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_FileSavePostNotifyEventHandler(System.Int32 saveType, System.String FileName)
```

## Parameters

- `saveType` (System.Int32): Type of save as defined in swFileSaveTypes_e
- `FileName` (System.String): Saved file name

## Remarks

If developing a C++ application, use swDrawingFileSavePostNotify to register for this notification.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
