---
type: method
interface: IFamilyTableFeature
member: GetTableAnnotations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [dimensions, drawings, features]
---

# IFamilyTableFeature.GetTableAnnotations

Gets the annotations for this family table feature.

## Signature

```csharp
System.Object GetTableAnnotations()
```

## Return Value

Array of IFamilyTableAnnotations

## Remarks

Use IFamilyTableFeature::GetTableAnnotationCount to determine the size of the array returned by this method.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
