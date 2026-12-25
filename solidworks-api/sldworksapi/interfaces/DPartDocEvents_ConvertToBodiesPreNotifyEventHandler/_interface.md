---
type: event
interface: DPartDocEvents_ConvertToBodiesPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [parts]
---

# DPartDocEvents_ConvertToBodiesPreNotifyEventHandler

Fired before the Convert to Bodies dialog opens.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_ConvertToBodiesPreNotifyEventHandler(System.String FileName)
```

## Parameters

- `FileName` (System.String): File name of the part to convert to a body

## Remarks

This event is triggered before the Convert to Bodies dialog displays.

If developing a C++ application, use swPartConvertToBodiesPreNotify to register for this notification.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
