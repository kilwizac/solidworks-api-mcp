---
type: method
interface: ILayerMgr
member: DeleteLayer
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [drawings]
---

# ILayerMgr.DeleteLayer

Deletes the specified layer in this drawing document.

## Signature

```csharp
System.Boolean DeleteLayer(System.String Name)
```

## Parameters

- `Name` (System.String): Name of the layer to delete

## Return Value

True if the layer was successfully deleted, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ILayerMgr.GetCurrentLayer`
