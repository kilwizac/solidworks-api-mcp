---
type: method
interface: IMidSurface3
member: GetNeutralSheetCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IMidSurface3.GetNeutralSheetCount

Gets the total number of reference surfaces found in this midsurface feature.

## Signature

```csharp
System.Int32 GetNeutralSheetCount()
```

## Return Value

Number of reference surface sheet bodies found in this midsurface feature

## Remarks

Each reference surface in the midsurface feature is considered to be a sheet body. If the reference surfaces are sewn together during the creation of our midsurface feature, IFeatureManager::InsertMidSurface, then the midsurface feature contains only one reference surface sheet body.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMidSurface3.GetFirstNeutralSheet`
- `IMidSurface3.GetNextNeutralSheet`
- `IMidSurface3.IGetFirstNeutralSheet`
- `IMidSurface3.IGetNextNeutralSheet`
