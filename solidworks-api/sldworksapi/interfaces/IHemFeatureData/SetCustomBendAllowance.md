---
type: method
interface: IHemFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IHemFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for the hem feature.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): Custom bend allowance for the hem feature

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IHemFeatureData.GetCustomBendAllowance`
- `IHemFeatureData.UseDefaultBendAllowance`
