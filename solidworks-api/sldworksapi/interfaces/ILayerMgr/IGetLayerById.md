---
type: method
interface: ILayerMgr
member: IGetLayerById
returns: Layer
docset: sldworksapi
deprecated: false
since_version: 1999 SP7
categories: [drawings]
---

# ILayerMgr.IGetLayerById

Gets the layer using the specified layer ID in this drawing document.

## Signature

```csharp
Layer IGetLayerById(System.Int16 LayerId)
```

## Parameters

- `LayerId` (System.Int16): Layer ID

## Return Value

ILayer object

## Remarks

You can get the layer ID from several places. IView::IGetUserPoints2 and IView::IGetLines4 (and similar functions) return the LayerId as part of the array of return information. IAnnotation::IGetVisualProperties also returns the LayerId as part of the array of return information.

## Availability

SOLIDWORKS 99 SP7, datecode 2000004

## See Also

- `ILayerMgr.GetLayerById`
