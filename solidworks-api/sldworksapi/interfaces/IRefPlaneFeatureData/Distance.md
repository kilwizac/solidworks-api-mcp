---
type: property
interface: IRefPlaneFeatureData
member: Distance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.Distance

Gets or sets the distance, in meters, to offset the reference plane feature.

## Signature

```csharp
System.Double Distance {get; set;}
```

## Return Value

Distance, in radians, to offset the reference plane

## Remarks

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Modify Plane by Editing Its Definition (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Plane_by_Editing_Its_Definition_Example_VB.htm)
