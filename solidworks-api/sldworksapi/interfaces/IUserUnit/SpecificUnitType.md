---
type: property
interface: IUserUnit
member: SpecificUnitType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, ui]
readonly: false
---

# IUserUnit.SpecificUnitType

Gets the specific unit type for this user unit.

## Signature

```csharp
System.Int32 SpecificUnitType {get; set;}
```

## Return Value

| If IUserUnit::UnitType is swUserUnitsType_e... | Then this property is as defined in... |
|---|---|
| swLengthUnit | swLengthUnit_e |
| swAngleUnit | swAngleUnit_e |

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [IUserUnit](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUserUnit.html)
