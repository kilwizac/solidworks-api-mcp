---
type: method
interface: IMidSurface2
member: GetNeutralSheetCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents]
---

# IMidSurface2.GetNeutralSheetCount

Obsolete. Superseded by IMidSurface3::GetNeutralSheetCount.

## Signature

```csharp
System.Int32 GetNeutralSheetCount()
```

## Return Value

Number of reference surface sheet bodies found in this midsurface feature

## Remarks

Each reference surface in the midsurface feature is considered to be a sheet body. If the reference surfaces are sewn together during the creation of our midsurface feature (IModelDoc2::InsertMidSurfaceExt or IModelDoc2::IInsertMidSurfaceExt), then the midsurface feature contains only one reference surface sheet body.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMidSurface2.IGetFirstNeutralSheet`
- `IMidSurface2.GetFirstNeutralSheet`
- `IMidSurface2.IGetNextNeutralSheet`
- `IMidSurface2.GetNextNeutralSheet`
