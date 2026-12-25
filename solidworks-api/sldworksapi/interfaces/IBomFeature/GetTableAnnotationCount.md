---
type: method
interface: IBomFeature
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, drawings, features]
---

# IBomFeature.GetTableAnnotationCount

Gets the number of BOM table annotations for this BOM table feature.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Number of BOM table annotations for this BOM table feature

## Remarks

Call this method before calling IBomFeature::IGetTableAnnotations.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## See Also

- `IBomFeature.GetTableAnnotations`
