---
type: method
interface: IMidSurface3
member: GetNextNeutralSheet
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IMidSurface3.GetNextNeutralSheet

Gets the next reference surface in this midsurface feature.

## Signature

```csharp
System.Object GetNextNeutralSheet()
```

## Return Value

Next reference surface sheet body in this midsurface feature

## Remarks

Each reference surface in the midsurface feature is considered a sheet body. If the reference surfaces are sewn together during the creation of the midsurface feature (IFeatureManager::InsertMidSurface), then the midsurface feature contains only one reference surface sheet body. If this is the case, then this method returns NULL. Use IMidSurface2::GetFirstNeutralSheet to get the first and only reference surface sheet body.

The sheet body returned from this method has the normal topology that you would expect to find on a body (for example, faces, edges, and so on). See the IBody2 object for methods that provide access to this topology.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMidSurface3.GetNeutralSheetCount`
- `IMidSurface3.IGetFirstNeutralSheet`
- `IMidSurface3.IGetNextNeutralSheet`
