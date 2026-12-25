---
type: event
interface: DPartDocEvents_DimensionChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, parts]
---

# DPartDocEvents_DimensionChangeNotifyEventHandler

Fired when a dimension is changed through the Dimension dialog.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DimensionChangeNotifyEventHandler(System.Object displayDim)
```

## Parameters

- `displayDim` (System.Object): Display dimension that changed

## Remarks

If developing a C++ application, use swPartDimensionChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
