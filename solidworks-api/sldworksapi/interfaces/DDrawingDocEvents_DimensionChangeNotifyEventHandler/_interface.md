---
type: event
interface: DDrawingDocEvents_DimensionChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, drawings]
---

# DDrawingDocEvents_DimensionChangeNotifyEventHandler

Fired when a dimension is changed through the Dimension dialog.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DimensionChangeNotifyEventHandler(System.Object displayDim)
```

## Parameters

- `displayDim` (System.Object): Display dimension that changed

## Remarks

If developing a C++ application, use swDrawingDimensionChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
