---
type: event
interface: DPartDocEvents_FileReloadCancelNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [file-io, parts]
---

# DPartDocEvents_FileReloadCancelNotifyEventHandler

Fired if FileReloadNotify is canceled.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FileReloadCancelNotifyEventHandler(System.Int32 ErrorCode)
```

## Parameters

- `ErrorCode` (System.Int32): Error as defined in swComponentReloadError_e

## Remarks

If developing a C++ application, use swPartFileReloadCancelNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
