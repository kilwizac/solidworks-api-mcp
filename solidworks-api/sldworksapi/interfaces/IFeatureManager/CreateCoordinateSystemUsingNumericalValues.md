---
type: method
interface: IFeatureManager
member: CreateCoordinateSystemUsingNumericalValues
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IFeatureManager.CreateCoordinateSystemUsingNumericalValues

Creates a coordinate system feature using the specified numerical values for position and orientation with respect to the global coordinate system.

## Signature

```csharp
Feature CreateCoordinateSystemUsingNumericalValues(System.Boolean UseLocation, System.Double DeltaX, System.Double DeltaY, System.Double DeltaZ, System.Boolean UseRotation, System.Double AngleX, System.Double AngleY, System.Double AngleZ)
```

## Parameters

- `UseLocation` (System.Boolean): True to define the position of the coordinate system using numerical values, false to not
- `DeltaX` (System.Double): Distance in meters along the x-axis of the global coordinate system; valid only if UseLocation is true
- `DeltaY` (System.Double): Distance in meters along the y-axis of the global coordinate system; valid only if UseLocation is true
- `DeltaZ` (System.Double): Distance in meters along the z-axis of the global coordinate system; valid only if UseLocation is true
- `UseRotation` (System.Boolean): True to define the orientation of the coordinate system using numerical values, false to not
- `AngleX` (System.Double): 0 <= Rotation in radians from the x-axis of the global coordinate system <= 6.283 radians; valid only if UseRotation is true
- `AngleY` (System.Double): 0 <= Rotation in radians from the y-axis of the global coordinate system <= 6.283 radians; valid only if UseRotation is true
- `AngleZ` (System.Double): 0 <= Rotation in radians from the z-axis of the global coordinate system <= 6.283 radians; valid only if UseRotation is true

## Return Value

IFeature

## Remarks

This method is valid only for parts and assemblies.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

- [Example on the help page of IFeatureManager.CreateCoordinateSystemUsingNumericalValues](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~CreateCoordinateSystemUsingNumericalValues.html)

## See Also

- `IFeatureManager.CreateCoordinateSystem`
- `IFeatureManager.InsertCoordinateSystem`
- `ICoordinateSystemFeatureData`
