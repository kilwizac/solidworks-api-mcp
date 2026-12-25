---
type: property
interface: IRefPlaneFeatureData
member: AngleOrDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.AngleOrDistance

Gets or sets the angle or distance of the specified reference for this reference plane feature.

## Signature

```csharp
System.Double AngleOrDistance(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Index of the specified reference as defined in swRefPlaneReferenceIndex_e

## Return Value

Angle or distance

## Remarks

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IRefPlaneFeatureData.Reference`
