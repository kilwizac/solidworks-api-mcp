---
type: method
interface: IDimXpertIntersectPointFeature
member: GetNominalVector
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectPointFeature.GetNominalVector

Gets the direction vector of this DimXpert intersect point.

## Signature

```csharp
System.Boolean GetNominalVector(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the direction vector of the intersect point
- `J` (System.Double): J component of the direction vector of the intersect point
- `K` (System.Double): K component of the direction vector of the intersect point

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
