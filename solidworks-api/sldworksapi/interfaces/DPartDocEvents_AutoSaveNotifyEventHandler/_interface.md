---
type: event
interface: DPartDocEvents_AutoSaveNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [file-io, parts]
---

# DPartDocEvents_AutoSaveNotifyEventHandler

Fired when the part document is automatically saved.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_AutoSaveNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): File name to which to save the part document

## Remarks

If developing a C++ application, use swPartAutoSaveNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
