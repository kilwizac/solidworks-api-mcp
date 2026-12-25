---
type: property
interface: ILocalLinearPatternFeatureData
member: RotationAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.RotationAngle

Gets or sets the angle of rotation of instances in this linear component pattern.

## Signature

```csharp
System.Double RotationAngle {get; set;}
```

## Return Value

Angle of rotation in radians of pattern instances

## Remarks

This property is valid only if ILocalLinearPatternFeatureData::RotateInstances is true.

See Accessing Selections that Define Features for additional details on using this property.

For more information, see the Linear Component Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
