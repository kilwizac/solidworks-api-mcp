---
type: method
interface: IModelDocExtension
member: GetCSYSXYZAngularRotation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [core, ui]
---

# IModelDocExtension.GetCSYSXYZAngularRotation

Gets the specified Tait-Bryan angular rotation values that transform one selected coordinate system into another.

## Signature

```csharp
System.Boolean GetCSYSXYZAngularRotation(out System.Double XAngle, out System.Double YAngle, out System.Double ZAngle)
```

## Parameters

- `XAngle` (System.Double): Angle of rotation between x axes
- `YAngle` (System.Double): Angle of rotation between y axes
- `ZAngle` (System.Double): Angle of rotation between z axes

## Return Value

True if rotation values successfully retrieved, false if not

## Remarks

This method corresponds to the SOLIDWORKS measure tool's calculation of angular rotation between two coordinate systems. See SOLIDWORKS online help > Fundamentals > Measure Tool for more information.

Use Wikipedia to learn about Tait-Bryan or Cardan angles.

## Availability

SOLIDWORKS 2024 SP01, Revision Number 32.1

## See Also

- `IModelDocExtension.GetCSYSDistances`
- `IModelDocExtension.GetCSYSEulersAngularRotation`
