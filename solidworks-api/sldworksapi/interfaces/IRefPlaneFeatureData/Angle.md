---
type: property
interface: IRefPlaneFeatureData
member: Angle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.Angle

Gets or sets the angle of the reference plane feature.

## Signature

```csharp
System.Double Angle {get; set;}
```

## Return Value

Angle in radians

## Remarks

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRefPlaneFeatureData.UseNormalPlane`
