---
type: property
interface: IAdvancedHoleElementData
member: Orientation
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.Orientation

Gets or sets the orientation of this Advanced Hole element.

## Signature

```csharp
System.Int32 Orientation {get; set;}
```

## Return Value

Orientation as defined in swHoleElementOrientation_e (see Remarks)

## Remarks

This property is not valid if IAdvancedHoleElementData::ElementType is set to swAdvWzdGeneralHoleTypes_e:
- swAdvWzdStraight
- swAdvWzdStraightTap

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAdvancedHoleElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedHoleElementData.html)
