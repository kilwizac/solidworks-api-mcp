---
type: property
interface: IRefPlaneFeatureData
member: UseNormalPlane
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.UseNormalPlane

Gets or sets whether to:
- Use the plane normal to the selected plane
- Automatically size the plane to either the geometry on which it is created or to the bounding box of the model geometry

## Signature

```csharp
System.Boolean UseNormalPlane {get; set;}
```

## Return Value

True to use a plane normal to the selected plane and automatically size the plane, false to not

## Remarks

If this property is true, then you can get or set IRefPlaneFeatureData::Angle.

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRefPlaneFeatureData.AutoSize`
