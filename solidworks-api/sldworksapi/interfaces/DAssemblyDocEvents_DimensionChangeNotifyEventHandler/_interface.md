---
type: event
interface: DAssemblyDocEvents_DimensionChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies, dimensions]
---

# DAssemblyDocEvents_DimensionChangeNotifyEventHandler

Fired when a dimension is changed through the Dimension dialog.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DimensionChangeNotifyEventHandler(System.Object displayDim)
```

## Parameters

- `displayDim` (System.Object): Display dimension that has changed

## Remarks

If developing a C++ application, use swAssemblyDimensionChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
