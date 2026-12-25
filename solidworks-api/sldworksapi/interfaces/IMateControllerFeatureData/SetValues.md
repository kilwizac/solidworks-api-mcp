---
type: method
interface: IMateControllerFeatureData
member: SetValues
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IMateControllerFeatureData.SetValues

Sets the mate values for the specified mate position.

## Signature

```csharp
void SetValues(System.String PositionName, System.Object Values)
```

## Parameters

- `PositionName` (System.String): Name of mate position
- `Values` (System.Object): Array of values for all mates in PositionName

## Remarks

The number of items in Values must correspond to the number of mates passed to IMateControllerFeatureData::Initialize or the number of pre-selected mates.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IMateControllerFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMateControllerFeatureData.html)
