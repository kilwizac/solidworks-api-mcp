---
type: method
interface: IOneBendFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IOneBendFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for the bend feature.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): Custom bend allowance

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IOneBendFeatureData.GetCustomBendAllowance`
- `IOneBendFeatureData.UseDefaultBendAllowance`
- `IOneBendFeatureData.BendAngle`
- `IOneBendFeatureData.BendDown`
- `IOneBendFeatureData.BendOrder`
- `IOneBendFeatureData.BendRadius`
- `IOneBendFeatureData.UseDefaultBendRadius`
